# 🚗 AutosChile - Marketplace de Vehículos

Una aplicación web moderna para comprar y vender autos nuevos y usados en Chile.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?style=flat-square&logo=tailwind-css)
![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?style=flat-square&logo=prisma)

## ✨ Características

- 🏠 **Página principal** con buscador y filtros rápidos
- 🔍 **Búsqueda avanzada** por marca, modelo, precio, año, región, etc.
- 📝 **Publicación de vehículos** con fotos y detalles completos
- 👤 **Autenticación** con registro e inicio de sesión
- 📱 **Diseño responsive** para móvil y escritorio
- 💚 **Contacto por WhatsApp** directo con vendedores
- 🇨🇱 **Localizado para Chile** (regiones, comunas, formato CLP)

## 🚀 Inicio Rápido

### Requisitos

- Node.js 18+ 
- npm o yarn

### Instalación

```bash
# Clonar el repositorio
git clone <repo-url>
cd app_test_fco

# Instalar dependencias
npm install

# Configurar base de datos
npx prisma migrate dev

# Iniciar servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### Usuario de Prueba

```
Email: demo@autoschile.cl
Contraseña: demo123
```

## 📁 Estructura del Proyecto

```
├── prisma/
│   ├── schema.prisma    # Esquema de base de datos
│   ├── seed.ts          # Datos de ejemplo
│   └── dev.db           # Base de datos SQLite
├── src/
│   ├── app/
│   │   ├── api/         # API Routes
│   │   ├── auth/        # Páginas de autenticación
│   │   ├── vehiculos/   # Páginas de vehículos
│   │   ├── publicar/    # Página para publicar
│   │   └── mis-vehiculos/ # Dashboard del usuario
│   ├── components/      # Componentes React
│   ├── lib/             # Utilidades y configuración
│   └── types/           # Tipos TypeScript
└── context/             # Documentación del proyecto
```

## 🛠️ Stack Tecnológico

| Tecnología | Uso |
|------------|-----|
| **Next.js 14** | Framework full-stack con App Router |
| **TypeScript** | Tipado estático |
| **Tailwind CSS 4** | Estilos y diseño |
| **Prisma 6** | ORM y migraciones |
| **SQLite** | Base de datos local |
| **NextAuth.js** | Autenticación |
| **bcryptjs** | Encriptación de contraseñas |

## 📜 Scripts Disponibles

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Build de producción
npm run start    # Iniciar producción
npm run lint     # Verificar código
npm run db:seed  # Poblar base de datos
npm run db:reset # Resetear y poblar BD
```

## 🔧 Variables de Entorno

Crea un archivo `.env` con:

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="tu-secreto-super-seguro"
NEXTAUTH_URL="http://localhost:3000"
```

## 📱 Capturas de Pantalla

### Página Principal
- Hero con buscador
- Filtros rápidos por marca
- Búsqueda por región

### Listado de Vehículos
- Grid responsive de tarjetas
- Filtros laterales
- Vista de precio y características

### Detalle de Vehículo
- Galería de imágenes
- Especificaciones completas
- Contacto por WhatsApp

### Publicar Vehículo
- Formulario completo
- Selector de marca y modelo
- URLs de imágenes

## 🚧 Próximas Mejoras (Post-MVP)

- [ ] Upload de imágenes (Cloudinary/S3)
- [ ] Sistema de favoritos
- [ ] Chat integrado entre usuarios
- [ ] Notificaciones por email
- [ ] Panel de administración
- [ ] Búsqueda por mapa
- [ ] Historial de visitas
- [ ] Comparador de vehículos

## 📄 Licencia

MIT © 2026 AutosChile

---

Hecho con ❤️ en Chile 🇨🇱
