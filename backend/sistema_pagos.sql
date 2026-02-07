-- 1. Tabla de Proveedores
CREATE TABLE proveedores (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) UNIQUE NOT NULL
);

-- 2. Tabla de Productos (Descripción general)
CREATE TABLE productos (
    id SERIAL PRIMARY KEY,
    descripcion VARCHAR(255) UNIQUE NOT NULL
);

-- 3. Tabla de Programación de Pagos (Detalle de Insumos)
CREATE TABLE programacion_pagos (
    id SERIAL PRIMARY KEY,
    item INT,
    item_punto INT,
    producto_id INT REFERENCES productos(id),
    insumo VARCHAR(150),
    cantidad DECIMAL(15,4),
    unidad VARCHAR(50),
    costo_unitario DECIMAL(15,4),
    total_neto DECIMAL(15,2),
    iva DECIMAL(15,4),
    total_con_iva DECIMAL(15,4),
    partes INT,
    total_a_pagar DECIMAL(15,2),
    ajuste_diferencial DECIMAL(15,2),
    proveedor_id INT REFERENCES proveedores(id),
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- Insertar Proveedores únicos
INSERT INTO proveedores (nombre) VALUES 
('LUZARDO'), ('SAR Y SAR'), ('SUDAMERICANA'), ('CASTELLANOS'), 
('OCAMPO'), ('INSIGNIAS CARACAS'), ('ASK'), ('EL GUERRERO');

-- Insertar Productos únicos
INSERT INTO productos (descripcion) VALUES 
('ALMILLAS BLANCAS'), ('ALMILLAS VERDES'), ('MEDIAS FINAS NEGRAS'), 
('BOTA DE CAMPAÑA'), ('ZAPATOS DEPORTIVOS');

-- Ejemplo de inserción de un registro vinculado (Item 1)
INSERT INTO programacion_pagos 
(item, item_punto, producto_id, insumo, cantidad, unidad, costo_unitario, total_neto, iva, total_con_iva, partes, total_a_pagar, ajuste_diferencial, proveedor_id)
VALUES 
(1, 1, 
 (SELECT id FROM productos WHERE descripcion = 'ALMILLAS BLANCAS'), 
 'ALMILLAS', 1, 'UNIDAD', 1.98, 1.98, 0.3168, 2.2968, 24134, 55430.97, 8357.13, 
 (SELECT id FROM proveedores WHERE nombre = 'LUZARDO')
);
CREATE VIEW vista_dashboard_pagos AS
SELECT 
    pp.item,
    prod.descripcion as producto,
    pp.insumo,
    pp.cantidad,
    pp.total_a_pagar,
    prov.nombre as proveedor
FROM programacion_pagos pp
JOIN productos prod ON pp.producto_id = prod.id
JOIN proveedores prov ON pp.proveedor_id = prov.id;

CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insertar un usuario de prueba (La contraseña es 'admin123', pero cifrada)
INSERT INTO usuarios (nombre, email, password_hash) 
VALUES ('Administrador', 'admin@sistema.com', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31S2');
