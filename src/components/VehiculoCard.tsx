"use client"

import Link from "next/link"
import { formatPrecioCLP, formatKilometraje } from "@/lib/constants"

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
  imagenes: string
  region: string
}

export default function VehiculoCard({ vehiculo }: { vehiculo: Vehiculo }) {
  const imagenes = JSON.parse(vehiculo.imagenes || "[]")
  const imagenPrincipal = imagenes[0] || "/placeholder-car.svg"

  return (
    <Link href={`/vehiculos/${vehiculo.id}`}>
      <article className="group bg-slate-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-slate-700/50 hover:border-amber-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/10 hover:-translate-y-1">
        {/* Imagen */}
        <div className="relative h-48 bg-slate-700 overflow-hidden">
          <img
            src={imagenPrincipal}
            alt={`${vehiculo.marca} ${vehiculo.modelo}`}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=300&fit=crop"
            }}
          />
          
          {/* Badge condición */}
          <div className="absolute top-3 left-3">
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
              vehiculo.condicion === "NUEVO" 
                ? "bg-emerald-500 text-white" 
                : "bg-amber-500 text-slate-900"
            }`}>
              {vehiculo.condicion}
            </span>
          </div>

          {/* Precio overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900/90 to-transparent p-4">
            <p className="text-2xl font-bold text-amber-400">
              {formatPrecioCLP(vehiculo.precio)}
            </p>
          </div>
        </div>

        {/* Contenido */}
        <div className="p-4">
          <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
            {vehiculo.marca} {vehiculo.modelo}
          </h3>
          <p className="text-slate-400 text-sm mb-3">{vehiculo.año}</p>

          {/* Características */}
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="inline-flex items-center px-2 py-1 bg-slate-700/50 rounded-lg text-xs text-slate-300">
              <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm0 14a6 6 0 110-12 6 6 0 010 12z"/>
              </svg>
              {formatKilometraje(vehiculo.kilometraje)}
            </span>
            <span className="inline-flex items-center px-2 py-1 bg-slate-700/50 rounded-lg text-xs text-slate-300">
              <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a1 1 0 011 1v1.323l3.954 1.582 1.599-.8a1 1 0 01.894 1.79l-1.233.616 1.738 5.42a1 1 0 01-.285 1.05A3.989 3.989 0 0115 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.715-5.349L11 6.477V16h2a1 1 0 110 2H7a1 1 0 110-2h2V6.477L6.237 7.582l1.715 5.349a1 1 0 01-.285 1.05A3.989 3.989 0 015 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.738-5.42-1.233-.617a1 1 0 01.894-1.788l1.599.799L9 4.323V3a1 1 0 011-1z"/>
              </svg>
              {vehiculo.combustible === "BENCINA" ? "Bencina" : vehiculo.combustible === "DIESEL" ? "Diésel" : vehiculo.combustible}
            </span>
            <span className="inline-flex items-center px-2 py-1 bg-slate-700/50 rounded-lg text-xs text-slate-300">
              <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd"/>
              </svg>
              {vehiculo.transmision === "MANUAL" ? "Manual" : "Automático"}
            </span>
          </div>

          {/* Ubicación */}
          <div className="flex items-center text-slate-400 text-sm">
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
            </svg>
            {vehiculo.region}
          </div>
        </div>
      </article>
    </Link>
  )
}

