const express = require('express');
const router = express.Router();
const { Pool } = require('pg');
const pool = new Pool();

// Obtener el stock actual agrupado por producto
router.get('/stock', async (req, res) => {
  try {
    const query = `
      SELECT 
        p.id, 
        p.descripcion as producto, 
        SUM(pp.cantidad) as total_unidades,
        MAX(pp.fecha) as ultima_entrada
      FROM productos p
      LEFT JOIN programacion_pagos pp ON p.id = pp.producto_id
      GROUP BY p.id, p.descripcion
      ORDER BY total_unidades DESC;
    `;
    const result = await pool.query(query);
    res.json(result.rows);
  } catch (e) {
    res.status(500).json({ error: "Error al calcular el inventario" });
  }
});

module.exports = router;