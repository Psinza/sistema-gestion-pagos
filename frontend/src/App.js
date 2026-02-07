import React, { useState, useEffect } from 'react';
import Login from './Login';
import DashboardPagos from './Dashboard';

function App() {
  // Inicializamos el estado buscando un token previo
  const [token, setToken] = useState(localStorage.getItem('token'));

  // Efecto para monitorear cambios en el almacenamiento (opcional)
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  const handleLogout = () => {
    if (window.confirm("¿Estás seguro de que deseas cerrar sesión?")) {
      localStorage.removeItem('token');
      localStorage.removeItem('userRole'); // Limpiamos también el rol
      setToken(null);
    }
  };

  return (
    <div className="App" style={{ backgroundColor: '#0f172a', minHeight: '100vh' }}>
      {!token ? (
        // Si no existe token, renderizamos la pantalla de acceso
        <Login setAuthToken={setToken} />
      ) : (
        // Si hay token, mostramos el dashboard con el botón de salida mejorado
        <>
          <nav style={{
            position: 'fixed', // Cambiado a fixed para que no se mueva al hacer scroll
            top: '25px', 
            right: '30px', 
            zIndex: 2000 // Mayor prioridad para que siempre esté arriba
          }}>
            <button 
              onClick={handleLogout}
              onMouseOver={(e) => e.target.style.backgroundColor = '#dc2626'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#ef4444'}
              style={{
                padding: '10px 18px',
                backgroundColor: '#ef4444',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '14px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.4)',
                transition: 'all 0.3s ease'
              }}
            >
              <span style={{ fontSize: '18px' }}>Logout</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                <polyline points="16 17 21 12 16 7"></polyline>
                <line x1="21" y1="12" x2="9" y2="12"></line>
              </svg>
            </button>
          </nav>
          
          {/* Componente principal con los datos de almillas, botas, etc. */}
          <DashboardPagos />
        </>
      )}
    </div>
  );
}

export default App;