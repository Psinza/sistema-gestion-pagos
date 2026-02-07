import React, { useState, useEffect } from 'react';
import VistaGraficos from './VistaGraficos';
import FormularioInsumos from './FormularioInsumos';
import TablaInsumos from './TablaInsumos';
import FormularioUsuarios from './FormularioUsuarios';
import TablaUsuarios from './TablaUsuarios';

const Dashboard = ({ setAuthToken }) => {
  const [seccionActiva, setSeccionActiva] = useState('inicio');
  const [totalGeneral, setTotalGeneral] = useState(0);
  const [userName, setUserName] = useState('');

  // Cargar nombre de usuario y calcular el Total Acumulado
  const fetchData = async () => {
    const storedName = localStorage.getItem('userName');
    setUserName(storedName || 'Peter Administrador');

    try {
      const res = await fetch('http://localhost:3001/api/pagos');
      const data = await res.json();
      
      if (Array.isArray(data)) {
        // PREVENCIÓN DE NaN: Convertimos cada valor a número y validamos
        const suma = data.reduce((acc, curr) => {
          const valor = parseFloat(curr.total_con_iva);
          return acc + (isNaN(valor) ? 0 : valor);
        }, 0);
        setTotalGeneral(suma);
      }
    } catch (err) {
      console.error("Error al conectar con el API:", err);
      setTotalGeneral(0);
    }
  };

  useEffect(() => {
    fetchData();
  }, [seccionActiva]); // Se refresca cada vez que cambias de pestaña

  const handleLogout = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <div style={containerStyle}>
      {/* SIDEBAR LATERAL */}
      <div style={sidebarStyle}>
        <div style={logoSection}>
          <h2 style={{ color: '#60a5fa', margin: 0, fontSize: '22px' }}>SISTEMA PAGOS</h2>
          <p style={{ fontSize: '12px', color: '#94a3b8' }}>Sesión: {userName}</p>
        </div>

        <nav style={navStyle}>
          <button onClick={() => setSeccionActiva('inicio')} style={seccionActiva === 'inicio' ? btnActive : btnMenu}>
            📊 Panel de Control (Gráficos)
          </button>
          
          <div style={divider} />
          
          <button onClick={() => setSeccionActiva('nuevo-insumo')} style={seccionActiva === 'nuevo-insumo' ? btnActive : btnMenu}>
            ➕ Ingreso de Insumos
          </button>
          <button onClick={() => setSeccionActiva('lista-insumos')} style={seccionActiva === 'lista-insumos' ? btnActive : btnMenu}>
            📋 Listado de Insumos
          </button>
          
          <div style={divider} />
          
          <button onClick={() => setSeccionActiva('nuevo-usuario')} style={seccionActiva === 'nuevo-usuario' ? btnActive : btnMenu}>
            👤 Ingreso de Usuario
          </button>
          <button onClick={() => setSeccionActiva('lista-usuarios')} style={seccionActiva === 'lista-usuarios' ? btnActive : btnMenu}>
            👥 Listado de Usuarios
          </button>
          
          <div style={divider} />
          
          <button onClick={() => setSeccionActiva('impresion')} style={seccionActiva === 'impresion' ? btnActive : btnMenu}>
            🖨️ Impresión / Reportes
          </button>
        </nav>

        <button onClick={handleLogout} style={btnLogout}>Logout ➔</button>
      </div>

      {/* CONTENIDO PRINCIPAL */}
      <div style={mainStyle}>
        <header style={headerStyle}>
          <div>
            <h1 style={{ margin: 0, fontSize: '28px' }}>Gestión Real Time</h1>
            <span style={{ color: '#10b981', fontSize: '14px' }}>● Base de Datos: PostgreSQL (Actualizada)</span>
          </div>
          
          <div style={totalCard}>
            <span style={{ fontSize: '11px', color: '#94a3b8', letterSpacing: '1px' }}>TOTAL ACUMULADO</span>
            <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#60a5fa' }}>
              ${Number(totalGeneral).toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </div>
          </div>
        </header>

        <div style={contentWrapper}>
          <h3 style={sectionTitle}>MÓDULO: {seccionActiva.replace('-', ' ').toUpperCase()}</h3>
          
          {/* RENDERIZADO DE COMPONENTES */}
          {seccionActiva === 'inicio' && <VistaGraficos />}
          {seccionActiva === 'nuevo-insumo' && <FormularioInsumos />}
          {seccionActiva === 'lista-insumos' && <TablaInsumos />}
          {seccionActiva === 'nuevo-usuario' && <FormularioUsuarios />}
          {seccionActiva === 'lista-usuarios' && <TablaUsuarios />}
          
          {seccionActiva === 'impresion' && (
            <div style={{ textAlign: 'center', padding: '100px' }}>
               <button onClick={() => window.print()} style={btnPrimary}>Generar Reporte del Sistema</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ESTILOS CSS-IN-JS
const containerStyle = { display: 'flex', height: '100vh', backgroundColor: '#0f172a', color: 'white', fontFamily: 'Inter, sans-serif' };
const sidebarStyle = { width: '280px', background: '#1e293b', display: 'flex', flexDirection: 'column', borderRight: '1px solid #334155' };
const logoSection = { padding: '40px 25px', borderBottom: '1px solid #334155' };
const navStyle = { flex: 1, padding: '20px', display: 'flex', flexDirection: 'column', gap: '8px' };
const btnMenu = { padding: '14px 20px', background: 'transparent', color: '#cbd5e1', border: 'none', textAlign: 'left', cursor: 'pointer', borderRadius: '12px', fontSize: '14px', transition: '0.2s' };
const btnActive = { ...btnMenu, background: '#3b82f6', color: 'white', fontWeight: 'bold' };
const divider = { height: '1px', background: '#334155', margin: '10px 0' };
const btnLogout = { margin: '20px', padding: '12px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' };
const mainStyle = { flex: 1, padding: '40px', overflowY: 'auto' };
const headerStyle = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' };
const totalCard = { background: '#1e293b', padding: '20px 30px', borderRadius: '16px', border: '1px solid #334155', textAlign: 'right', minWidth: '200px' };
const contentWrapper = { background: '#1e293b', padding: '40px', borderRadius: '20px', border: '1px solid #334155', minHeight: '60vh' };
const sectionTitle = { color: '#60a5fa', fontSize: '13px', letterSpacing: '2px', marginBottom: '30px', marginTop: 0 };
const btnPrimary = { padding: '15px 30px', background: '#10b981', color: 'white', border: 'none', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer' };

export default Dashboard;