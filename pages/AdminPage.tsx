import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Button } from '../components/Button';
import { Lock, Calendar, CheckCircle2, AlertCircle, CreditCard, X, Copy } from 'lucide-react';

export const AdminPage: React.FC = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    // Subscription state
    const [subscription, setSubscription] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [showPixModal, setShowPixModal] = useState(false);

    const ADMIN_PASSWORD = 'alpha2024';
    const PIX_KEY = 'suachavepix@email.com'; // Substitua pela sua chave PIX real

    useEffect(() => {
        if (isAuthenticated) {
            loadSubscription();
        }
    }, [isAuthenticated]);

    const loadSubscription = async () => {
        if (!supabase) return;

        setLoading(true);
        try {
            const { data, error } = await supabase
                .from('subscriptions')
                .select('*')
                .eq('is_paid', true)
                .order('created_at', { ascending: false })
                .limit(1)
                .single();

            if (data && !error) {
                setSubscription(data);
            }
        } catch (err) {
            console.log('No subscription found');
        }
        setLoading(false);
    };

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === ADMIN_PASSWORD) {
            setIsAuthenticated(true);
            setError('');
        } else {
            setError('Senha incorreta');
        }
    };

    const handleOpenPixPayment = () => {
        setShowPixModal(true);
    };

    const handleConfirmPayment = async () => {
        if (!supabase) {
            alert('Erro: Supabase não configurado');
            return;
        }

        setLoading(true);
        try {
            const { data, error } = await supabase
                .from('subscriptions')
                .insert([{ is_paid: true, plan_type: 'premium' }])
                .select()
                .single();

            if (data && !error) {
                setSubscription(data);
                setShowPixModal(false);
                alert('✅ Assinatura ativada com sucesso! Configure o Google Calendar agora.');
                window.location.reload();
            } else {
                alert('Erro ao processar assinatura: ' + error?.message);
            }
        } catch (err: any) {
            alert('Erro: ' + err.message);
        }
        setLoading(false);
    };

    const copyPixKey = () => {
        navigator.clipboard.writeText(PIX_KEY);
        alert('✅ Chave PIX copiada!');
    };

    const getDaysRemaining = () => {
        if (!subscription) return 0;
        const subscriptionDate = new Date(subscription.created_at);
        const now = new Date();
        const daysSince = Math.floor((now.getTime() - subscriptionDate.getTime()) / (1000 * 60 * 60 * 24));
        return Math.max(0, 30 - daysSince);
    };

    const isExpired = () => {
        return getDaysRemaining() === 0;
    };

    // PIX Payment Modal
    const PixModal = () => (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 rounded-2xl p-8 max-w-md w-full border border-gold-500/30 relative">
                <button
                    onClick={() => setShowPixModal(false)}
                    className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                >
                    <X size={24} />
                </button>

                <div className="text-center mb-6">
                    <div className="bg-gold-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CreditCard className="text-gold-500" size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2">Pagamento via PIX</h2>
                    <p className="text-gray-400">Plano Premium - 30 dias</p>
                </div>

                <div className="bg-black/40 rounded-lg p-6 mb-6">
                    <p className="text-gold-500 text-4xl font-bold text-center mb-4">R$ 300,00</p>

                    <div className="space-y-4">
                        <div>
                            <p className="text-sm text-gray-400 mb-2">Chave PIX (Copie e cole no seu app):</p>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={PIX_KEY}
                                    readOnly
                                    className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white text-sm"
                                />
                                <Button onClick={copyPixKey} className="px-4">
                                    <Copy size={18} />
                                </Button>
                            </div>
                        </div>

                        <div className="bg-white p-4 rounded-lg">
                            <p className="text-center text-sm text-gray-600 mb-2">QR Code PIX</p>
                            <div className="bg-gray-200 h-48 flex items-center justify-center rounded">
                                <p className="text-gray-500 text-sm">QR Code aqui</p>
                            </div>
                            <p className="text-xs text-gray-500 text-center mt-2">
                                Escaneie com o app do seu banco
                            </p>
                        </div>
                    </div>
                </div>

                <div className="space-y-3">
                    <Button
                        onClick={handleConfirmPayment}
                        disabled={loading}
                        className="w-full bg-green-600 hover:bg-green-700"
                    >
                        {loading ? 'Processando...' : 'Já fiz o pagamento'}
                    </Button>
                    <Button
                        onClick={() => setShowPixModal(false)}
                        variant="outline"
                        className="w-full"
                    >
                        Cancelar
                    </Button>
                </div>

                <p className="text-xs text-gray-500 text-center mt-4">
                    Após o pagamento, clique em "Já fiz o pagamento" para ativar sua assinatura
                </p>
            </div>
        </div>
    );

    // Login Screen
    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-zinc-800 to-black flex items-center justify-center p-4">
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 max-w-md w-full border border-white/20">
                    <div className="text-center mb-8">
                        <div className="bg-gold-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Lock className="text-white" size={32} />
                        </div>
                        <h1 className="text-3xl font-bold text-white mb-2">Área do Barbeiro</h1>
                        <p className="text-gray-300">Acesso exclusivo para parceiros</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Senha de Acesso
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gold-500"
                                placeholder="Digite a senha"
                                required
                            />
                        </div>

                        {error && (
                            <div className="bg-red-500/20 border border-red-500 text-red-200 px-4 py-2 rounded-lg text-sm">
                                {error}
                            </div>
                        )}

                        <Button type="submit" className="w-full">
                            Entrar
                        </Button>
                    </form>

                    <div className="mt-6 text-center">
                        <a href="/" className="text-sm text-gray-400 hover:text-gold-500 transition-colors">
                            ← Voltar para o site
                        </a>
                    </div>
                </div>
            </div>
        );
    }

    // Admin Dashboard
    return (
        <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-zinc-800 to-black p-4 md:p-8">
            {showPixModal && <PixModal />}

            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-2">Painel Administrativo</h1>
                        <p className="text-gray-400">Barbearia Alpha - Gestão de Assinatura</p>
                    </div>
                    <a href="/" className="text-gray-400 hover:text-gold-500 transition-colors">
                        ← Voltar ao site
                    </a>
                </div>

                {loading ? (
                    <div className="text-center text-white py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold-500 mx-auto"></div>
                        <p className="mt-4">Carregando...</p>
                    </div>
                ) : subscription ? (
                    // Active Subscription
                    <div className="space-y-6">
                        {/* Status Card */}
                        <div className={`bg-white/10 backdrop-blur-lg rounded-2xl p-6 border ${isExpired() ? 'border-red-500/50' : 'border-green-500/50'
                            }`}>
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    {isExpired() ? (
                                        <AlertCircle className="text-red-500" size={32} />
                                    ) : (
                                        <CheckCircle2 className="text-green-500" size={32} />
                                    )}
                                    <div>
                                        <h2 className="text-2xl font-bold text-white">
                                            {isExpired() ? 'Assinatura Expirada' : 'Assinatura Ativa'}
                                        </h2>
                                        <p className="text-gray-400">Plano Premium</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-3xl font-bold text-gold-500">
                                        {getDaysRemaining()}
                                    </p>
                                    <p className="text-sm text-gray-400">dias restantes</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mt-6">
                                <div className="bg-black/30 rounded-lg p-4">
                                    <p className="text-sm text-gray-400 mb-1">Data de Ativação</p>
                                    <p className="text-white font-semibold">
                                        {new Date(subscription.created_at).toLocaleDateString('pt-BR')}
                                    </p>
                                </div>
                                <div className="bg-black/30 rounded-lg p-4">
                                    <p className="text-sm text-gray-400 mb-1">Valor Mensal</p>
                                    <p className="text-white font-semibold">R$ 300,00</p>
                                </div>
                            </div>

                            {subscription.google_email && (
                                <div className="mt-4 bg-black/30 rounded-lg p-4 flex items-center gap-3">
                                    <Calendar className="text-gold-500" size={20} />
                                    <div>
                                        <p className="text-sm text-gray-400">Google Calendar</p>
                                        <p className="text-white font-semibold">{subscription.google_email}</p>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Actions */}
                        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                            <h3 className="text-xl font-bold text-white mb-4">Ações</h3>
                            <div className="space-y-3">
                                {isExpired() && (
                                    <Button
                                        onClick={handleOpenPixPayment}
                                        className="w-full bg-green-600 hover:bg-green-700"
                                    >
                                        <CreditCard size={20} className="mr-2" />
                                        Renovar Assinatura (R$ 300/mês)
                                    </Button>
                                )}
                            </div>
                        </div>
                    </div>
                ) : (
                    // No Subscription
                    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 text-center">
                        <div className="bg-gold-500/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                            <CreditCard className="text-gold-500" size={40} />
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-3">Nenhuma Assinatura Ativa</h2>
                        <p className="text-gray-400 mb-6 max-w-md mx-auto">
                            Assine o Plano Premium e libere o sistema de agendamento online para seus clientes.
                        </p>

                        <div className="bg-black/30 rounded-lg p-6 mb-6 max-w-md mx-auto">
                            <p className="text-gold-500 text-3xl font-bold mb-2">R$ 300,00/mês</p>
                            <ul className="text-left text-gray-300 space-y-2 text-sm">
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 size={16} className="text-green-500" />
                                    Sistema de agendamento online
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 size={16} className="text-green-500" />
                                    Integração com Google Calendar
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 size={16} className="text-green-500" />
                                    Gestão completa de clientes
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 size={16} className="text-green-500" />
                                    Validade de 30 dias
                                </li>
                            </ul>
                        </div>

                        <Button
                            onClick={handleOpenPixPayment}
                            disabled={loading}
                            className="min-w-[280px]"
                        >
                            {loading ? 'Processando...' : 'Assinar Agora'}
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};
