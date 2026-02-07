#!/bin/bash

# --- CONFIGURACIÓN ---
BACKUP_DIR="./backups"
DB_NAME="sistema_pagos"
DB_USER="postgres"
FECHA=$(date +"%Y-%m-%d_%H-%M-%S")
ARCHIVO="$BACKUP_DIR/backup_$DB_NAME_$FECHA.sql"

# Crear carpeta de backups si no existe
mkdir -p $BACKUP_DIR

echo "Encetando respaldo de la base de datos: $DB_NAME..."

# Ejecutar el volcado de datos (pg_dump)
# Nota: Configura el archivo .pgpass para que no pida contraseña manualmente
pg_dump -U $DB_USER $DB_NAME > $ARCHIVO

# Mantener solo los últimos 7 días de respaldos para no llenar el disco
find $BACKUP_DIR -type f -mtime +7 -name "*.sql" -exec rm {} \;

echo "✅ Respaldo completado con éxito en: $ARCHIVO"