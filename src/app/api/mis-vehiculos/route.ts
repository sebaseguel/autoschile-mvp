import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "No autorizado" },
        { status: 401 }
      )
    }

    const vehiculos = await prisma.vehiculo.findMany({
      where: { usuarioId: session.user.id },
      orderBy: { createdAt: "desc" }
    })

    return NextResponse.json(vehiculos)
  } catch (error) {
    console.error("Error obteniendo mis vehículos:", error)
    return NextResponse.json(
      { error: "Error al obtener vehículos" },
      { status: 500 }
    )
  }
}

