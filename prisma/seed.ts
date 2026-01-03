import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Iniciando seed...')

  // Crear usuario de demostración
  const hashedPassword = await bcrypt.hash('demo123', 12)
  
  const usuario = await prisma.usuario.upsert({
    where: { email: 'demo@autoschile.cl' },
    update: {},
    create: {
      email: 'demo@autoschile.cl',
      password: hashedPassword,
      nombre: 'Usuario Demo',
      telefono: '912345678',
      region: 'Metropolitana',
    },
  })

  console.log('✅ Usuario creado:', usuario.email)

  // Vehículos de ejemplo
  const vehiculosData = [
    {
      marca: 'Toyota',
      modelo: 'Corolla',
      año: 2022,
      precio: 14500000,
      kilometraje: 25000,
      combustible: 'BENCINA',
      transmision: 'AUTOMATICO',
      condicion: 'USADO',
      color: 'Blanco',
      descripcion: 'Toyota Corolla 2022 en excelente estado. Único dueño, mantenciones al día en servicio técnico oficial. Full equipo: pantalla táctil, cámara de retroceso, sensores de estacionamiento.',
      imagenes: JSON.stringify([
        'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1619976215249-0beb0d8c0899?w=800&h=600&fit=crop',
      ]),
      region: 'Metropolitana',
      comuna: 'Las Condes',
    },
    {
      marca: 'Chevrolet',
      modelo: 'Spark GT',
      año: 2020,
      precio: 6900000,
      kilometraje: 45000,
      combustible: 'BENCINA',
      transmision: 'MANUAL',
      condicion: 'USADO',
      color: 'Rojo',
      descripcion: 'Chevrolet Spark GT 2020. Excelente rendimiento de combustible, ideal para ciudad. Aire acondicionado, alzavidrios eléctricos, cierre centralizado.',
      imagenes: JSON.stringify([
        'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop',
      ]),
      region: 'Valparaíso',
      comuna: 'Viña del Mar',
    },
    {
      marca: 'Hyundai',
      modelo: 'Tucson',
      año: 2023,
      precio: 22900000,
      kilometraje: 8000,
      combustible: 'BENCINA',
      transmision: 'AUTOMATICO',
      condicion: 'USADO',
      color: 'Gris',
      descripcion: 'Hyundai Tucson 2023, prácticamente nuevo. Versión full equipo con techo panorámico, asientos de cuero, sistema de navegación, sensores de estacionamiento 360°.',
      imagenes: JSON.stringify([
        'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=800&h=600&fit=crop',
      ]),
      region: 'Metropolitana',
      comuna: 'Providencia',
    },
    {
      marca: 'Kia',
      modelo: 'Morning',
      año: 2021,
      precio: 7500000,
      kilometraje: 32000,
      combustible: 'BENCINA',
      transmision: 'MANUAL',
      condicion: 'USADO',
      color: 'Azul',
      descripcion: 'Kia Morning 2021 en perfecto estado. Bajo consumo de combustible, ideal para la ciudad. Aire acondicionado, radio bluetooth, dirección asistida.',
      imagenes: JSON.stringify([
        'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop',
      ]),
      region: 'Biobío',
      comuna: 'Concepción',
    },
    {
      marca: 'Suzuki',
      modelo: 'Swift',
      año: 2022,
      precio: 11900000,
      kilometraje: 18000,
      combustible: 'BENCINA',
      transmision: 'AUTOMATICO',
      condicion: 'USADO',
      color: 'Negro',
      descripcion: 'Suzuki Swift 2022, versión GLX automático. Excelente estado, único dueño. Cámara de retroceso, pantalla táctil, climatizador automático.',
      imagenes: JSON.stringify([
        'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&h=600&fit=crop',
      ]),
      region: 'Metropolitana',
      comuna: 'Ñuñoa',
    },
    {
      marca: 'Nissan',
      modelo: 'Kicks',
      año: 2023,
      precio: 18500000,
      kilometraje: 5000,
      combustible: 'BENCINA',
      transmision: 'AUTOMATICO',
      condicion: 'NUEVO',
      color: 'Blanco',
      descripcion: 'Nissan Kicks 2023 NUEVO, 0km disponible. SUV compacto con excelente equipamiento: pantalla 8", Apple CarPlay, Android Auto, 6 airbags, control de estabilidad.',
      imagenes: JSON.stringify([
        'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=600&fit=crop',
      ]),
      region: 'Coquimbo',
      comuna: 'La Serena',
    },
    {
      marca: 'Mazda',
      modelo: 'CX-5',
      año: 2021,
      precio: 19800000,
      kilometraje: 42000,
      combustible: 'DIESEL',
      transmision: 'AUTOMATICO',
      condicion: 'USADO',
      color: 'Rojo',
      descripcion: 'Mazda CX-5 2021 diésel, excelente rendimiento. Interior de cuero, sistema Bose, techo solar, navegación GPS. Mantenciones en servicio oficial.',
      imagenes: JSON.stringify([
        'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&h=600&fit=crop',
      ]),
      region: 'La Araucanía',
      comuna: 'Temuco',
    },
    {
      marca: 'BYD',
      modelo: 'Dolphin',
      año: 2024,
      precio: 21900000,
      kilometraje: 0,
      combustible: 'ELECTRICO',
      transmision: 'AUTOMATICO',
      condicion: 'NUEVO',
      color: 'Azul',
      descripcion: 'BYD Dolphin 2024 100% eléctrico. Autonomía de 400km, carga rápida, pantalla giratoria de 12.8", sistema de conducción asistida, 0 emisiones.',
      imagenes: JSON.stringify([
        'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&h=600&fit=crop',
      ]),
      region: 'Metropolitana',
      comuna: 'Santiago',
    },
  ]

  for (const vehiculoData of vehiculosData) {
    await prisma.vehiculo.create({
      data: {
        ...vehiculoData,
        usuarioId: usuario.id,
      },
    })
  }

  console.log(`✅ ${vehiculosData.length} vehículos creados`)
  console.log('')
  console.log('🎉 Seed completado!')
  console.log('')
  console.log('📧 Usuario de prueba:')
  console.log('   Email: demo@autoschile.cl')
  console.log('   Contraseña: demo123')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
