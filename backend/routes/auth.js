const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../db'); // <--- ESTA ES LA CLAVE. Debe importar el archivo corregido.

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    // Usamos el pool que ya tiene la contraseña como string
    const result = await pool.query('SELECT * FROM usuarios WHERE email = $1', [email]);
    
    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Usuario no encontrado' });
    }

    const user = result.rows[0];
    const match = await bcrypt.compare(password, user.password_hash);
    
    if (!match) {
      return res.status(401).json({ error: 'Contraseña incorrecta' });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role || 'admin' },
      process.env.JWT_SECRET || 'clave_maestra',
      { expiresIn: '12h' }
    );

    res.json({ 
      token, 
      nombre: user.nombre, 
      email: user.email, 
      role: user.role || 'admin' 
    });

  } catch (err) {
    console.error("Error en Login:", err.message);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;