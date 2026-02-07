// backend/db.js
const { Pool } = require('pg');
require('dotenv').config();

console.log("DEBUG: Intentando conectar a la DB con usuario:", process.env.DB_USER);

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: String(process.env.DB_PASSWORD || ''), // Evita el error SASL
  port: process.env.DB_PORT,
});

module.exports = pool; // Exportamos la conexión ya lista