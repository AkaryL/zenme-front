export const UMA_MXN_2026 = 115.05

export const INFRACCIONES = [
  {
    id: 'linea_amarilla',
    label: 'Estacionamiento en linea amarilla',
    articulo: 'Art. 105 fr. IV',
    umas: 5,
    gravedad: 'baja',
  },
  {
    id: 'rampa_peatonal',
    label: 'Obstruccion de rampa peatonal',
    articulo: 'Art. 105 fr. XI',
    umas: 10,
    gravedad: 'media',
  },
  {
    id: 'doble_fila',
    label: 'Estacionamiento en doble fila',
    articulo: 'Art. 105 fr. II',
    umas: 4,
    gravedad: 'media',
  },
  {
    id: 'banqueta',
    label: 'Invasion de banqueta',
    articulo: 'Art. 105 fr. VIII',
    umas: 8,
    gravedad: 'media',
  },
  {
    id: 'carril_exclusivo',
    label: 'Invasion de carril exclusivo',
    articulo: 'Art. 105 fr. VII',
    umas: 12,
    gravedad: 'media',
  },
  {
    id: 'discapacidad',
    label: 'Cajon para personas con discapacidad',
    articulo: 'Art. 105 fr. XVI',
    umas: 20,
    gravedad: 'alta',
  },
]

export function infraccionByLabel(label) {
  return INFRACCIONES.find((i) => i.label === label) || null
}

export function montoMxn(umas) {
  return Math.round(umas * UMA_MXN_2026)
}

export const TIPOS_VEHICULO = [
  { id: 'auto', label: 'Automovil' },
  { id: 'moto', label: 'Motocicleta' },
  { id: 'camioneta', label: 'Camioneta / SUV' },
  { id: 'taxi', label: 'Taxi o app de viajes' },
  { id: 'bus', label: 'Autobus o transporte' },
  { id: 'carga', label: 'Vehiculo de carga' },
]

export const COLORES = [
  'Blanco',
  'Negro',
  'Gris',
  'Plata',
  'Rojo',
  'Azul',
  'Cafe',
  'Verde',
  'Amarillo',
  'Otro',
]
