import React, { useEffect, useState } from 'react';

const TablaUsuarios = () => {
  const [usuarios, setUsuarios] = useState([]); // Inicializado como array vacío
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    fetch('http://localhost:3001/api/usuarios')
      .then(res => res.json())
      .then(data => {
        // VALIDACIÓN CRÍTICA: Si data no es un array, ponemos un array vacío
        setUsuarios(Array.isArray(data) ? data : []);
        setCargando(false);
      })
      .catch(err => {
        console.error("Error cargando usuarios:", err);
        setUsuarios([]); // En caso de error, mantenemos el array vacío
        setCargando(false);
      });
  }, []);

  if (cargando) return <p style={{ textAlign: 'center', color: '#94a3b8' }}>Cargando personal...</p>;

  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', color: 'white' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #334155', color: '#60a5fa' }}>
            <th style={pStyle}>Nombre</th>
            <th style={pStyle}>Email</th>
            <th style={pStyle}>Rol</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.length > 0 ? (
            usuarios.map(u => (
              <tr key={u.id} style={{ borderBottom: '1px solid #1e293b' }}>
                <td style={pStyle}>{u.nombre}</td>
                <td style={pStyle}>{u.email}</td>
                <td style={pStyle}>
                  <span style={rolTag}>{u.rol}</span>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" style={{ padding: '20px', textAlign: 'center', color: '#94a3b8' }}>
                No se encontraron usuarios registrados.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

const pStyle = { padding: '12px', textAlign: 'left' };
const rolTag = { 
  background: '#1e293b', 
  padding: '4px 10px', 
  borderRadius: '6px', 
  fontSize: '12px', 
  border: '1px solid #334155',
  color: '#60a5fa'
};

export default TablaUsuarios;