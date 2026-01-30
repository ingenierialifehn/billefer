import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Swal from 'sweetalert2';
import api from '../api';
import TokenModal from './TokenModal';
import Footer from './Footer';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const { t, i18n } = useTranslation();
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [balance, setBalance] = useState(0); // in COP
    const [currency, setCurrency] = useState('COP'); // COP, USD, EUR

    // Modal State
    const [isTokenOpen, setIsTokenOpen] = useState(false);
    const [currentSessionId, setCurrentSessionId] = useState(null);
    const [pendingAmount, setPendingAmount] = useState(0);

    const rates = { COP: 1, USD: 0.00025, EUR: 0.00023 }; // Approx

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (!storedUser) {
            navigate('/');
            return;
        }
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        fetchBalance(parsedUser);
    }, []);

    const fetchBalance = async (userData) => {
        try {
            const res = await api.get(`/wallet/balance?documento=${userData.documento}&celular=${userData.celular}`);
            if (res.data.status) {
                setBalance(parseFloat(res.data.data.balance));
            }
        } catch (err) {
            console.error(err);
        }
    };

    const formatMoney = (amount, cur) => {
        const value = amount * (rates[cur] || 1);
        return new Intl.NumberFormat(i18n.language === 'es' ? 'es-CO' : 'en-US', {
            style: 'currency',
            currency: cur
        }).format(value);
    };

    const handleRecharge = async () => {
        // Step 1: Select Currency
        const { value: selectedCurrency } = await Swal.fire({
            title: 'Selecciona la Moneda',
            input: 'select',
            inputOptions: {
                'COP': 'Pesos Colombianos (COP)',
                'USD': 'Dólares (USD)',
                'EUR': 'Euros (EUR)'
            },
            inputPlaceholder: 'Selecciona una moneda',
            showCancelButton: true,
            confirmButtonColor: '#0059b3',
            inputValidator: (value) => {
                if (!value) return 'Debes seleccionar una moneda';
            }
        });

        if (!selectedCurrency) return;

        // Step 2: Input Amount
        const { value: amount } = await Swal.fire({
            title: t('recharge'),
            input: 'number',
            inputLabel: `Monto en ${selectedCurrency}`,
            inputPlaceholder: 'Ej: 100',
            showCancelButton: true,
            confirmButtonColor: '#0059b3',
            inputValidator: (value) => {
                if (!value || value <= 0) {
                    return 'Por favor ingresa un monto válido';
                }
            }
        });

        if (!amount) return;

        // Convert to COP for backend consistency
        // Rate logic: 1 COP = rates[CUR]. So 1 CUR = 1 / rates[CUR] COPs.
        const conversionRate = rates[selectedCurrency] || 1;
        const amountInCOP = Number(amount) / conversionRate;

        // Step 2: Simulate Card Selection (Purely visual)
        const { value: paymentMethod } = await Swal.fire({
            title: 'Selecciona Método de Pago',
            input: 'radio',
            inputOptions: {
                'card': 'Tarjeta Crédito/Débito',
                'pse': 'PSE (Transferencia Bank)'
            },
            inputValue: 'card',
            showCancelButton: true,
            confirmButtonColor: '#0059b3'
        });

        if (!paymentMethod) return;

        // Step 3: Simulate Card Details Input
        if (paymentMethod === 'card') {
            const { value: cardDetails } = await Swal.fire({
                title: 'Datos de Tarjeta (Simulados)',
                width: '600px', // Wider modal
                padding: '2em',
                html: `
                    <div style="text-align: left; display: flex; flex-direction: column; gap: 1rem;">
                        <div>
                            <label style="font-weight: 600; color: #374151; margin-bottom: 4px; display: block;">Número de Tarjeta</label>
                            <input id="swal-input1" class="swal2-input" style="width: 100%; box-sizing: border-box; margin: 0;" placeholder="0000 0000 0000 0000">
                        </div>
                        
                        <div style="display: flex; gap: 1rem;">
                            <div style="flex: 1;">
                                <label style="font-weight: 600; color: #374151; margin-bottom: 4px; display: block;">Vencimiento</label>
                                <input id="swal-input2" class="swal2-input" style="width: 100%; box-sizing: border-box; margin: 0;" placeholder="MM/YY">
                            </div>
                            <div style="flex: 1;">
                                <label style="font-weight: 600; color: #374151; margin-bottom: 4px; display: block;">CVC</label>
                                <input id="swal-input3" class="swal2-input" style="width: 100%; box-sizing: border-box; margin: 0;" placeholder="123">
                            </div>
                        </div>

                        <div>
                            <label style="font-weight: 600; color: #374151; margin-bottom: 4px; display: block;">Nombre del Titular</label>
                            <input id="swal-input4" class="swal2-input" style="width: 100%; box-sizing: border-box; margin: 0;" placeholder="Nombre Apellido">
                        </div>
                    </div>
                `,
                focusConfirm: false,
                showCancelButton: true,
                confirmButtonColor: '#0059b3',
                confirmButtonText: 'Pagar Ahora',
                cancelButtonText: 'Cancelar',
                preConfirm: () => {
                    const number = document.getElementById('swal-input1').value;
                    const date = document.getElementById('swal-input2').value;
                    const cvc = document.getElementById('swal-input3').value;
                    const name = document.getElementById('swal-input4').value;

                    if (!number || !date || !cvc || !name) {
                        Swal.showValidationMessage('Por favor completa todos los campos simulados');
                    }
                    return [number, date, cvc, name];
                }
            });
            if (!cardDetails) return;
        } else {
            // Simulate PSE loading
            let timerInterval;
            await Swal.fire({
                title: 'Conectando con PSE...',
                html: 'Redirigiendo a tu banco simulado en <b></b> ms.',
                timer: 2000,
                timerProgressBar: true,
                didOpen: () => {
                    Swal.showLoading();
                    const b = Swal.getHtmlContainer().querySelector('b');
                    timerInterval = setInterval(() => {
                        b.textContent = Swal.getTimerLeft();
                    }, 100);
                },
                willClose: () => {
                    clearInterval(timerInterval);
                }
            });
        }

        // Show processing
        Swal.fire({
            title: 'Procesando Transacción...',
            timer: 1500,
            didOpen: () => {
                Swal.showLoading();
            }
        });

        // Actual API Call
        try {
            const res = await api.post('/wallet/recharge', {
                documento: user.documento,
                celular: user.celular,
                valor: amountInCOP
            });
            if (res.data.status) {
                // Formatting for display message
                const displayAmount = new Intl.NumberFormat(i18n.language === 'es' ? 'es-CO' : 'en-US', {
                    style: 'currency', currency: selectedCurrency
                }).format(amount);

                Swal.fire({
                    icon: 'success',
                    title: t('success'),
                    text: `Recarga de ${displayAmount} exitosa. Tu saldo ha sido actualizado.`
                });
                fetchBalance(user);
            }
        } catch (err) {
            Swal.fire({ icon: 'error', title: 'Error', text: 'Falló la recarga' });
        }
    };

    const handleRequestPayment = async () => {
        const { value: amount } = await Swal.fire({
            title: t('pay'),
            input: 'number',
            inputLabel: 'Monto a pagar (COP)',
            inputPlaceholder: 'Ej: 20000',
            showCancelButton: true,
            confirmButtonColor: '#0059b3'
        });

        if (amount) {
            try {
                const res = await api.post('/wallet/request-payment', {
                    documento: user.documento,
                    celular: user.celular,
                    valor: Number(amount)
                });
                if (res.data.status) {
                    setCurrentSessionId(res.data.data.sessionId);
                    setPendingAmount(amount);
                    setIsTokenOpen(true);

                    // Show simulated token info for demo purposes
                    Swal.fire({
                        icon: 'info',
                        title: 'Token Enviado',
                        text: 'Revisa la consola del backend para ver el token simulado.'
                    });
                }
            } catch (err) {
                Swal.fire({ icon: 'error', title: 'Error', text: err.response?.data?.message || 'Error al solicitar pago' });
            }
        }
    };

    const handleConfirmPayment = async (token) => {
        try {
            const res = await api.post('/wallet/confirm-payment', {
                sessionId: currentSessionId,
                token: token
            });
            if (res.data.status) {
                setIsTokenOpen(false);
                Swal.fire({ icon: 'success', title: t('success'), text: 'Pago realizado correctamente' });
                fetchBalance(user);
            }
        } catch (err) {
            Swal.fire({ icon: 'error', title: 'Error', text: err.response?.data?.message || 'Token inválido' });
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Header */}
            <header className="bg-white shadow-md p-4 flex justify-between items-center px-8">
                <div className="flex items-center gap-4">
                    <img src="https://epayco.com/wp-content/uploads/2021/10/logo_epayco.png" alt="Logo" className="h-8" />
                    <span className="font-bold text-gray-700 hidden sm:block">BilleFer</span>
                </div>
                <div className="flex items-center gap-4">
                    <select
                        className="bg-gray-100 border-none rounded p-1 text-sm focus:ring-0"
                        onChange={(e) => i18n.changeLanguage(e.target.value)}
                        value={i18n.language}
                    >
                        <option value="es">ES</option>
                        <option value="en">EN</option>
                    </select>
                    <button onClick={handleLogout} className="text-red-500 font-semibold hover:text-red-700 text-sm">
                        {t('logout')}
                    </button>
                </div>
            </header>

            {/* Content */}
            <main className="flex-grow container mx-auto p-6">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">{t('welcome')}, {user?.nombres}!</h1>
                <p className="text-gray-500 mb-8">Administra tu dinero de forma segura.</p>

                {/* Currency Selector */}
                <div className="flex gap-2 mb-6">
                    {['COP', 'USD', 'EUR'].map(cur => (
                        <button
                            key={cur}
                            onClick={() => setCurrency(cur)}
                            className={`px-4 py-2 rounded-full font-bold transition-all ${currency === cur ? 'bg-blue-600 text-white shadow-lg scale-105' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
                        >
                            {cur}
                        </button>
                    ))}
                </div>

                {/* Balance Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white p-6 rounded-2xl shadow-xl card-hover transform transition-all">
                        <p className="opacity-80 text-sm mb-1">{t('balance')}</p>
                        <h2 className="text-4xl font-extrabold tracking-tight">
                            {formatMoney(balance, currency)}
                        </h2>
                        <p className="text-sm mt-4 opacity-75 text-right">{currency}</p>
                    </div>
                    {/* Placeholder Cards for UI aesthetics */}
                    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 flex flex-col justify-center items-center opacity-60">
                        <span className="text-gray-400 text-3xl mb-2">💳</span>
                        <p className="text-gray-500">Tarjetas Guardadas (Próximamente)</p>
                    </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
                    <button
                        onClick={handleRecharge}
                        className="bg-white border-2 border-blue-600 text-blue-600 p-6 rounded-xl hover:bg-blue-50 transition-colors flex flex-col items-center gap-2 group shadow-sm hover:shadow-md"
                    >
                        <span className="text-2xl group-hover:scale-110 transition-transform">💰</span>
                        <span className="font-bold text-lg">{t('recharge')}</span>
                    </button>

                    <button
                        onClick={handleRequestPayment}
                        className="bg-gray-700 text-white p-6 rounded-xl hover:bg-gray-800 transition-colors flex flex-col items-center gap-2 group shadow-lg hover:shadow-xl"
                    >
                        <span className="text-2xl group-hover:scale-110 transition-transform">💸</span>
                        <span className="font-bold text-lg">{t('pay')}</span>
                    </button>
                </div>
            </main>

            <TokenModal
                isOpen={isTokenOpen}
                onClose={() => setIsTokenOpen(false)}
                onSubmit={handleConfirmPayment}
                amount={formatMoney(pendingAmount, currency)}
            />

            <Footer />
        </div>
    );
};

export default Dashboard;
