import React from 'react';
import { useTranslation } from 'react-i18next';

const Footer = () => {
    const { t } = useTranslation();
    return (
        <footer className="bg-gray-800 text-white py-6 mt-10">
            <div className="container mx-auto text-center">
                <p className="font-semibold text-lg">{t('developed_by')}</p>
                <div className="flex justify-center gap-4 mt-2">
                    <span className="text-gray-400 text-sm">BilleFer Full Stack Project not ePayco Official</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
