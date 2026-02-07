const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

async function crearAdmin() {
  const email = 'petersinza@gmail.com';
  const nombre = 'Peter Administrador';
  const hash = '$2a$10$sf1WC8A4jEOuT12UQNgaUOv7Vnobya5Au6ssa62n8QfogwffgzvxW'; // <--- PEGA AQUÍ TU CÓDIGO $2b$...

  try {
    // Limpiamos cualquier intento previo
    await pool.query('DELETE FROM usuarios WHERE email = $1', [email]);
    
    // Insertamos tu usuario final
    await pool.query(
      'INSERT INTO usuarios (nombre, email, password_hash) VALUES ($1, $2, $3)',
      [nombre, email, hash]
    );
    console.log('✅ Usuario Peter creado con éxito. Ya puedes loguearte.');
  } catch (err) {
    console.error('❌ Error:', err);
  } finally {
    pool.end();
  }
}

crearAdmin();