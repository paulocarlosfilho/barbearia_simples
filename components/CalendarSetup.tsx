import React, { useState } from 'react';
import { Button } from './Button';
import { Calendar, CheckCircle2, AlertCircle } from 'lucide-react';

interface CalendarSetupProps {
    onConfigure: (email: string) => void;
}

export const CalendarSetup: React.FC<CalendarSetupProps> = ({ onConfigure }) => {
    const [email, setEmail] = useState('');
    const [isConnecting, setIsConnecting] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email.includes('@') || !email.includes('google') && !email.includes('gmail')) {
            setError('Por favor, insira um e-mail Google válido (gmail.com).');
            return;
        }

        setIsConnecting(true);
        setError('');

        // Simulate API delay for OAuth
        setTimeout(() => {
            setIsConnecting(false);
            onConfigure(email);
            alert(`Conta Google (${email}) conectada com sucesso! Agora seus clientes receberão convites automáticos.`);
        }, 1500);
    };

    return (
        <div className="bg-zinc-900 border border-gold-500/30 rounded-lg p-6 max-w-md w-full text-center shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold-600 to-gold-400"></div>

            <div className="mb-6 flex justify-center">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
                    <Calendar className="text-gold-500 w-8 h-8" />
                </div>
            </div>

            <h3 className="text-2xl font-bold text-white mb-2">Google Calendar</h3>
            <p className="text-gray-400 text-sm mb-6">
                Conecte sua conta para automatizar os agendamentos. Enviaremos os convites diretamente para sua agenda.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 text-left">
                <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">E-mail Google</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="seu.email@gmail.com"
                        className="w-full bg-black/50 border border-white/10 rounded px-4 py-3 text-white focus:border-gold-500 focus:outline-none transition-colors"
                        required
                    />
                    {error && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={10} /> {error}</p>}
                </div>

                <Button
                    type="submit"
                    disabled={isConnecting}
                    className="w-full relative overflow-hidden"
                >
                    {isConnecting ? 'Conectando...' : 'Conectar Google Calendar'}
                </Button>
            </form>

            <div className="mt-4 pt-4 border-t border-white/5">
                <p className="text-xs text-gray-500 flex items-center justify-center gap-2">
                    <CheckCircle2 size={12} className="text-green-500" />
                    Integração segura via OAuth 2.0
                </p>
            </div>
        </div>
    );
};
