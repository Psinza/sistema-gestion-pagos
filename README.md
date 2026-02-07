# 🏦 Sistema de Programación de Pagos

Este es un sistema Full-Stack diseñado para la gestión y visualización de pagos financieros, con gráficos dinámicos, base de datos SQL y autenticación segura.

## 🚀 Estructura del Proyecto

- **/backend**: API REST en Node.js, Express y PostgreSQL.
- **/frontend**: Dashboard interactivo desarrollado en React con Recharts.

---

## 🛠️ Instalación y Configuración

### 1. Base de Datos (PostgreSQL)
1. Crea una base de datos llamada `sistema_pagos`.
2. Ejecuta los comandos SQL del archivo `backend/BD.sql` para crear las tablas de `proveedores`, `productos`, `programacion_pagos` y `usuarios`.
3. Inserta el usuario administrador inicial para poder entrar.

### 2. Configuración del Backend
1. Entra a la carpeta: `cd backend`
2. Instala las dependencias: `npm install`
3. Crea un archivo `.env` basado en el siguiente modelo:
   ```text
   DB_USER=tu_usuario
   DB_PASSWORD=tu_password
   DB_HOST=localhost
   DB_PORT=5432
   DB_DATABASE=sistema_pagos
   JWT_SECRET=secreto_muy_seguro_123
   PORT=3001