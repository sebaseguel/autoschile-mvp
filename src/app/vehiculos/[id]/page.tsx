"use client"

import { useState, useEffect, use } from "react"
import Link from "next/link"
import { formatPrecioCLP, formatKilometraje } from "@/lib/constants"

interface Usuario {
  id: string
  nombre: string
  telefono: string | null
  region: string | null
}

interface Vehiculo {
  id: string
  marca: string
  modelo: string
  año: number
  precio: number
  kilometraje: number
  combustible: string
  transmision: string
  condicion: string
  color: string
  descripcion: string
  imagenes: string
  region: string
  comuna: string
  createdAt: string
  usuario: Usuario
}

export default function VehiculoDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const [vehiculo, setVehiculo] = useState<Vehiculo | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [showPhone, setShowPhone] = useState(false)

  useEffect(() => {
    fetchVehiculo()
  }, [resolvedParams.id])

  const fetchVehiculo = async () => {
    try {
      const response = await fetch(`/api/vehiculos/${resolvedParams.id}`)
      if (response.ok) {
        const data = await response.json()
        setVehiculo(data)
      }
    } catch (error) {
      console.error("Error fetching vehiculo:", error)
    }
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-500"></div>
      </div>
    )
  }

  if (!vehiculo) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold text-white mb-4">Vehículo no encontrado</h1>
        <Link href="/vehiculos" className="text-amber-400 hover:text-amber-300">
          Volver al listado
        </Link>
      </div>
    )
  }

  const imagenes = JSON.parse(vehiculo.imagenes || "[]")
  if (imagenes.length === 0) {
    imagenes.push("https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&h=600&fit=crop")
  }

  const whatsappMessage = encodeURIComponent(
    `Hola! Me interesa el ${vehiculo.marca} ${vehiculo.modelo} ${vehiculo.año} que vi en AutosChile.`
  )
  const whatsappUrl = vehiculo.usuario.telefono 
    ? `https://wa.me/56${vehiculo.usuario.telefono.replace(/\D/g, '')}?text=${whatsappMessage}`
    : null

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm mb-6">
          <Link href="/" className="text-slate-400 hover:text-white transition-colors">Inicio</Link>
          <span className="text-slate-600">/</span>
          <Link href="/vehiculos" className="text-slate-400 hover:text-white transition-colors">Vehículos</Link>
          <span className="text-slate-600">/</span>
          <span className="text-amber-400">{vehiculo.marca} {vehiculo.modelo}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Images */}
          <div className="lg:col-span-2 space-y-4">
            {/* Main Image */}
            <div className="relative aspect-video bg-slate-800 rounded-2xl overflow-hidden">
              <img
                src={imagenes[selectedImage]}
                alt={`${vehiculo.marca} ${vehiculo.modelo}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&h=600&fit=crop"
                }}
              />
              
              {/* Condition Badge */}
              <div className="absolute top-4 left-4">
                <span className={`px-4 py-2 rounded-full text-sm font-bold uppercase ${
                  vehiculo.condicion === "NUEVO" 
                    ? "bg-emerald-500 text-white" 
                    : "bg-amber-500 text-slate-900"
                }`}>
                  {vehiculo.condicion}
                </span>
              </div>
            </div>

            {/* Thumbnails */}
            {imagenes.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-2">
                {imagenes.map((img: string, i: number) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`flex-shrink-0 w-24 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === i ? "border-amber-500" : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Imagen ${i + 1}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=200&h=150&fit=crop"
                      }}
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Description */}
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6">
              <h2 className="text-xl font-bold text-white mb-4">Descripción</h2>
              <p className="text-slate-300 whitespace-pre-wrap">
                {vehiculo.descripcion || "Sin descripción disponible."}
              </p>
            </div>

            {/* Specifications */}
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6">
              <h2 className="text-xl font-bold text-white mb-4">Especificaciones</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { label: "Marca", value: vehiculo.marca },
                  { label: "Modelo", value: vehiculo.modelo },
                  { label: "Año", value: vehiculo.año },
                  { label: "Kilometraje", value: formatKilometraje(vehiculo.kilometraje) },
                  { label: "Combustible", value: vehiculo.combustible === "BENCINA" ? "Bencina" : vehiculo.combustible === "DIESEL" ? "Diésel" : vehiculo.combustible },
                  { label: "Transmisión", value: vehiculo.transmision === "MANUAL" ? "Manual" : "Automático" },
                  { label: "Color", value: vehiculo.color || "No especificado" },
                  { label: "Condición", value: vehiculo.condicion === "NUEVO" ? "Nuevo" : "Usado" },
                  { label: "Ubicación", value: `${vehiculo.comuna}, ${vehiculo.region}` },
                ].map((spec, i) => (
                  <div key={i} className="bg-slate-700/30 rounded-xl p-4">
                    <p className="text-slate-400 text-sm">{spec.label}</p>
                    <p className="text-white font-medium">{spec.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Price & Contact */}
          <div className="space-y-4">
            {/* Price Card */}
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6 sticky top-24">
              <div className="mb-6">
                <h1 className="text-2xl font-bold text-white mb-2">
                  {vehiculo.marca} {vehiculo.modelo}
                </h1>
                <p className="text-slate-400">{vehiculo.año} • {formatKilometraje(vehiculo.kilometraje)}</p>
              </div>

              <div className="mb-6">
                <p className="text-4xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                  {formatPrecioCLP(vehiculo.precio)}
                </p>
              </div>

              {/* Contact Buttons */}
              <div className="space-y-3">
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-4 bg-emerald-600 hover:bg-emerald-500 rounded-xl text-white font-bold transition-colors"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    Contactar por WhatsApp
                  </a>
                )}

                <button
                  onClick={() => setShowPhone(!showPhone)}
                  className="w-full flex items-center justify-center gap-2 py-4 bg-slate-700 hover:bg-slate-600 rounded-xl text-white font-bold transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  {showPhone && vehiculo.usuario.telefono 
                    ? vehiculo.usuario.telefono 
                    : "Ver Teléfono"
                  }
                </button>
              </div>

              {/* Seller Info */}
              <div className="mt-6 pt-6 border-t border-slate-700">
                <h3 className="text-sm font-medium text-slate-400 mb-3">Vendedor</h3>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center text-slate-900 font-bold text-lg">
                    {vehiculo.usuario.nombre.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-white font-medium">{vehiculo.usuario.nombre}</p>
                    <p className="text-slate-400 text-sm">{vehiculo.region}</p>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="mt-6 pt-6 border-t border-slate-700">
                <h3 className="text-sm font-medium text-slate-400 mb-3">Ubicación</h3>
                <div className="flex items-center gap-2 text-white">
                  <svg className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                  </svg>
                  {vehiculo.comuna}, {vehiculo.region}
                </div>
              </div>

              {/* Published Date */}
              <div className="mt-4 text-center">
                <p className="text-slate-500 text-sm">
                  Publicado el {new Date(vehiculo.createdAt).toLocaleDateString('es-CL')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

