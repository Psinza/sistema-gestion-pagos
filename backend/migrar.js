const { Pool } = require('pg');

// Configuración de tu base de datos
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'sistema_pagos',
  password: 'admin123',
  port: 5432,
});

const data = [ /* Pega aquí todo tu JSON gigante */ ];

async function migrar() {
  const client = await pool.connect();
  
  try {
    console.log("Iniciando migración...");
    await client.query('BEGIN'); // Iniciamos una transacción

    for (const registro of data) {
      // 1. Insertar o verificar Proveedor
      const resProv = await client.query(
        'INSERT INTO proveedores (nombre) VALUES ($1) ON CONFLICT (nombre) DO UPDATE SET nombre=EXCLUDED.nombre RETURNING id',
        [registro.Proveedor]
      );
      const proveedorId = resProv.rows[0].id;

      // 2. Insertar o verificar Producto
      const resProd = await client.query(
        'INSERT INTO productos (descripcion) VALUES ($1) ON CONFLICT (descripcion) DO UPDATE SET descripcion=EXCLUDED.descripcion RETURNING id',
        [registro.Descripcion]
      );
      const productoId = resProd.rows[0].id;

      // 3. Insertar el detalle del Pago
      const queryPago = `
        INSERT INTO programacion_pagos 
        (item, item_punto, producto_id, insumo, cantidad, unidad, costo_unitario, total_neto, iva, total_con_iva, partes, total_a_pagar, ajuste_diferencial, proveedor_id)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)`;
      
      const valoresPago = [
        registro.Item, registro.ItemPunto, productoId, registro.Insumo, 
        registro.Cantidad, registro.Unidad, registro.Costo, registro.Total,
        registro.IVA, registro.TotalConIVA, registro.Partes, 
        registro.TotalAPagar, registro.AjusteDiferencial, proveedorId
      ];

      await client.query(queryPago, valoresPago);
    }

    await client.query('COMMIT');
    console.log("¡Migración completada con éxito!");
  } catch (e) {
    await client.query('ROLLBACK');
    console.error("Error en la migración, se deshicieron los cambios:", e);
  } finally {
    client.release();
    await pool.end();
  }
}

migrar();