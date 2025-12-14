import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from '../App';
import { Hero } from '../components/Hero';
import { Services } from '../components/Services';

describe('Barbearia App Logic', () => {

    it('should initially show payment blocked in Hero', () => {
        render(<Hero isPaid={false} onPay={() => { }} />);
        expect(screen.getByText(/Agendamento Bloqueado/i)).toBeInTheDocument();
        expect(screen.getByText(/Assinar Plano VIP/i)).toBeInTheDocument();
    });

    it('should show "Acesso Liberado" in Hero when paid', () => {
        render(<Hero isPaid={true} onPay={() => { }} />);
        expect(screen.getByText(/Acesso Liberado/i)).toBeInTheDocument();
        expect(screen.getByText(/Agendar Agora/i)).toBeInTheDocument();
    });

    it('should have disabled "Reservar" buttons in Services when not paid', () => {
        render(<Services isPaid={false} />);
        const buttons = screen.getAllByRole('button');
        // Check if buttons are disabled or have the lock text
        buttons.forEach(btn => {
            if (btn.textContent?.includes('Bloqueado')) {
                expect(btn).toBeDisabled();
            }
        });
        expect(screen.getAllByText(/Bloqueado/i).length).toBeGreaterThan(0);
    });

    it('should have enabled "Reservar" buttons in Services when paid', () => {
        render(<Services isPaid={true} />);
        const buttons = screen.getAllByRole('button');
        const reserveButtons = buttons.filter(btn => btn.textContent === 'Reservar');
        reserveButtons.forEach(btn => {
            expect(btn).not.toBeDisabled();
        });
    });
});
