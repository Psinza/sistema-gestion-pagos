// backend/seed.js
const pool = require('./db'); // Asegúrate de tener el db.js centralizado
const data = [ /* PEGA AQUÍ TODO EL ARRAY JSON QUE ME PASASTE */ ];

async function importar() {
    for (const item of data) {
        try {
            await fetch('http://localhost:3001/api/pagos', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({
                    descripcion: item.Descripcion,
                    proveedor: item.Proveedor,
                    insumo: item.Insumo,
                    cantidad: item.Cantidad,
                    costo: item.Costo,
                    iva: item.IVA,
                    total_con_iva: item.TotalConIVA,
                    partes: item.Partes,
                    total_a_pagar: item.TotalAPagar,
                    ajuste_diferencial: item.AjusteDiferencial
                })
            });
            console.log(`✅ Cargado: ${item.Insumo}`);
        } catch (e) { console.error(`❌ Error en: ${item.Insumo}`); }
    }
}
importar();