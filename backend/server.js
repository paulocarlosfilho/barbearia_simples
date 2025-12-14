import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { google } from 'googleapis';
import { createClient } from '@supabase/supabase-js';
import mercadopago from 'mercadopago';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true
}));
app.use(express.json());

// Supabase Client
const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_KEY
);

// Google OAuth2 Client
const oauth2Client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI
);

// Google Calendar API
const calendar = google.calendar({ version: 'v3', auth: oauth2Client });

// Mercado Pago Configuration
if (process.env.MERCADOPAGO_ACCESS_TOKEN) {
    mercadopago.configure({
        access_token: process.env.MERCADOPAGO_ACCESS_TOKEN
    });
}

// ============================================
// ROUTES
// ============================================

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'Backend is running' });
});

// ============================================
// MERCADO PAGO PIX ROUTES
// ============================================

// Create PIX Payment
app.post('/payment/create-pix', async (req, res) => {
    try {
        const payment_data = {
            transaction_amount: 300.00,
            description: 'Barbearia Alpha - Plano Premium (30 dias)',
            payment_method_id: 'pix',
            payer: {
                email: req.body.email || 'cliente@email.com',
                first_name: req.body.name || 'Cliente',
                identification: {
                    type: 'CPF',
                    number: req.body.cpf || '00000000000'
                }
            }
        };

        const payment = await mercadopago.payment.create(payment_data);

        res.json({
            id: payment.body.id,
            status: payment.body.status,
            qr_code: payment.body.point_of_interaction.transaction_data.qr_code,
            qr_code_base64: payment.body.point_of_interaction.transaction_data.qr_code_base64,
            ticket_url: payment.body.point_of_interaction.transaction_data.ticket_url
        });
    } catch (error) {
        console.error('Error creating PIX payment:', error);
        res.status(500).json({
            error: 'Failed to create PIX payment',
            details: error.message
        });
    }
});

// Check Payment Status
app.get('/payment/status/:paymentId', async (req, res) => {
    try {
        const payment = await mercadopago.payment.get(req.params.paymentId);

        res.json({
            id: payment.body.id,
            status: payment.body.status,
            status_detail: payment.body.status_detail
        });
    } catch (error) {
        console.error('Error checking payment status:', error);
        res.status(500).json({
            error: 'Failed to check payment status',
            details: error.message
        });
    }
});

// ============================================
// GOOGLE OAUTH ROUTES
// ============================================


// Get Google OAuth URL
app.get('/auth/google/url', (req, res) => {
    const { subscriptionId } = req.query;

    if (!subscriptionId) {
        return res.status(400).json({ error: 'subscriptionId is required' });
    }

    const authUrl = oauth2Client.generateAuthUrl({
        access_type: 'offline',
        scope: ['https://www.googleapis.com/auth/calendar'],
        state: subscriptionId, // Pass subscription ID to callback
        prompt: 'consent' // Force consent screen to get refresh token
    });

    res.json({ url: authUrl });
});

// Google OAuth Callback
app.get('/auth/google/callback', async (req, res) => {
    const { code, state: subscriptionId } = req.query;

    if (!code || !subscriptionId) {
        return res.redirect(`${process.env.FRONTEND_URL}/admin?error=missing_params`);
    }

    try {
        // Exchange code for tokens
        const { tokens } = await oauth2Client.getToken(code);

        // Get user's email
        oauth2Client.setCredentials(tokens);
        const oauth2 = google.oauth2({ version: 'v2', auth: oauth2Client });
        const { data } = await oauth2.userinfo.get();

        // Save tokens to Supabase
        const { error } = await supabase
            .from('subscriptions')
            .update({
                google_email: data.email,
                google_access_token: tokens.access_token,
                google_refresh_token: tokens.refresh_token,
                token_expiry: tokens.expiry_date
            })
            .eq('id', subscriptionId);

        if (error) {
            console.error('Error saving tokens:', error);
            return res.redirect(`${process.env.FRONTEND_URL}/admin?error=save_failed`);
        }

        // Redirect back to admin with success
        res.redirect(`${process.env.FRONTEND_URL}/admin?calendar=connected`);
    } catch (error) {
        console.error('OAuth error:', error);
        res.redirect(`${process.env.FRONTEND_URL}/admin?error=oauth_failed`);
    }
});

// Create Calendar Event
app.post('/calendar/create-event', async (req, res) => {
    const { subscriptionId, serviceTitle, clientName, clientPhone, bookingDate, bookingTime } = req.body;

    if (!subscriptionId || !serviceTitle || !clientName || !bookingDate || !bookingTime) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    try {
        // Get subscription with tokens
        const { data: subscription, error: subError } = await supabase
            .from('subscriptions')
            .select('*')
            .eq('id', subscriptionId)
            .single();

        if (subError || !subscription) {
            return res.status(404).json({ error: 'Subscription not found' });
        }

        if (!subscription.google_access_token) {
            return res.status(400).json({ error: 'Google Calendar not connected' });
        }

        // Check if token is expired and refresh if needed
        if (subscription.token_expiry && Date.now() >= subscription.token_expiry) {
            oauth2Client.setCredentials({
                refresh_token: subscription.google_refresh_token
            });

            const { credentials } = await oauth2Client.refreshAccessToken();

            // Update tokens in database
            await supabase
                .from('subscriptions')
                .update({
                    google_access_token: credentials.access_token,
                    token_expiry: credentials.expiry_date
                })
                .eq('id', subscriptionId);

            oauth2Client.setCredentials(credentials);
        } else {
            oauth2Client.setCredentials({
                access_token: subscription.google_access_token,
                refresh_token: subscription.google_refresh_token
            });
        }

        // Parse date and time
        const [year, month, day] = bookingDate.split('-');
        const [hours, minutes] = bookingTime.split(':');

        const startDateTime = new Date(year, month - 1, day, hours, minutes);
        const endDateTime = new Date(startDateTime.getTime() + 60 * 60 * 1000); // 1 hour duration

        // Create event
        const event = {
            summary: `${serviceTitle} - ${clientName}`,
            description: `Cliente: ${clientName}\nTelefone: ${clientPhone}\nServiço: ${serviceTitle}`,
            start: {
                dateTime: startDateTime.toISOString(),
                timeZone: 'America/Sao_Paulo',
            },
            end: {
                dateTime: endDateTime.toISOString(),
                timeZone: 'America/Sao_Paulo',
            },
            reminders: {
                useDefault: false,
                overrides: [
                    { method: 'email', minutes: 24 * 60 }, // 1 day before
                    { method: 'popup', minutes: 30 }, // 30 minutes before
                ],
            },
        };

        const response = await calendar.events.insert({
            calendarId: 'primary',
            requestBody: event,
        });

        res.json({
            success: true,
            eventId: response.data.id,
            eventLink: response.data.htmlLink
        });

    } catch (error) {
        console.error('Error creating calendar event:', error);
        res.status(500).json({
            error: 'Failed to create calendar event',
            details: error.message
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Backend running on http://localhost:${PORT}`);
    console.log(`📅 Google Calendar integration ready`);
});
