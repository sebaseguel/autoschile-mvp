# Esquema de Datos - AutosChile

## Entidades Principales

### Usuario
```
- id: String (UUID)
- email: String (único)
- password: String (hash)
- nombre: String
- telefono: String
- region: String (región de Chile)
- createdAt: DateTime
- updatedAt: DateTime
- vehiculos: Vehiculo[] (relación)
```

### Vehiculo
```
- id: String (UUID)
- marca: String
- modelo: String
- año: Int
- precio: Int (CLP)
- kilometraje: Int
- combustible: Enum (BENCINA, DIESEL, ELECTRICO, HIBRIDO)
- transmision: Enum (MANUAL, AUTOMATICO)
- condicion: Enum (NUEVO, USADO)
- color: String
- descripcion: String
- imagenes: String[] (URLs)
- region: String
- comuna: String
- publicado: Boolean
- destacado: Boolean
- createdAt: DateTime
- updatedAt: DateTime
- usuarioId: String (FK)
- usuario: Usuario (relación)
```

### Regiones de Chile
- Arica y Parinacota
- Tarapacá
- Antofagasta
- Atacama
- Coquimbo
- Valparaíso
- Metropolitana
- O'Higgins
- Maule
- Ñuble
- Biobío
- La Araucanía
- Los Ríos
- Los Lagos
- Aysén
- Magallanes

## Relaciones
- Usuario 1:N Vehiculo (un usuario puede tener múltiples vehículos)

