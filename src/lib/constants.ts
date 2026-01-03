export const REGIONES_CHILE = [
  "Arica y Parinacota",
  "Tarapacá",
  "Antofagasta",
  "Atacama",
  "Coquimbo",
  "Valparaíso",
  "Metropolitana",
  "O'Higgins",
  "Maule",
  "Ñuble",
  "Biobío",
  "La Araucanía",
  "Los Ríos",
  "Los Lagos",
  "Aysén",
  "Magallanes",
] as const

export const MARCAS_POPULARES = [
  "Chevrolet",
  "Hyundai",
  "Kia",
  "Toyota",
  "Suzuki",
  "Nissan",
  "Mazda",
  "Ford",
  "Volkswagen",
  "Honda",
  "Mitsubishi",
  "Subaru",
  "Peugeot",
  "Renault",
  "Citroën",
  "BMW",
  "Mercedes-Benz",
  "Audi",
  "Volvo",
  "Jeep",
  "Fiat",
  "Chery",
  "JAC",
  "BYD",
  "MG",
  "Haval",
  "Great Wall",
] as const

export const COMBUSTIBLES = [
  { value: "BENCINA", label: "Bencina" },
  { value: "DIESEL", label: "Diésel" },
  { value: "ELECTRICO", label: "Eléctrico" },
  { value: "HIBRIDO", label: "Híbrido" },
] as const

export const TRANSMISIONES = [
  { value: "MANUAL", label: "Manual" },
  { value: "AUTOMATICO", label: "Automático" },
] as const

export const CONDICIONES = [
  { value: "NUEVO", label: "Nuevo" },
  { value: "USADO", label: "Usado" },
] as const

export const COLORES = [
  "Blanco",
  "Negro",
  "Gris",
  "Plata",
  "Rojo",
  "Azul",
  "Verde",
  "Amarillo",
  "Naranja",
  "Café",
  "Beige",
  "Otro",
] as const

export function formatPrecioCLP(precio: number): string {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(precio)
}

export function formatKilometraje(km: number): string {
  return new Intl.NumberFormat("es-CL").format(km) + " km"
}

