// backend/server.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const pool = require('./db'); 

const app = express();
app.use(cors());
app.use(express.json());

// Prueba inicial de conexión
pool.query('SELECT NOW()', (err) => {
  if (err) console.error('❌ Error crítico de DB:', err.message);
  else console.log('✅ Conexión estable a la Base de Datos');
});

// Definición de rutas
app.use('/api/auth', require('./routes/auth'));
app.use('/api/pagos', require('./routes/pagos'));
app.use('/api/usuarios', require('./routes/usuarios'));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Backend corriendo en http://localhost:${PORT}`);
});