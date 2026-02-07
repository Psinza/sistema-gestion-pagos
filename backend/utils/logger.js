const { Pool } = require('pg');
const pool = new Pool();

const registrarAccion = async (email, accion, detalle) => {
  try {
    await pool.query(
      'INSERT INTO auditoria (usuario_email, accion, detalle) VALUES ($1, $2, $3)',
      [email, accion, detalle]
    );
  } catch (e) {
    console.error("Error en log de auditoría:", e);
  }
};

module.exports = registrarAccion;