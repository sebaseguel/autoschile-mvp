import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    
    const marca = searchParams.get("marca")
    const condicion = searchParams.get("condicion")
    const region = searchParams.get("region")
    const precioMin = searchParams.get("precioMin")
    const precioMax = searchParams.get("precioMax")
    const añoMin = searchParams.get("añoMin")
    const añoMax = searchParams.get("añoMax")
    const combustible = searchParams.get("combustible")
    const transmision = searchParams.get("transmision")
    const busqueda = searchParams.get("busqueda")

    const where: Record<string, unknown> = {
      publicado: true,
    }

    if (marca) where.marca = marca
    if (condicion) where.condicion = condicion
    if (region) where.region = region
    if (combustible) where.combustible = combustible
    if (transmision) where.transmision = transmision

    if (precioMin || precioMax) {
      where.precio = {}
      if (precioMin) (where.precio as Record<string, number>).gte = parseInt(precioMin)
      if (precioMax) (where.precio as Record<string, number>).lte = parseInt(precioMax)
    }

    if (añoMin || añoMax) {
      where.año = {}
      if (añoMin) (where.año as Record<string, number>).gte = parseInt(añoMin)
      if (añoMax) (where.año as Record<string, number>).lte = parseInt(añoMax)
    }

    if (busqueda) {
      where.OR = [
        { marca: { contains: busqueda } },
        { modelo: { contains: busqueda } },
        { descripcion: { contains: busqueda } },
      ]
    }

    const vehiculos = await prisma.vehiculo.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: {
        usuario: {
          select: {
            nombre: true,
            telefono: true,
            region: true,
          }
        }
      }
    })

    return NextResponse.json(vehiculos)
  } catch (error) {
    console.error("Error obteniendo vehículos:", error)
    return NextResponse.json(
      { error: "Error al obtener vehículos" },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "No autorizado" },
        { status: 401 }
      )
    }

    const body = await request.json()
    const {
      marca,
      modelo,
      año,
      precio,
      kilometraje,
      combustible,
      transmision,
      condicion,
      color,
      descripcion,
      imagenes,
      region,
      comuna,
    } = body

    if (!marca || !modelo || !año || !precio || !condicion) {
      return NextResponse.json(
        { error: "Campos requeridos faltantes" },
        { status: 400 }
      )
    }

    const vehiculo = await prisma.vehiculo.create({
      data: {
        marca,
        modelo,
        año: parseInt(año),
        precio: parseInt(precio),
        kilometraje: parseInt(kilometraje) || 0,
        combustible: combustible || "BENCINA",
        transmision: transmision || "MANUAL",
        condicion,
        color: color || "",
        descripcion: descripcion || "",
        imagenes: JSON.stringify(imagenes || []),
        region: region || "",
        comuna: comuna || "",
        usuarioId: session.user.id,
      }
    })

    return NextResponse.json(vehiculo)
  } catch (error) {
    console.error("Error creando vehículo:", error)
    return NextResponse.json(
      { error: "Error al crear vehículo" },
      { status: 500 }
    )
  }
}

