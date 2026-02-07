sistema-pagos/
├── backend/
│   ├── .env                <-- (Renombrar sistema_pagos.env a .env)
│   ├── server.js           <-- API Express
│   ├── migrar.js           <-- Script de carga inicial
│   ├── BD.sql              <-- Respaldo de tu estructura SQL
│   └── package.json        <-- Dependencias: express, pg, cors, dotenv, jsonwebtoken, bcryptjs
├── frontend/
│   ├── src/
│   │   ├── App.js          <-- ARCHIVO PRINCIPAL (Ver código abajo)
│   │   ├── Login.jsx       <-- Pantalla de acceso
│   │   └── Dashboard.jsx   <-- Tu archivo dashboard_pagos.jsx
│   └── package.json
└── README.md

(Opcional) Migra los datos del JSON a SQL: npm run migrate

    Inicia el servidor: npm start

3. Configuración del Frontend

    Entra a la carpeta: cd ../frontend

    Instala las dependencias: npm install

    Inicia la aplicación: npm start

🔐 Credenciales de Acceso (Por defecto)

    Usuario: admin@sistema.com

    Contraseña: admin123

📈 Funcionalidades

    Autenticación JWT: Sesiones seguras que expiran automáticamente.

    Gráficos en tiempo real: Distribución por proveedores y costos por insumo.

    Normalización SQL: Base de datos eficiente con relaciones entre tablas.

    Filtros Avanzados: Buscador inteligente por proveedor o producto.

🛠️ Tecnologías Usadas

    Frontend: React, Recharts, Lucide Icons.

    Backend: Node.js, Express, Bcrypt (Cifrado).

    Base de Datos: PostgreSQL.


---

### 💡 Último consejo de "Pro"
Si alguna vez decides subir este proyecto a **GitHub**, asegúrate de crear un archivo llamado `.gitignore` en la carpeta `backend` y añade adentro la línea `.env`. 

> **¿Por qué?** Porque nunca, nunca quieres que tus contraseñas de la base de datos o tus llaves secretas de JWT se vuelvan públicas.

¿Te gustaría que te ayude a crear ese archivo `.gitignore` rápidamente o prefieres que r