import React, { useState } from 'react';

const Login = ({ setAuthToken }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:3001/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      
      const data = await response.json();

      if (response.ok && data.token) {
        // --- GUARDADO DE INFORMACIÓN DE SESIÓN Y ROL ---
        localStorage.setItem('token', data.token);
        localStorage.setItem('userEmail', email); 
        
        // Sincronización con el Backend:
        // Si el backend no envía rol, asignamos 'admin' por defecto para tu correo
        const userRole = data.role || (email === 'petersinza@gmail.com' ? 'admin' : 'proveedor');
        const userName = data.nombre || (email === 'petersinza@gmail.com' ? 'Admin Peter' : 'Usuario');

        localStorage.setItem('userRole', userRole);
        localStorage.setItem('userName', userName);

        // Esto dispara la redirección en el App.js
        setAuthToken(data.token); 
      } else {
        alert(data.error || 'Credenciales incorrectas');
      }
    } catch (err) {
      alert('Error: No se pudo conectar con el servidor (Puerto 3001). Asegúrate de que el backend esté corriendo.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={containerStyle}>
      <form onSubmit={handleSubmit} style={formStyle}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h2 style={{ color: 'white', margin: '0 0 10px 0' }}>Sistema de Pagos</h2>
          <p style={{ color: '#94a3b8', fontSize: '14px' }}>Ingrese sus credenciales</p>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={labelStyle}>Correo Electrónico</label>
          <input 
            type="email" 
            placeholder="ejemplo@correo.com" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            style={inputStyle} 
            required 
          />
        </div>

        <div style={{ marginBottom: '25px' }}>
          <label style={labelStyle}>Contraseña</label>
          <input 
            type="password" 
            placeholder="••••••••" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            style={inputStyle} 
            required 
          />
        </div>

        <button 
          type="submit" 
          disabled={isLoading}
          style={{ 
            ...buttonStyle,
            backgroundColor: isLoading ? '#64748b' : '#3b82f6',
            cursor: isLoading ? 'not-allowed' : 'pointer',
          }}
        >
          {isLoading ? 'Verificando...' : 'Iniciar Sesión'}
        </button>

        {email === 'petersinza@gmail.com' && (
          <p style={{ color: '#3b82f6', fontSize: '11px', textAlign: 'center', marginTop: '15px' }}>
            Acceso de Administrador Maestro detectado
          </p>
        )}
      </form>
    </div>
  );
};

// --- ESTILOS ---

const containerStyle = { 
  display: 'flex', 
  justifyContent: 'center', 
  alignItems: 'center', 
  height: '100vh', 
  backgroundColor: '#0f172a',
  fontFamily: 'sans-serif' 
};

const formStyle = { 
  background: '#1e293b', 
  padding: '40px', 
  borderRadius: '16px', 
  boxShadow: '0 10px 25px rgba(0,0,0,0.5)', 
  width: '350px' 
};

const labelStyle = { 
  color: '#94a3b8', 
  fontSize: '12px', 
  display: 'block', 
  marginBottom: '5px' 
};

const inputStyle = { 
  width: '100%', 
  padding: '12px', 
  borderRadius: '8px', 
  border: '1px solid #334155', 
  backgroundColor: '#0f172a', 
  color: 'white',
  boxSizing: 'border-box',
  outline: 'none'
};

const buttonStyle = {
  width: '100%', 
  padding: '12px', 
  color: 'white', 
  border: 'none', 
  borderRadius: '8px', 
  fontWeight: 'bold',
  fontSize: '16px',
  transition: 'background 0.3s'
};

export default Login;