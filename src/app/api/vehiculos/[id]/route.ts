import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { NextResponse } from "next/server"

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    
    const vehiculo = await prisma.vehiculo.findUnique({
      where: { id },
      include: {
        usuario: {
          select: {
            id: true,
            nombre: true,
            telefono: true,
            region: true,
          }
        }
      }
    })

    if (!vehiculo) {
      return NextResponse.json(
        { error: "Vehículo no encontrado" },
        { status: 404 }
      )
    }

    return NextResponse.json(vehiculo)
  } catch (error) {
    console.error("Error obteniendo vehículo:", error)
    return NextResponse.json(
      { error: "Error al obtener vehículo" },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)
    const { id } = await params

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "No autorizado" },
        { status: 401 }
      )
    }

    const vehiculo = await prisma.vehiculo.findUnique({
      where: { id }
    })

    if (!vehiculo) {
      return NextResponse.json(
        { error: "Vehículo no encontrado" },
        { status: 404 }
      )
    }

    if (vehiculo.usuarioId !== session.user.id) {
      return NextResponse.json(
        { error: "No tienes permiso para editar este vehículo" },
        { status: 403 }
      )
    }

    const body = await request.json()

    const updated = await prisma.vehiculo.update({
      where: { id },
      data: {
        ...body,
        año: body.año ? parseInt(body.año) : undefined,
        precio: body.precio ? parseInt(body.precio) : undefined,
        kilometraje: body.kilometraje ? parseInt(body.kilometraje) : undefined,
        imagenes: body.imagenes ? JSON.stringify(body.imagenes) : undefined,
      }
    })

    return NextResponse.json(updated)
  } catch (error) {
    console.error("Error actualizando vehículo:", error)
    return NextResponse.json(
      { error: "Error al actualizar vehículo" },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)
    const { id } = await params

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "No autorizado" },
        { status: 401 }
      )
    }

    const vehiculo = await prisma.vehiculo.findUnique({
      where: { id }
    })

    if (!vehiculo) {
      return NextResponse.json(
        { error: "Vehículo no encontrado" },
        { status: 404 }
      )
    }

    if (vehiculo.usuarioId !== session.user.id) {
      return NextResponse.json(
        { error: "No tienes permiso para eliminar este vehículo" },
        { status: 403 }
      )
    }

    await prisma.vehiculo.delete({
      where: { id }
    })

    return NextResponse.json({ message: "Vehículo eliminado" })
  } catch (error) {
    console.error("Error eliminando vehículo:", error)
    return NextResponse.json(
      { error: "Error al eliminar vehículo" },
      { status: 500 }
    )
  }
}

