# Decisiones de Arquitectura - AutosChile

## D001 - Framework Frontend/Backend
- **Decisión**: Next.js 14 con App Router
- **Razón**: Full-stack en un solo proyecto, SSR para SEO, API routes integradas
- **Alternativas descartadas**: React + Express (más complejo de mantener)

## D002 - Base de Datos
- **Decisión**: SQLite + Prisma ORM
- **Razón**: MVP simple, sin necesidad de servidor de BD externo, fácil migración futura
- **Alternativas descartadas**: PostgreSQL (overkill para MVP)

## D003 - Autenticación
- **Decisión**: NextAuth.js con credentials provider
- **Razón**: Integración nativa con Next.js, fácil de configurar
- **Alternativas descartadas**: Auth0 (costos), Firebase Auth (dependencia externa)

## D004 - Estilos
- **Decisión**: Tailwind CSS
- **Razón**: Desarrollo rápido, diseño consistente, sin CSS custom complejo
- **Alternativas descartadas**: CSS Modules (más lento), styled-components (bundle size)

## D005 - Moneda y Formato
- **Decisión**: Precios en CLP (pesos chilenos), formato chileno
- **Razón**: Aplicación dirigida a mercado chileno
- **Formato**: $XX.XXX.XXX (puntos como separador de miles)

## D006 - Almacenamiento de Imágenes
- **Decisión**: URLs externas (fase MVP), migrar a S3/Cloudinary después
- **Razón**: Simplificar MVP, evitar complejidad de file upload

