import React, { useState } from 'react';

const FormularioUsuarios = () => {
  const [user, setUser] = useState({ nombre: '', email: '', password: '', rol: 'usuario' });

  const guardarUsuario = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:3001/api/usuarios', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user)
      });
      if (res.ok) {
        alert("✅ Usuario registrado con éxito");
        setUser({ nombre: '', email: '', password: '', rol: 'usuario' });
      }
    } catch (err) { alert("❌ Error al conectar con el servidor"); }
  };

  return (
    <form onSubmit={guardarUsuario} style={formStyle}>
      <input style={inStyle} type="text" placeholder="Nombre Completo" value={user.nombre} onChange={e => setUser({...user, nombre: e.target.value})} required />
      <input style={inStyle} type="email" placeholder="Correo Electrónico" value={user.email} onChange={e => setUser({...user, email: e.target.value})} required />
      <input style={inStyle} type="password" placeholder="Contraseña" value={user.password} onChange={e => setUser({...user, password: e.target.value})} required />
      <select style={inStyle} value={user.rol} onChange={e => setUser({...user, rol: e.target.value})}>
        <option value="usuario">Usuario Estándar</option>
        <option value="admin">Administrador</option>
      </select>
      <button style={btnStyle} type="submit">Registrar Usuario</button>
    </form>
  );
};

const formStyle = { display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '400px' };
const inStyle = { padding: '12px', borderRadius: '8px', border: '1px solid #334155', background: '#0f172a', color: 'white' };
const btnStyle = { padding: '12px', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' };

export default FormularioUsuarios;