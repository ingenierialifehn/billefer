import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

const TokenModal = ({ isOpen, onClose, onSubmit, amount }) => {
    const { t } = useTranslation();
    const [token, setToken] = useState('');

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-2xl p-6 w-96 animate-fade-in relative">
                <button onClick={onClose} className="absolute top-2 right-4 text-gray-500 hover:text-gray-800 text-2xl">&times;</button>

                <h2 className="text-xl font-bold text-center mb-4 text-epayco-slate">{t('confirm')} Payment</h2>
                <div className="bg-blue-50 p-3 rounded mb-4 text-center">
                    <p className="text-sm text-gray-600">Total</p>
                    <p className="text-2xl font-bold text-epayco-blue">${amount}</p>
                </div>

                <p className="text-sm text-gray-600 mb-4 text-center">{t('token_msg')}</p>

                <input
                    type="text"
                    maxLength="6"
                    className="w-full text-center text-3xl tracking-widest border border-gray-300 rounded-lg py-2 mb-6 focus:ring-2 focus:ring-epayco-blue focus:outline-none"
                    placeholder="000000"
                    value={token}
                    onChange={(e) => setToken(e.target.value.replace(/\D/, ''))}
                />

                <div className="flex gap-4">
                    <button onClick={onClose} className="w-1/2 bg-gray-200 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-300">
                        {t('cancel')}
                    </button>
                    <button onClick={() => onSubmit(token)} className="w-1/2 bg-epayco-blue text-white py-2 rounded-lg font-semibold hover:bg-blue-700 shadow-md">
                        {t('confirm')}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TokenModal;
