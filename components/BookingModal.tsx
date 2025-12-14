import React, { useState } from 'react';
import { Button } from './Button';
import { X, Calendar, Clock, User, Phone, CheckCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface BookingModalProps {
    serviceTitle: string;
    isOpen: boolean;
    onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ serviceTitle, isOpen, onClose }) => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        date: '',
        time: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Save to Supabase (if configured)
        if (supabase) {
            try {
                const { error } = await supabase
                    .from('bookings')
                    .insert([{
                        service_title: serviceTitle,
                        client_name: formData.name,
                        client_phone: formData.phone,
                        booking_date: formData.date,
                        booking_time: formData.time,
                        status: 'pending'
                    }]);

                if (error) {
                    console.error('Error saving booking:', error);
                } else {
                    console.log(`✅ Booking saved to database`);
                }
            } catch (err) {
                console.error('Supabase error:', err);
            }
        }

        // Simulate email notification
        console.log(`[EMAIL SYSTEM] Enviando convite Google Calendar para: ${formData.name} (${formData.date} às ${formData.time}). Serviço: ${serviceTitle}`);

        // Simulate delay for UX
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);
        }, 1500);
    };

    if (isSuccess) {
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                <div className="bg-white rounded-lg p-8 max-w-sm w-full text-center animate-in fade-in zoom-in duration-300">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="w-10 h-10 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-zinc-900 mb-2">Agendado!</h3>
                    <p className="text-gray-600 mb-6">
                        Confirmamos seu horário. Um convite do <strong>Google Calendar</strong> foi enviado para seu e-mail/telefone com os detalhes.
                    </p>
                    <Button onClick={onClose} className="w-full bg-zinc-900 hover:bg-zinc-800">
                        Fechar
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="bg-white rounded-lg p-6 w-full max-w-md relative animate-in slide-in-from-bottom-10 fade-in duration-300">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"
                >
                    <X size={24} />
                </button>

                <div className="mb-6 border-b pb-4">
                    <span className="text-xs font-bold text-gold-600 uppercase tracking-wider">Nova Reserva</span>
                    <h3 className="text-2xl font-bold text-zinc-900 mt-1">{serviceTitle}</h3>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                            <User size={16} /> Seu Nome
                        </label>
                        <input
                            type="text"
                            required
                            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none"
                            placeholder="Ex: João Silva"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                            <Phone size={16} /> WhatsApp / Celular
                        </label>
                        <input
                            type="tel"
                            required
                            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none"
                            placeholder="(11) 99999-9999"
                            value={formData.phone}
                            onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                                <Calendar size={16} /> Data
                            </label>
                            <input
                                type="date"
                                required
                                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none"
                                value={formData.date}
                                onChange={e => setFormData({ ...formData, date: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                                <Clock size={16} /> Horário
                            </label>
                            <input
                                type="time"
                                required
                                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none"
                                value={formData.time}
                                onChange={e => setFormData({ ...formData, time: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="pt-4">
                        <Button
                            type="submit"
                            className="w-full flex items-center justify-center gap-2"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? 'Processando...' : 'Confirmar Agendamento'}
                        </Button>
                        <p className="text-xs text-gray-400 text-center mt-3">
                            Você receberá um e-mail de confirmação do Google Calendar.
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
};
