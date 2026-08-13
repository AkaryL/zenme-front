const MUNICIPIOS = [
  {
    name: 'Guadalajara',
    latMin: 20.62, latMax: 20.74, lngMin: -103.40, lngMax: -103.30,
    colonias: [
      { name: 'Centro', calles: ['Av. Juarez', 'Av. Alcalde', 'Av. Vallarta', 'Av. Federalismo', 'Calle Independencia'] },
      { name: 'Americana', calles: ['Av. Chapultepec', 'Calle Morelos', 'Calle Lopez Cotilla', 'Av. Union', 'Calle Marsella'] },
      { name: 'Ladron de Guevara', calles: ['Av. Mexico', 'Calle Justo Sierra', 'Calle Miguel Blanco', 'Av. La Paz'] },
      { name: 'Providencia', calles: ['Av. Terranova', 'Av. Pablo Neruda', 'Calle Andres Teran', 'Av. Rubén Darío'] },
      { name: 'Moderna', calles: ['Calle Colon', 'Calle Analco', 'Av. Washington', 'Calle Emeterio Robles Gil'] },
      { name: 'Oblatos', calles: ['Av. Circunvalacion Oblatos', 'Calle Aleman', 'Calle Belisario Dominguez'] },
    ],
  },
  {
    name: 'Zapopan',
    latMin: 20.66, latMax: 20.80, lngMin: -103.50, lngMax: -103.36,
    colonias: [
      { name: 'Andares', calles: ['Blvd. Puerta de Hierro', 'Av. Patria', 'Av. Acueducto'] },
      { name: 'Country Club', calles: ['Av. Vallarta', 'Av. Naciones Unidas', 'Av. Rafael Sanzio'] },
      { name: 'Ciudad Granja', calles: ['Av. Vallarta', 'Av. Fray Bartolome de las Casas', 'Prol. Mariano Otero'] },
      { name: 'Las Fuentes', calles: ['Av. Fuente de Piedra', 'Av. Aviacion', 'Av. Servidor Publico'] },
      { name: 'Centro Zapopan', calles: ['Av. Hidalgo', 'Av. Guadalupe', 'Calle Eva Briseno'] },
    ],
  },
  {
    name: 'Tlaquepaque',
    latMin: 20.60, latMax: 20.66, lngMin: -103.34, lngMax: -103.26,
    colonias: [
      { name: 'Centro Tlaquepaque', calles: ['Calle Independencia', 'Calle Juarez', 'Calle Constitucion'] },
      { name: 'El Alamo', calles: ['Av. Rio Nilo', 'Av. Solidaridad', 'Calle Salvador Orozco'] },
      { name: 'Alamo Industrial', calles: ['Av. Lopez Mateos Sur', 'Av. La Calma', 'Calle Zafiro'] },
    ],
  },
  {
    name: 'Tonala',
    latMin: 20.58, latMax: 20.66, lngMin: -103.28, lngMax: -103.18,
    colonias: [
      { name: 'Centro Tonala', calles: ['Av. Tonalteca', 'Calle Emiliano Zapata', 'Calle Hidalgo'] },
      { name: 'Coyula', calles: ['Calle Coyula', 'Av. Circunvalacion Coyula'] },
    ],
  },
]

function hash(lat, lng) {
  const s = `${lat.toFixed(3)}_${lng.toFixed(3)}`
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0
  return Math.abs(h)
}

function pick(list, seed) {
  return list[seed % list.length]
}

export function reverseGeocode(lat, lng) {
  if (typeof lat !== 'number' || typeof lng !== 'number') return null

  const muni =
    MUNICIPIOS.find(
      (m) =>
        lat >= m.latMin && lat <= m.latMax && lng >= m.lngMin && lng <= m.lngMax,
    ) || MUNICIPIOS[0]

  const seed = hash(lat, lng)
  const colonia = pick(muni.colonias, seed)
  const calle = pick(colonia.calles, seed >> 3)
  const num = 100 + (seed % 900)

  return {
    municipio: muni.name,
    colonia: colonia.name,
    calle,
    numero: String(num),
    text: `${calle} ${num}, ${colonia.name}, ${muni.name}`,
  }
}

export function distanciaMetros(a, b) {
  if (!a || !b) return Infinity
  const R = 6371000
  const toRad = (d) => (d * Math.PI) / 180
  const dLat = toRad(b.lat - a.lat)
  const dLng = toRad(b.lng - a.lng)
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(s))
}
