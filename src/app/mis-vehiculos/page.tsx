"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import Link from "next/link"
import { formatPrecioCLP, formatKilometraje } from "@/lib/constants"

interface Vehiculo {
  id: string
  marca: string
  modelo: string
  año: number
  precio: number
  kilometraje: number
  condicion: string
  imagenes: string
  publicado: boolean
  createdAt: string
}

export default function MisVehiculosPage() {
  const { data: session, status } = useSession()
  const [vehiculos, setVehiculos] = useState<Vehiculo[]>([])
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState<string | null>(null)

  useEffect(() => {
    if (session) {
      fetchVehiculos()
    }
  }, [session])

  const fetchVehiculos = async () => {
    try {
      const response = await fetch("/api/mis-vehiculos")
      if (response.ok) {
        const data = await response.json()
        setVehiculos(data)
      }
    } catch (error) {
      console.error("Error fetching vehiculos:", error)
    }
    setLoading(false)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("¿Estás seguro de que quieres eliminar este vehículo?")) {
      return
    }

    setDeleting(id)
    try {
      const response = await fetch(`/api/vehiculos/${id}`, {
        method: "DELETE",
      })
      if (response.ok) {
        setVehiculos(vehiculos.filter((v) => v.id !== id))
      }
    } catch (error) {
      console.error("Error deleting vehiculo:", error)
    }
    setDeleting(null)
  }

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-500"></div>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center px-4">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-8 max-w-md w-full text-center">
          <svg className="w-16 h-16 mx-auto text-amber-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <h1 className="text-2xl font-bold text-white mb-4">Inicia sesión</h1>
          <p className="text-slate-400 mb-6">Necesitas una cuenta para ver tus vehículos</p>
          <Link
            href="/auth/login"
            className="inline-block py-3 px-6 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl text-slate-900 font-bold hover:from-amber-400 hover:to-orange-400 transition-all"
          >
            Iniciar Sesión
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-900 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Mis Vehículos</h1>
            <p className="text-slate-400">
              {vehiculos.length} {vehiculos.length === 1 ? "vehículo publicado" : "vehículos publicados"}
            </p>
          </div>
          <Link
            href="/publicar"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl text-slate-900 font-bold hover:from-amber-400 hover:to-orange-400 transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Publicar Nuevo
          </Link>
        </div>

        {vehiculos.length === 0 ? (
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-12 text-center">
            <svg className="w-20 h-20 mx-auto text-slate-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            <h3 className="text-xl font-bold text-white mb-2">No tienes vehículos publicados</h3>
            <p className="text-slate-400 mb-6">Comienza publicando tu primer vehículo</p>
            <Link
              href="/publicar"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl text-slate-900 font-bold hover:from-amber-400 hover:to-orange-400 transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Publicar Vehículo
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {vehiculos.map((vehiculo) => {
              const imagenes = JSON.parse(vehiculo.imagenes || "[]")
              const imagenPrincipal = imagenes[0] || "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=300&fit=crop"

              return (
                <div
                  key={vehiculo.id}
                  className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 overflow-hidden hover:border-slate-600/50 transition-all"
                >
                  <div className="flex flex-col sm:flex-row">
                    {/* Image */}
                    <div className="sm:w-48 h-48 sm:h-auto bg-slate-700 flex-shrink-0">
                      <img
                        src={imagenPrincipal}
                        alt={`${vehiculo.marca} ${vehiculo.modelo}`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=300&fit=crop"
                        }}
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-4 sm:p-6">
                      <div className="flex flex-col sm:flex-row justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="text-lg font-bold text-white">
                              {vehiculo.marca} {vehiculo.modelo}
                            </h3>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                              vehiculo.condicion === "NUEVO" 
                                ? "bg-emerald-500/20 text-emerald-400" 
                                : "bg-amber-500/20 text-amber-400"
                            }`}>
                              {vehiculo.condicion}
                            </span>
                          </div>
                          <p className="text-slate-400 text-sm mb-2">
                            {vehiculo.año} • {formatKilometraje(vehiculo.kilometraje)}
                          </p>
                          <p className="text-2xl font-bold text-amber-400">
                            {formatPrecioCLP(vehiculo.precio)}
                          </p>
                          <p className="text-slate-500 text-sm mt-2">
                            Publicado el {new Date(vehiculo.createdAt).toLocaleDateString('es-CL')}
                          </p>
                        </div>

                        {/* Actions */}
                        <div className="flex sm:flex-col gap-2">
                          <Link
                            href={`/vehiculos/${vehiculo.id}`}
                            className="flex-1 sm:flex-none px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white text-sm font-medium text-center transition-colors"
                          >
                            Ver
                          </Link>
                          <button
                            onClick={() => handleDelete(vehiculo.id)}
                            disabled={deleting === vehiculo.id}
                            className="flex-1 sm:flex-none px-4 py-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg text-red-400 text-sm font-medium transition-colors disabled:opacity-50"
                          >
                            {deleting === vehiculo.id ? "..." : "Eliminar"}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

