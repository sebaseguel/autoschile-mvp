"use client"

import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { MARCAS_POPULARES, REGIONES_CHILE } from "@/lib/constants"

export default function HomePage() {
  const router = useRouter()
  const [busqueda, setBusqueda] = useState("")
  const [condicion, setCondicion] = useState("")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (busqueda) params.set("busqueda", busqueda)
    if (condicion) params.set("condicion", condicion)
    router.push(`/vehiculos?${params.toString()}`)
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmNTllMGIiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50"></div>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-amber-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center animate-fade-in">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
              <span className="text-white">Encuentra tu </span>
              <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 bg-clip-text text-transparent">
                auto perfecto
              </span>
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10">
              El marketplace de autos más grande de Chile. Miles de vehículos nuevos y usados te esperan.
            </p>

            {/* Search Form */}
            <form onSubmit={handleSearch} className="max-w-3xl mx-auto">
              <div className="bg-slate-800/80 backdrop-blur-xl rounded-2xl p-3 shadow-2xl border border-slate-700/50">
                <div className="flex flex-col md:flex-row gap-3">
                  <div className="flex-1 relative">
                    <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                      type="text"
                      placeholder="Buscar por marca o modelo..."
                      value={busqueda}
                      onChange={(e) => setBusqueda(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-slate-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all"
                    />
                  </div>
                  <select
                    value={condicion}
                    onChange={(e) => setCondicion(e.target.value)}
                    className="px-4 py-4 bg-slate-700/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all cursor-pointer"
                  >
                    <option value="">Todos</option>
                    <option value="NUEVO">Nuevos</option>
                    <option value="USADO">Usados</option>
                  </select>
                  <button
                    type="submit"
                    className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl text-slate-900 font-bold hover:from-amber-400 hover:to-orange-400 transition-all shadow-lg hover:shadow-amber-500/25 flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    Buscar
                  </button>
                </div>
              </div>
            </form>

            {/* Quick filters */}
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              <span className="text-slate-400 text-sm">Popular:</span>
              {["Toyota", "Chevrolet", "Hyundai", "Kia", "Suzuki"].map((marca) => (
                <Link
                  key={marca}
                  href={`/vehiculos?busqueda=${marca}`}
                  className="px-3 py-1 bg-slate-700/50 hover:bg-amber-500/20 rounded-full text-sm text-slate-300 hover:text-amber-400 transition-colors"
                >
                  {marca}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-slate-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "10,000+", label: "Autos Publicados" },
              { number: "16", label: "Regiones de Chile" },
              { number: "50+", label: "Marcas Disponibles" },
              { number: "24/7", label: "Soporte Online" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                  {stat.number}
                </p>
                <p className="text-slate-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Browse by Brand */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Buscar por Marca</h2>
            <p className="text-slate-400">Las marcas más populares en Chile</p>
          </div>
          
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4 stagger-children">
            {MARCAS_POPULARES.slice(0, 16).map((marca) => (
              <Link
                key={marca}
                href={`/vehiculos?busqueda=${marca}`}
                className="group flex flex-col items-center p-4 bg-slate-800/50 hover:bg-slate-700/50 rounded-xl border border-slate-700/50 hover:border-amber-500/50 transition-all hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center mb-2 group-hover:bg-amber-500/20 transition-colors">
                  <span className="text-lg font-bold text-amber-400">{marca.charAt(0)}</span>
                </div>
                <span className="text-sm text-slate-300 group-hover:text-white text-center">{marca}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Browse by Region */}
      <section className="py-20 bg-slate-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Buscar por Región</h2>
            <p className="text-slate-400">Encuentra autos cerca de ti</p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-3">
            {REGIONES_CHILE.map((region) => (
              <Link
                key={region}
                href={`/vehiculos?region=${encodeURIComponent(region)}`}
                className="px-4 py-3 bg-slate-800/50 hover:bg-slate-700/50 rounded-xl border border-slate-700/50 hover:border-amber-500/50 text-slate-300 hover:text-white transition-all text-center text-sm"
              >
                {region}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-gradient-to-r from-amber-500 to-orange-500 rounded-3xl p-8 md:p-12 overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDAiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-30"></div>
            
            <div className="relative text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                ¿Quieres vender tu auto?
              </h2>
              <p className="text-lg text-slate-800 mb-8 max-w-xl mx-auto">
                Publica tu vehículo gratis y llega a miles de compradores en todo Chile.
              </p>
              <Link
                href="/publicar"
                className="inline-flex items-center px-8 py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all shadow-xl hover:shadow-2xl"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Publicar Gratis
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
