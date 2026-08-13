export const UMA_MXN_2026 = 115.05

export const PRIORIDADES = {
  critica: {
    label: 'Critica',
    desc: 'Riesgo para personas o infraestructura',
    color: '#C0392B',
    bg: 'bg-danger',
    text: 'text-paper',
    dot: 'bg-danger',
  },
  alta: {
    label: 'Alta',
    desc: 'Afecta movilidad o seguridad',
    color: '#D97706',
    bg: 'bg-[#F59E42]',
    text: 'text-ink',
    dot: 'bg-[#F59E42]',
  },
  media: {
    label: 'Media',
    desc: 'Infraccion relevante',
    color: '#F5C518',
    bg: 'bg-[#F5C518]',
    text: 'text-ink',
    dot: 'bg-[#F5C518]',
  },
  baja: {
    label: 'Baja',
    desc: 'Incidencia menor',
    color: '#1E7A47',
    bg: 'bg-ok',
    text: 'text-paper',
    dot: 'bg-ok',
  },
}

export const INFRACCIONES = [
  // ------- TRANSITO (14) -------
  {
    id: 'velocidad',
    categoria: 'transito',
    label: 'Rebasar el limite de velocidad',
    articulo: 'Art. 175',
    umas: 15,
    prioridad: 'alta',
  },
  {
    id: 'estacionamiento_prohibido',
    categoria: 'transito',
    label: 'Estacionarse en lugar prohibido',
    articulo: 'Art. 105 fr. IV',
    umas: 5,
    prioridad: 'media',
  },
  {
    id: 'discapacidad',
    categoria: 'transito',
    label: 'Cajon para personas con discapacidad',
    articulo: 'Art. 105 fr. XVI',
    umas: 20,
    prioridad: 'alta',
  },
  {
    id: 'banqueta',
    categoria: 'transito',
    label: 'Estacionarse sobre banqueta o paso peatonal',
    articulo: 'Art. 105 fr. VIII',
    umas: 8,
    prioridad: 'media',
  },
  {
    id: 'ciclovia',
    categoria: 'transito',
    label: 'Estacionarse sobre ciclovia',
    articulo: 'Art. 105 fr. IX',
    umas: 10,
    prioridad: 'alta',
  },
  {
    id: 'entrada_vivienda',
    categoria: 'transito',
    label: 'Obstruir entrada de vivienda o cochera',
    articulo: 'Art. 105 fr. XII',
    umas: 6,
    prioridad: 'media',
  },
  {
    id: 'telefono',
    categoria: 'transito',
    label: 'Uso de telefono mientras se conduce',
    articulo: 'Art. 178',
    umas: 15,
    prioridad: 'alta',
  },
  {
    id: 'semaforo_rojo',
    categoria: 'transito',
    label: 'Pasar un semaforo en luz roja',
    articulo: 'Art. 179',
    umas: 25,
    prioridad: 'critica',
  },
  {
    id: 'cinturon',
    categoria: 'transito',
    label: 'Sin cinturon de seguridad',
    articulo: 'Art. 168',
    umas: 8,
    prioridad: 'media',
  },
  {
    id: 'sustancias',
    categoria: 'transito',
    label: 'Conducir bajo efecto de sustancias',
    articulo: 'Art. 181',
    umas: 60,
    prioridad: 'critica',
  },
  {
    id: 'sin_licencia',
    categoria: 'transito',
    label: 'Circular sin licencia vigente',
    articulo: 'Art. 155',
    umas: 10,
    prioridad: 'media',
  },
  {
    id: 'sin_tarjeta',
    categoria: 'transito',
    label: 'No portar tarjeta de circulacion',
    articulo: 'Art. 158',
    umas: 5,
    prioridad: 'baja',
  },
  {
    id: 'sin_placas',
    categoria: 'transito',
    label: 'Vehiculo sin placas o placas vencidas',
    articulo: 'Art. 160',
    umas: 12,
    prioridad: 'alta',
  },
  {
    id: 'carril_contrario',
    categoria: 'transito',
    label: 'Invadir carril contrario en zona prohibida',
    articulo: 'Art. 173',
    umas: 20,
    prioridad: 'critica',
  },
  {
    id: 'carril_exclusivo',
    categoria: 'transito',
    label: 'Invasion de carril exclusivo',
    articulo: 'Art. 105 fr. VII',
    umas: 12,
    prioridad: 'alta',
  },
  {
    id: 'rebase_indebido',
    categoria: 'transito',
    label: 'Rebasar por acotamiento o por la derecha',
    articulo: 'Art. 174',
    umas: 15,
    prioridad: 'alta',
  },
  {
    id: 'doble_fila',
    categoria: 'transito',
    label: 'Estacionamiento en doble fila',
    articulo: 'Art. 105 fr. II',
    umas: 4,
    prioridad: 'media',
  },

  // ------- CIVICAS (10) -------
  {
    id: 'alcohol_via',
    categoria: 'civica',
    label: 'Consumo de alcohol en la via publica',
    articulo: 'Reg. Justicia Civica Art. 8',
    umas: 5,
    prioridad: 'baja',
  },
  {
    id: 'ruido',
    categoria: 'civica',
    label: 'Escandalos o ruido excesivo',
    articulo: 'Reg. Justicia Civica Art. 12',
    umas: 6,
    prioridad: 'media',
  },
  {
    id: 'rinas',
    categoria: 'civica',
    label: 'Rinas sin lesiones graves',
    articulo: 'Reg. Justicia Civica Art. 9',
    umas: 10,
    prioridad: 'alta',
  },
  {
    id: 'basura',
    categoria: 'civica',
    label: 'Tirar basura en la calle',
    articulo: 'Reg. Aseo Publico Art. 22',
    umas: 5,
    prioridad: 'baja',
  },
  {
    id: 'mobiliario',
    categoria: 'civica',
    label: 'Danar mobiliario urbano',
    articulo: 'Reg. Justicia Civica Art. 15',
    umas: 20,
    prioridad: 'alta',
  },
  {
    id: 'grafiti',
    categoria: 'civica',
    label: 'Grafiti no autorizado',
    articulo: 'Reg. Justicia Civica Art. 14',
    umas: 15,
    prioridad: 'media',
  },
  {
    id: 'obstruccion_via',
    categoria: 'civica',
    label: 'Obstruccion de la via publica',
    articulo: 'Reg. Justicia Civica Art. 11',
    umas: 8,
    prioridad: 'media',
  },
  {
    id: 'maltrato_animal',
    categoria: 'civica',
    label: 'Maltrato o abandono de animales',
    articulo: 'Ley Proteccion Animal Art. 24',
    umas: 30,
    prioridad: 'critica',
  },
  {
    id: 'heces_mascota',
    categoria: 'civica',
    label: 'No recoger heces de mascotas',
    articulo: 'Reg. Aseo Publico Art. 24',
    umas: 3,
    prioridad: 'baja',
  },
  {
    id: 'ambulante',
    categoria: 'civica',
    label: 'Comercio ambulante sin permiso',
    articulo: 'Reg. Comercio Art. 18',
    umas: 12,
    prioridad: 'media',
  },
]

export function infraccionByLabel(label) {
  return INFRACCIONES.find((i) => i.label === label) || null
}

export function infraccionesByCategoria(cat) {
  return INFRACCIONES.filter((i) => i.categoria === cat)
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
