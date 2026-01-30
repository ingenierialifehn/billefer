import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n
    .use(initReactI18next)
    .init({
        lng: 'es', // default language
        fallbackLng: 'es',
        interpolation: {
            escapeValue: false, // react already safes from xss
        },
        resources: {
            en: {
                translation: {
                    welcome: "Welcome back",
                    balance: "Current Balance",
                    recharge: "Recharge Wallet",
                    pay: "Pay",
                    history: "Transaction History",
                    logout: "Logout",
                    login: "Login",
                    register: "Register",
                    document: "Document ID",
                    phone: "Phone Number",
                    amount: "Amount",
                    confirm: "Confirm",
                    cancel: "Cancel",
                    success: "Success",
                    error: "Error",
                    token_msg: "Enter the 6-digit token sent to your email",
                    developed_by: "Developed by Ing. Fernando Cáceres"
                }
            },
            es: {
                translation: {
                    welcome: "Bienvenido de nuevo",
                    balance: "Saldo Actual",
                    recharge: "Recargar Billetera",
                    pay: "Pagar",
                    history: "Historial",
                    logout: "Cerrar Sesión",
                    login: "Iniciar Sesión",
                    register: "Registrarse",
                    document: "Documento",
                    phone: "Celular",
                    amount: "Valor",
                    confirm: "Confirmar",
                    cancel: "Cancelar",
                    success: "Éxito",
                    error: "Error",
                    token_msg: "Ingresa el token de 6 dígitos enviado a tu correo",
                    developed_by: "Desarrollado por Ing. Fernando Cáceres"
                }
            }
        }
    });

export default i18n;
