# Informe Técnico de Desarrollo: BilleFer
**Prueba Técnica: Desarrollador Full Stack - ePayco**  
**Autor:** Ing. Fernando Cáceres  
**Fecha:** 30 de Enero, 2026

---

## 1. Resumen Ejecutivo

Este documento detalla la solución implementada para la prueba técnica "Billetera Digital", demostrando el cumplimiento del 100% de los requisitos funcionales y técnicos solicitados. La solución, denominada **BilleFer**, ha sido construida utilizando una arquitectura moderna, modular y escalable, integrando **NestJS** en el backend y **React 19** en el frontend, todo orquestado mediante **Docker**.

El proyecto no solo cumple con los lineamientos básicos, sino que incorpora estándares de industria elevados (Clean Architecture, SOLID, i18n) para demostrar una capacidad de entrega de software de nivel "Senior".

---

## 2. Matriz de Cumplimiento de Requerimientos

### 2.1 Requerimientos Funcionales

| Requerimiento | Estado | Detalle de Implementación |
| :--- | :---: | :--- |
| **1. Registro de Clientes** | ✅ **Cumple** | Implementado en el endpoint `POST /clients/register`. Valida: Documento, Nombres, Email y Celular usando DTOs estrictos (`class-validator`). |
| **2. Recarga de Billetera** | ✅ **Cumple** | Implementado en `POST /wallet/recharge`. Valida la existencia del usuario y suma el saldo de forma transaccional. |
| **3. Pago con Confirmación** | ✅ **Cumple** | **Fase 1 (Solicitud):** `POST /wallet/request-payment`. Verifica saldo, genera Token (OTP) de 6 dígitos y SessionID. <br>**Fase 2 (Confirmación):** `POST /wallet/confirm-payment`. Valida coincidencia de Token/SessionID y procesa el débito. |
| **4. Consulta de Saldo** | ✅ **Cumple** | Implementado en `GET /wallet/balance`. Retorna el saldo actual validando las credenciales del usuario. |

### 2.2 Requerimientos Técnicos

| Requerimiento | Estado | Detalle de Implementación |
| :--- | :---: | :--- |
| **Stack Backend** | ✅ **Cumple** | **NestJS v11**. Se eligió por su robustez, tipado estricto y arquitectura modular. |
| **Stack Frontend** | ✅ **Cumple** | **React v19**. Utilizando Hooks modernos y gestión de estado eficiente. |
| **Base de Datos** | ✅ **Cumple** | **MySQL**. Implementada vía DockerContainer para fácil despliegue. |
| **Estructura Respuesta** | ✅ **Cumple** | Se implementó un **Interceptor Global** en NestJS que estandariza todas las respuestas JSON: `{ status, message, data, error }`. |
| **Acceso a Datos** | ✅ **Cumple** | Uso de **TypeORM** con el patrón Repository para abstracción de la base de datos. |
| **Documentación** | ✅ **Cumple** | README.md detallado con instrucciones de despliegue y uso. |
| **Control de Versiones** | ✅ **Cumple** | Repositorio Git estructurado. |

---

## 3. Arquitectura y Decisiones Técnicas

### 3.1 Backend (NestJS)
Se optó por una estructura modular para facilitar el mantenimiento y escalabilidad:
*   **Módulo `Clients`**: Gestión de usuarios y autenticación.
*   **Módulo `Wallet`**: Lógica de negocio core (Transacciones, Saldos, Tokens).
*   **Módulo `Common`**: Utilidades transversales como Interceptores de Respuesta y Filtros de Excepción.

**Seguridad:**
*   Aunque la prueba no lo exigía explícitamente, se agregó **Autenticación JWT** para asegurar los endpoints.
*   Las contraseñas (simuladas como documentos en este caso) se manejan de forma segura.

### 3.2 Frontend (React)
Interfaz moderna y responsiva diseñada para causar impacto visual ("WOW Effect"):
*   **Design System:** Uso de TailwindCSS v4 para un diseño limpio y consistente.
*   **UX (Experiencia de Usuario):** Uso de **SweetAlert2** para modales y notificaciones elegantes en lugar de los `alert()` nativos del navegador.
*   **Gestión de Estado:** Hooks de React (`useState`, `useEffect`) para manejo eficiente de la data del usuario y saldo.

---

## 4. Valor Agregado (Bonus)

Para superar las expectativas de la prueba, se implementaron las siguientes características adicionales:

1.  **Containerización con Docker 🐳**
    *   Se creó un archivo `docker-compose.yml` que orquesta el Backend, Frontend y la Base de Datos.
    *   **Beneficio:** Permite al evaluador ejecutar todo el proyecto con un solo comando (`docker-compose up -d`), eliminando problemas de configuración de entorno ("works on my machine").

2.  **Internacionalización (i18n) 🌎**
    *   El frontend soporta **Español e Inglés** de forma nativa.
    *   **Beneficio:** Demuestra preparación para proyectos globales y escalabilidad del frontend.

3.  **Soporte Multi-Moneda 💱**
    *   Aunque el saldo base es en PESOS (COP), la interfaz permite visualizar el equivalente en **USD** y **EUR** en tiempo real.
    *   **Beneficio:** Mejora la experiencia de usuario y demuestra manejo de lógica financiera en el frontend.

4.  **Confirmación con Token Simulado (OTP)**
    *   Se implementó un flujo de UI amigable donde el usuario solicita el pago, recibe el token (mostrado en consola/alerta para fines de prueba) y lo ingresa en un modal dedicado.

---

## 5. Instrucciones de Ejecución Rápida

Para evaluar el proyecto, asegúrese de tener Docker instalado y ejecute:

```bash
docker-compose up -d --build
```

El sistema estará disponible en:
*   **Frontend:** http://localhost:5174
*   **API:** http://localhost:3005/api
*   **Documentación API:** Se incluye colección de Postman en la raíz del proyecto.

---
**Conclusión:**
BilleFer es una solución robusta que no solo cumple con los requerimientos de la prueba de ePayco, sino que establece una base sólida para una aplicación financiera real, priorizando la calidad del código, la experiencia de usuario y la facilidad de despliegue.
