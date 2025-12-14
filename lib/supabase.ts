/// <reference types="vite/client" />
import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Only create client if credentials are provided
let supabase: SupabaseClient | null = null;

if (supabaseUrl && supabaseAnonKey) {
    supabase = createClient(supabaseUrl, supabaseAnonKey);
    console.log('✅ Supabase connected successfully');
} else {
    console.warn('⚠️ Supabase not configured. App will work without database persistence. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.local to enable.');
}

export { supabase };

// Database Types
export interface Subscription {
    id?: string;
    created_at?: string;
    is_paid: boolean;
    google_email: string | null;
    plan_type: string;
}

export interface Booking {
    id?: string;
    created_at?: string;
    service_title: string;
    client_name: string;
    client_phone: string;
    booking_date: string;
    booking_time: string;
    status: 'pending' | 'confirmed' | 'cancelled';
}
