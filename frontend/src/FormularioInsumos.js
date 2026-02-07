import React, { useState, useEffect } from 'react';

const FormularioInsumos = () => {
  const [form, setForm] = useState({
    producto: '', descripcion: '', unidad: 'Metros', precio: 0, cantidad: 0, iva: 0, total_con_iva: 0,
    proveedor: '', proveedor_direccion: '', localidad: '', estado: '', municipio: '', parroquia: '', telefonos: ''
  });

  // CÁLCULO AUTOMÁTICO DE IVA
  useEffect(() => {
    const subtotal = Number(form.precio) * Number(form.cantidad);
    const impuesto = subtotal * (Number(form.iva) / 100);
    const total = subtotal + impuesto;
    setForm(prev => ({ ...prev, total_con_iva: total.toFixed(2) }));
  }, [form.precio, form.cantidad, form.iva]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const guardar = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:3001/api/pagos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      if (res.ok) {
        alert("✅ Registro guardado en PostgreSQL");
      } else {
        const error = await res.json();
        alert("❌ Error: " + error.error);
      }
    } catch (err) {
      alert("❌ Error de conexión con el Backend");
    }
  };

  return (
    <form onSubmit={guardar} style={gridForm}>
      <div style={sectionBox}>
        <h4 style={labelBlue}>📦 DATOS DEL PRODUCTO</h4>
        <input style={inputStyle} name="producto" placeholder="Nombre del Producto" onChange={handleChange} required />
        
        {/* LISTA DESPLEGABLE DE UNIDADES */}
        <select style={inputStyle} name="unidad" onChange={handleChange}>
          {['Metros', 'Rollos', 'Kilos', 'Yarda', 'Centimetros', 'Milimetros', 'Pulgadas', 'Gramaje', 'Onzas', 'Tex', 'Denier'].map(u => (
            <option key={u} value={u}>{u}</option>
          ))}
        </select>

        <div style={{ display: 'flex', gap: '10px' }}>
          <input style={inputStyle} type="number" name="precio" placeholder="Precio Unit. $" onChange={handleChange} />
          <input style={inputStyle} type="number" name="cantidad" placeholder="Cantidad" onChange={handleChange} />
        </div>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <div style={{flex:1}}>
            <small style={{color:'#94a3b8'}}>% IVA</small>
            <input style={inputStyle} type="number" name="iva" placeholder="16" onChange={handleChange} />
          </div>
          <div style={{flex:1}}>
            <small style={{color:'#10b981'}}>Total c/IVA ($)</small>
            <input style={totalHighlight} name="total_con_iva" value={form.total_con_iva} readOnly />
          </div>
        </div>
      </div>

      <div style={sectionBox}>
        <h4 style={labelBlue}>🏢 DATOS DEL PROVEEDOR</h4>
        <input style={inputStyle} name="proveedor" placeholder="Proveedor / Empresa" onChange={handleChange} />
        <input style={inputStyle} name="telefonos" placeholder="Teléfonos" onChange={handleChange} />
        <input style={inputStyle} name="proveedor_direccion" placeholder="Dirección Fiscal" onChange={handleChange} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <input style={inputStyle} name="estado" placeholder="Estado" onChange={handleChange} />
          <input style={inputStyle} name="localidad" placeholder="Ciudad/Localidad" onChange={handleChange} />
        </div>
      </div>

      <button type="submit" style={btnSubmit}>💾 GUARDAR REGISTRO COMPLETO</button>
    </form>
  );
};

// ESTILOS
const gridForm = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' };
const sectionBox = { background: '#1e293b', padding: '20px', borderRadius: '12px', border: '1px solid #334155' };
const labelBlue = { color: '#60a5fa', marginTop: 0, marginBottom: '15px', fontSize: '13px' };
const inputStyle = { width: '100%', padding: '12px', marginBottom: '12px', borderRadius: '8px', border: '1px solid #334155', background: '#0f172a', color: 'white', boxSizing: 'border-box' };
const totalHighlight = { ...inputStyle, border: '1px solid #10b981', color: '#10b981', fontWeight: 'bold', fontSize: '18px' };
const btnSubmit = { gridColumn: '1 / span 2', padding: '16px', background: '#10b981', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold' };

export default FormularioInsumos;