import React, { useEffect, useState } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const VistaGraficos = () => {
  const [dataPagos, setDataPagos] = useState([]);
  const [dataUsers, setDataUsers] = useState([]);

  useEffect(() => {
    // Cargar datos para los gráficos
    Promise.all([
      fetch('http://localhost:3001/api/pagos').then(res => res.json()),
      fetch('http://localhost:3001/api/usuarios').then(res => res.json())
    ]).then(([pagos, usuarios]) => {
      setDataPagos(Array.isArray(pagos) ? pagos : []);
      setDataUsers(Array.isArray(usuarios) ? usuarios : []);
    }).catch(err => console.error("Error en gráficos:", err));
  }, []);

  // Lógica para gráfico de Insumos (Precios por Producto)
  const chartInsumos = {
    labels: dataPagos.map(i => i.producto),
    datasets: [{
      label: 'Total con IVA ($)',
      data: dataPagos.map(i => i.total_con_iva),
      backgroundColor: 'rgba(59, 130, 246, 0.6)',
      borderColor: '#3b82f6',
      borderWidth: 1,
    }]
  };

  // Lógica para gráfico de Proveedores (Frecuencia)
  const proveedoresConteo = dataPagos.reduce((acc, curr) => {
    acc[curr.proveedor] = (acc[curr.proveedor] || 0) + 1;
    return acc;
  }, {});

  const chartProveedores = {
    labels: Object.keys(proveedoresConteo),
    datasets: [{
      data: Object.values(proveedoresConteo),
      backgroundColor: ['#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'],
    }]
  };

  return (
    <div style={gridContainer}>
      <div style={cardStyle}>
        <h4 style={titleStyle}>📊 Insumos: Costo por Producto</h4>
        <Bar data={chartInsumos} options={{ responsive: true, scales: { y: { ticks: { color: 'white' } } } }} />
      </div>

      <div style={cardStyle}>
        <h4 style={titleStyle}>🏢 Distribución por Proveedor</h4>
        <div style={{ width: '80%', margin: '0 auto' }}>
          <Pie data={chartProveedores} />
        </div>
      </div>

      <div style={cardStyle}>
        <h4 style={titleStyle}>👥 Usuarios Registrados</h4>
        <h2 style={{ fontSize: '48px', color: '#60a5fa', textAlign: 'center' }}>{dataUsers.length}</h2>
        <p style={{ textAlign: 'center', color: '#94a3b8' }}>Personal activo en sistema</p>
      </div>
    </div>
  );
};

const gridContainer = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' };
const cardStyle = { background: '#1e293b', padding: '20px', borderRadius: '15px', border: '1px solid #334155' };
const titleStyle = { color: '#94a3b8', fontSize: '14px', marginBottom: '20px', textAlign: 'center' };

export default VistaGraficos;