"use client"

import { useState, useEffect, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import VehiculoCard from "@/components/VehiculoCard"
import { MARCAS_POPULARES, REGIONES_CHILE, COMBUSTIBLES, TRANSMISIONES, CONDICIONES } from "@/lib/constants"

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

function VehiculosContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [vehiculos, setVehiculos] = useState<Vehiculo[]>([])
  const [loading, setLoading] = useState(true)
  const [showFilters, setShowFilters] = useState(false)

  // Filtros
  const [busqueda, setBusqueda] = useState(searchParams.get("busqueda") || "")
  const [condicion, setCondicion] = useState(searchParams.get("condicion") || "")
  const [marca, setMarca] = useState(searchParams.get("marca") || "")
  const [region, setRegion] = useState(searchParams.get("region") || "")
  const [combustible, setCombustible] = useState(searchParams.get("combustible") || "")
  const [transmision, setTransmision] = useState(searchParams.get("transmision") || "")
  const [precioMin, setPrecioMin] = useState(searchParams.get("precioMin") || "")
  const [precioMax, setPrecioMax] = useState(searchParams.get("precioMax") || "")
  const [añoMin, setAñoMin] = useState(searchParams.get("añoMin") || "")
  const [añoMax, setAñoMax] = useState(searchParams.get("añoMax") || "")

  useEffect(() => {
    fetchVehiculos()
  }, [searchParams])

  const fetchVehiculos = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams(searchParams.toString())
      const response = await fetch(`/api/vehiculos?${params}`)
      const data = await response.json()
      setVehiculos(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error("Error fetching vehiculos:", error)
      setVehiculos([])
    }
    setLoading(false)
  }

  const applyFilters = () => {
    const params = new URLSearchParams()
    if (busqueda) params.set("busqueda", busqueda)
    if (condicion) params.set("condicion", condicion)
    if (marca) params.set("marca", marca)
    if (region) params.set("region", region)
    if (combustible) params.set("combustible", combustible)
    if (transmision) params.set("transmision", transmision)
    if (precioMin) params.set("precioMin", precioMin)
    if (precioMax) params.set("precioMax", precioMax)
    if (añoMin) params.set("añoMin", añoMin)
    if (añoMax) params.set("añoMax", añoMax)
    router.push(`/vehiculos?${params.toString()}`)
  }

  const clearFilters = () => {
    setBusqueda("")
    setCondicion("")
    setMarca("")
    setRegion("")
    setCombustible("")
    setTransmision("")
    setPrecioMin("")
    setPrecioMax("")
    setAñoMin("")
    setAñoMax("")
    router.push("/vehiculos")
  }

  const currentYear = new Date().getFullYear()
  const years = Array.from({ length: 30 }, (_, i) => currentYear - i)

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            {condicion === "NUEVO" ? "Autos Nuevos" : condicion === "USADO" ? "Autos Usados" : "Todos los Autos"}
          </h1>
          <p className="text-slate-400">
            {loading ? "Cargando..." : `${vehiculos.length} vehículos encontrados`}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className={`lg:w-72 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-white">Filtros</h2>
                <button
                  onClick={clearFilters}
                  className="text-sm text-amber-400 hover:text-amber-300 transition-colors"
                >
                  Limpiar
                </button>
              </div>

              <div className="space-y-5">
                {/* Búsqueda */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Buscar</label>
                  <input
                    type="text"
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                    placeholder="Marca o modelo..."
                    className="w-full px-4 py-2.5 bg-slate-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>

                {/* Condición */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Condición</label>
                  <select
                    value={condicion}
                    onChange={(e) => setCondicion(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-700/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  >
                    <option value="">Todas</option>
                    {CONDICIONES.map((c) => (
                      <option key={c.value} value={c.value}>{c.label}</option>
                    ))}
                  </select>
                </div>

                {/* Marca */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Marca</label>
                  <select
                    value={marca}
                    onChange={(e) => setMarca(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-700/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  >
                    <option value="">Todas</option>
                    {MARCAS_POPULARES.map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>

                {/* Región */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Región</label>
                  <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-700/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  >
                    <option value="">Todas</option>
                    {REGIONES_CHILE.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>

                {/* Precio */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Precio (CLP)</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      value={precioMin}
                      onChange={(e) => setPrecioMin(e.target.value)}
                      placeholder="Mínimo"
                      className="w-full px-3 py-2.5 bg-slate-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    />
                    <input
                      type="number"
                      value={precioMax}
                      onChange={(e) => setPrecioMax(e.target.value)}
                      placeholder="Máximo"
                      className="w-full px-3 py-2.5 bg-slate-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    />
                  </div>
                </div>

                {/* Año */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Año</label>
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={añoMin}
                      onChange={(e) => setAñoMin(e.target.value)}
                      className="w-full px-3 py-2.5 bg-slate-700/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    >
                      <option value="">Desde</option>
                      {years.map((y) => (
                        <option key={y} value={y}>{y}</option>
                      ))}
                    </select>
                    <select
                      value={añoMax}
                      onChange={(e) => setAñoMax(e.target.value)}
                      className="w-full px-3 py-2.5 bg-slate-700/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    >
                      <option value="">Hasta</option>
                      {years.map((y) => (
                        <option key={y} value={y}>{y}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Combustible */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Combustible</label>
                  <select
                    value={combustible}
                    onChange={(e) => setCombustible(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-700/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  >
                    <option value="">Todos</option>
                    {COMBUSTIBLES.map((c) => (
                      <option key={c.value} value={c.value}>{c.label}</option>
                    ))}
                  </select>
                </div>

                {/* Transmisión */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Transmisión</label>
                  <select
                    value={transmision}
                    onChange={(e) => setTransmision(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-700/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  >
                    <option value="">Todas</option>
                    {TRANSMISIONES.map((t) => (
                      <option key={t.value} value={t.value}>{t.label}</option>
                    ))}
                  </select>
                </div>

                {/* Apply Button */}
                <button
                  onClick={applyFilters}
                  className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl text-slate-900 font-bold hover:from-amber-400 hover:to-orange-400 transition-all"
                >
                  Aplicar Filtros
                </button>
              </div>
            </div>
          </aside>

          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden fixed bottom-6 right-6 z-40 px-6 py-3 bg-amber-500 rounded-full text-slate-900 font-bold shadow-lg flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            Filtros
          </button>

          {/* Vehicle Grid */}
          <div className="flex-1">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-slate-800/50 rounded-2xl h-80 animate-pulse"></div>
                ))}
              </div>
            ) : vehiculos.length === 0 ? (
              <div className="text-center py-20">
                <svg className="w-20 h-20 mx-auto text-slate-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="text-xl font-bold text-white mb-2">No se encontraron vehículos</h3>
                <p className="text-slate-400 mb-4">Intenta ajustar los filtros de búsqueda</p>
                <button
                  onClick={clearFilters}
                  className="px-6 py-2 bg-amber-500 rounded-lg text-slate-900 font-medium hover:bg-amber-400 transition-colors"
                >
                  Limpiar Filtros
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
                {vehiculos.map((vehiculo) => (
                  <VehiculoCard key={vehiculo.id} vehiculo={vehiculo} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function VehiculosPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-500"></div>
      </div>
    }>
      <VehiculosContent />
    </Suspense>
  )
}

