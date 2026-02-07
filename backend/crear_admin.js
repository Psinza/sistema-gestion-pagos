const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

async function crearUsuario() {
  const nombre = 'Peter Admin';
  const email = 'petersinza@gmail.com';
  // PEGA AQUÍ EL CÓDIGO QUE GENERASTE EN EL PASO 1
  const hash = 'TU_HASH_AQUÍ'; 

  try {
    // Primero borramos si existe el anterior para evitar errores de duplicado
    await pool.query('DELETE FROM usuarios WHERE email = $1', [email]);
    
    // Insertamos tu nuevo usuario
    await pool.query(
      'INSERT INTO usuarios (nombre, email, password_hash) VALUES ($1, $2, $3)',
      [nombre, email, hash]
    );
    console.log('✅ ¡Usuario petersinza@gmail.com creado con éxito!');
  } catch (err) {
    console.error('❌ Error al crear usuario:', err);
  } finally {
    pool.end();
  }
}

crearUsuario();