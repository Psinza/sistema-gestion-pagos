const express = require('express');
const router = express.Router();
const pool = require('../db');

// OBTENER LISTADO COMPLETO
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM programacion_pagos ORDER BY id DESC');
    res.json(result.rows);
  } catch (err) {
    console.error("Error al obtener datos:", err.message);
    res.status(500).json({ error: "Error en el servidor: " + err.message });
  }
});

// GUARDAR NUEVO INSUMO Y PROVEEDOR
router.post('/', async (req, res) => {
  const { 
    producto, descripcion, unidad, precio, cantidad, iva, total_con_iva,
    proveedor, proveedor_direccion, localidad, estado, municipio, parroquia, telefonos 
  } = req.body;

  try {
    const query = `
      INSERT INTO programacion_pagos (
        producto, descripcion, unidad, precio, cantidad, iva, total_con_iva,
        proveedor, proveedor_direccion, localidad, estado, municipio, parroquia, telefonos
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14) 
      RETURNING *`;
    
    const values = [
      producto, descripcion, unidad, precio, cantidad, iva, total_con_iva,
      proveedor, proveedor_direccion, localidad, estado, municipio, parroquia, telefonos
    ];

    const result = await pool.query(query, values);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Error al insertar:", err.message);
    res.status(500).json({ error: "Error al guardar: " + err.message });
  }
});

module.exports = router;