import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo y descripción */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-slate-900" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
                </svg>
              </div>
              <span className="text-xl font-bold text-white">AutosChile</span>
            </div>
            <p className="text-slate-400 text-sm max-w-md">
              El marketplace de autos más grande de Chile. Encuentra tu próximo vehículo nuevo o usado de forma fácil y segura.
            </p>
          </div>

          {/* Links rápidos */}
          <div>
            <h3 className="text-white font-semibold mb-4">Explorar</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/vehiculos?condicion=NUEVO" className="text-slate-400 hover:text-amber-400 transition-colors text-sm">
                  Autos Nuevos
                </Link>
              </li>
              <li>
                <Link href="/vehiculos?condicion=USADO" className="text-slate-400 hover:text-amber-400 transition-colors text-sm">
                  Autos Usados
                </Link>
              </li>
              <li>
                <Link href="/vehiculos" className="text-slate-400 hover:text-amber-400 transition-colors text-sm">
                  Todos los Autos
                </Link>
              </li>
            </ul>
          </div>

          {/* Cuenta */}
          <div>
            <h3 className="text-white font-semibold mb-4">Mi Cuenta</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/publicar" className="text-slate-400 hover:text-amber-400 transition-colors text-sm">
                  Publicar Auto
                </Link>
              </li>
              <li>
                <Link href="/mis-vehiculos" className="text-slate-400 hover:text-amber-400 transition-colors text-sm">
                  Mis Publicaciones
                </Link>
              </li>
              <li>
                <Link href="/auth/login" className="text-slate-400 hover:text-amber-400 transition-colors text-sm">
                  Iniciar Sesión
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-500 text-sm">
            © 2026 AutosChile. Todos los derechos reservados.
          </p>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <span className="text-slate-500 text-sm">Hecho con ❤️ en Chile 🇨🇱</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

