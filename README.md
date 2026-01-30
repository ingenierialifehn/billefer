# BilleFer

**Developed by Ing. Fernando Cáceres**

## Descripción
BilleFer es una aplicación de billetera digital profesional diseñada con altos estándares de calidad, seguridad y experiencia de usuario. Permite el registro de usuarios, recarga de saldo, y pagos seguros mediante un sistema de Tokens (OTP) simulados. La plataforma soporta múltiples monedas (USD, COP, EUR) e internacionalización (Español/Inglés).

## Stack Tecnológico

### Backend
- **Framework:** NestJS (v11)
- **Lenguaje:** TypeScript
- **Base de Datos:** MySQL (Dockerizada)
- **ORM:** TypeORM
- **Validación:** class-validator
- **Autenticación:** JWT
- **Arquitectura:** Clean Architecture (Modular, SOLID)

### Frontend
- **Librería:** React.js (v19)
- **Build Tool:** Vite
- **Estilos:** Tailwind CSS (v4)
- **Notificaciones:** SweetAlert2
- **Internacionalización:** i18next
- **HTTP Client:** Axios

## Ejecución Rápida con Docker (Recomendado)

Esta es la forma más sencilla de ejecutar todo el sistema (Backend + Frontend + Base de Datos).

1.  **Requisitos:** Tener instalado Docker y Docker Compose.
2.  **Ejecutar:**
    Desde la raíz del proyecto, corre el siguiente comando:
    ```bash
    docker-compose up -d --build
    ```
3.  **Acceso:**
    - **Frontend:** [http://localhost:5174](http://localhost:5174)
    - **Backend API:** [http://localhost:3005/api](http://localhost:3005/api)
    - **Base de Datos:** Puerto expuesto `3308` (Usuario: `root`, Pass: `root`, DB: `billefer`)

## Instalación y Ejecución Manual (Sin Docker)

### Prerrequisitos
- Node.js (v20+)
- MySQL ejecutándose localmente

### 1. Configuración del Backend

1.  Accede a la carpeta del backend:
    ```bash
    cd backend
    ```
2.  Instala las dependencias:
    ```bash
    npm install
    ```
3.  Configura las variables de entorno (`.env`) apuntando a tu instancia local de MySQL.
4.  Ejecuta el servidor:
    ```bash
    npm run start:dev
    ```

### 2. Configuración del Frontend

1.  Accede a la carpeta del frontend:
    ```bash
    cd frontend
    ```
2.  Instala las dependencias:
    ```bash
    npm install
    ```
3.  Ejecuta el servidor de desarrollo:
    ```bash
    npm run dev
    ```

## Uso de la Aplicación

1.  **Registro:** Al abrir la aplicación, selecciona la pestaña de **Registro**. Ingresa tus datos.
    - **IMPORTANTE:** Tu contraseña será tu **Número de Documento**.
2.  **Login:** Ingresa con tu **Email** y tu contraseña (Documento).
3.  **Recarga:** Usa el botón de Recarga para añadir saldo simulado.
4.  **Pagos:** 
    - Solicita un pago.
    - El sistema generará un Token (OTP) de 6 dígitos.
    - **En modo desarrollo, este token se muestra en la consola del backend o en una alerta del frontend.**
    - Ingresa el token para confirmar la transacción.

## Endpoints Principales (API)

- **Auth:** `/auth/login`, `/auth/register`
- **Wallet:** 
    - `/wallet/recharge` (Recarga)
    - `/wallet/request-payment` (Solicitar Pago - OTP)
    - `/wallet/confirm-payment` (Confirmar OTP)
    - `/wallet/balance` (Consulta Saldo)

---
*Este proyecto cumple con los requerimientos de la prueba técnica ePayco Cargo.*
