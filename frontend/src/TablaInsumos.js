import React, { useEffect, useState } from 'react';

const TablaInsumos = () => {
  const [insumos, setInsumos] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3001/api/pagos')
      .then(res => res.json())
      .then(data => setInsumos(Array.isArray(data) ? data : []))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', color: 'white', fontSize: '14px' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #334155', color: '#60a5fa', textAlign: 'left' }}>
            <th style={tdStyle}>Producto</th>
            <th style={tdStyle}>Unidad</th>
            <th style={tdStyle}>Cant.</th>
            <th style={tdStyle}>Total c/IVA</th>
            <th style={tdStyle}>Proveedor</th>
            <th style={tdStyle}>Teléfono</th>
            <th style={tdStyle}>Ubicación</th>
          </tr>
        </thead>
        <tbody>
          {insumos.map((i) => (
            <tr key={i.id} style={{ borderBottom: '1px solid #1e293b' }}>
              <td style={tdStyle}><strong>{i.producto}</strong><br/><small style={{color: '#94a3b8'}}>{i.descripcion}</small></td>
              <td style={tdStyle}>{i.unidad}</td>
              <td style={tdStyle}>{i.cantidad}</td>
              <td style={tdStyle}>${Number(i.total_con_iva).toLocaleString()}</td>
              <td style={tdStyle}>{i.proveedor}</td>
              <td style={tdStyle}>{i.telefonos}</td>
              <td style={tdStyle}>{i.estado}, {i.localidad}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const tdStyle = { padding: '12px', borderBottom: '1px solid #334155' };

export default TablaInsumos;