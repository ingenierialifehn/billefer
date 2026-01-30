import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Swal from 'sweetalert2';
import api from '../api';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const { t, i18n } = useTranslation();
    const navigate = useNavigate();
    const [isLogin, setIsLogin] = useState(true);

    const [formData, setFormData] = useState({
        email: '',
        password: '',
        documento: '',
        nombres: '',
        celular: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post('/auth/login', {
                email: formData.email,
                password: formData.password
            });
            if (response.data.status) {
                localStorage.setItem('token', response.data.data.access_token);
                localStorage.setItem('user', JSON.stringify(response.data.data.user));
                Swal.fire({
                    icon: 'success',
                    title: t('welcome'),
                    showConfirmButton: false,
                    timer: 1500
                });
                navigate('/dashboard');
            }
        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: error.response?.data?.message || 'Login Failed'
            });
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post('/clients/register', {
                documento: formData.documento,
                nombres: formData.nombres,
                email: formData.email,
                celular: formData.celular
            });

            if (response.data.status) {
                Swal.fire({
                    icon: 'success',
                    title: 'Registro Exitoso',
                    text: `Tu contraseña temporal es tu número de documento: ${formData.documento}`,
                    confirmButtonColor: '#0059b3'
                });
                setIsLogin(true);
            }
        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: error.response?.data?.message || 'Register Failed'
            });
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 relative">
            <div className="absolute top-4 right-4 z-10">
                <select
                    className="bg-white border text-gray-700 py-1 px-3 rounded shadow"
                    onChange={(e) => i18n.changeLanguage(e.target.value)}
                    value={i18n.language}
                >
                    <option value="es">Español</option>
                    <option value="en">English</option>
                </select>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md transform transition-all">
                <div className="flex justify-center mb-6">
                    <img src="https://epayco.com/wp-content/uploads/2021/10/logo_epayco.png" alt="ePayco Logo" className="h-12" />
                </div>

                <div className="flex mb-6 border-b">
                    <button
                        className={`w-1/2 py-2 text-center font-semibold ${isLogin ? 'border-b-2 border-epayco-blue text-epayco-blue' : 'text-gray-400'}`}
                        onClick={() => setIsLogin(true)}
                    >
                        {t('login')}
                    </button>
                    <button
                        className={`w-1/2 py-2 text-center font-semibold ${!isLogin ? 'border-b-2 border-epayco-blue text-epayco-blue' : 'text-gray-400'}`}
                        onClick={() => setIsLogin(false)}
                    >
                        {t('register')}
                    </button>
                </div>

                {isLogin ? (
                    <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                            <label className="block text-sm text-gray-600 mb-1">Email</label>
                            <input
                                type="email"
                                name="email"
                                required
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-epayco-blue"
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label className="block text-sm text-gray-600 mb-1">Password</label>
                            <input
                                type="password"
                                name="password"
                                required
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-epayco-blue"
                                onChange={handleChange}
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-epayco-blue text-white py-2 rounded-lg hover:bg-blue-700 transition duration-300 font-bold shadow-lg"
                        >
                            {t('login')}
                        </button>
                    </form>
                ) : (
                    <form onSubmit={handleRegister} className="space-y-4">
                        <div>
                            <label className="block text-sm text-gray-600 mb-1">{t('document')}</label>
                            <input
                                type="text"
                                name="documento"
                                required
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-epayco-blue"
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label className="block text-sm text-gray-600 mb-1">Nombres</label>
                            <input
                                type="text"
                                name="nombres"
                                required
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-epayco-blue"
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label className="block text-sm text-gray-600 mb-1">Email</label>
                            <input
                                type="email"
                                name="email"
                                required
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-epayco-blue"
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label className="block text-sm text-gray-600 mb-1">{t('phone')}</label>
                            <input
                                type="text"
                                name="celular"
                                required
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-epayco-blue"
                                onChange={handleChange}
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-epayco-blue text-white py-2 rounded-lg hover:bg-blue-700 transition duration-300 font-bold shadow-lg"
                        >
                            {t('register')}
                        </button>
                    </form>
                )}
            </div>

            <div className="absolute bottom-4 text-gray-400 text-sm">
                BilleFer &copy; 2026
            </div>
        </div>
    );
};

export default Login;
