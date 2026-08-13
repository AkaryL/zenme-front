import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { infraccionByLabel, montoMxn } from '../lib/infracciones.js'

const ReportsContext = createContext(null)
const STORAGE_KEY = 'zenme.reports.v5'

const LINEA_AMARILLA = '/mock/linea-amarilla.jpg'
const CHEVY_BLANCO   = '/mock/chevy-blanco.jpg'
const DOBLE_FILA     = '/mock/doble-fila.png'
const CARRIL_BRT     = '/mock/carril-brt.jpg'
const TIGUAN         = '/mock/tiguan.jpg'

function buildSancion(typeLabel) {
  const i = infraccionByLabel(typeLabel)
  if (!i) return null
  return {
    articulo: i.articulo,
    umas: i.umas,
    mxn: montoMxn(i.umas),
    gravedad: i.gravedad,
  }
}

const seed = [
  {
    id: 'ZM-1042',
    plate: 'JGH-7821',
    plateState: 'JAL',
    vehicle: { type: 'camioneta', color: 'Gris', brand: 'Jeep Grand Cherokee' },
    type: 'Estacionamiento en linea amarilla',
    location: {
      text: 'Av. Vallarta 1234, colonia Centro',
      lat: 20.6746,
      lng: -103.3480,
      accuracy: 8,
    },
    notes: 'Vehiculo llevaba mas de una hora estacionado.',
    occurredAt: '2026-08-11T09:20:00',
    createdAt: '2026-08-11T09:24:00',
    resolvedAt: '2026-08-11T14:02:00',
    status: 'validado',
    reviewNote: 'Evidencia clara. Placa legible. Se aplica sancion.',
    sancion: buildSancion('Estacionamiento en linea amarilla'),
    plateImage: LINEA_AMARILLA,
    evidenceImage: LINEA_AMARILLA,
    extraImages: [],
    exif: {
      capturedAt: '2026-08-11T09:22:14',
      gps: { lat: 20.6747, lng: -103.3481 },
      device: 'iPhone 15',
      valid: true,
    },
    responses: [],
    simulated: true,
    aiAnalysis: {
      detectedPlate: 'JGH-7821',
      plateConfidence: 0.94,
      matchesUserPlate: true,
      classification: 'Estacionamiento en linea amarilla',
      classificationConfidence: 0.89,
      tags: ['linea amarilla', 'vehiculo particular', 'via publica'],
      risk: 'baja',
      processedAt: '2026-08-11T09:24:30',
    },
  },
  {
    id: 'ZM-1051',
    plate: 'PLC-1187',
    plateState: 'JAL',
    vehicle: { type: 'auto', color: 'Blanco', brand: 'Chevrolet' },
    type: 'Obstruccion de rampa peatonal',
    location: {
      text: 'Calle Independencia 210, colonia Centro',
      lat: 20.6796,
      lng: -103.3462,
      accuracy: 12,
    },
    notes: '',
    occurredAt: '2026-08-12T17:05:00',
    createdAt: '2026-08-12T17:10:00',
    status: 'revision',
    sancion: buildSancion('Obstruccion de rampa peatonal'),
    plateImage: CHEVY_BLANCO,
    evidenceImage: CHEVY_BLANCO,
    extraImages: [],
    exif: {
      capturedAt: '2026-08-12T17:07:22',
      gps: { lat: 20.6797, lng: -103.3463 },
      device: 'Samsung Galaxy S24',
      valid: true,
    },
    responses: [],
    simulated: true,
    aiAnalysis: {
      detectedPlate: 'PLC-1187',
      plateConfidence: 0.97,
      matchesUserPlate: true,
      classification: 'Obstruccion de rampa peatonal',
      classificationConfidence: 0.82,
      tags: ['rampa', 'banqueta', 'movilidad reducida'],
      risk: 'media',
      processedAt: '2026-08-12T17:10:22',
    },
  },
  {
    id: 'ZM-1049',
    plate: 'MKS-3390',
    plateState: 'JAL',
    vehicle: { type: 'auto', color: 'Negro', brand: 'Seat Ibiza' },
    type: 'Estacionamiento en doble fila',
    location: {
      text: 'Av. Chapultepec 415, colonia Americana',
      lat: 20.6720,
      lng: -103.3701,
      accuracy: 10,
    },
    notes: 'Bloqueaba salida del estacionamiento.',
    occurredAt: '2026-08-12T08:35:00',
    createdAt: '2026-08-12T08:41:00',
    status: 'revision',
    sancion: buildSancion('Estacionamiento en doble fila'),
    plateImage: DOBLE_FILA,
    evidenceImage: DOBLE_FILA,
    extraImages: [],
    exif: {
      capturedAt: '2026-08-12T08:37:12',
      gps: { lat: 20.6721, lng: -103.3702 },
      device: 'Xiaomi Redmi Note 12',
      valid: true,
    },
    responses: [],
    simulated: true,
    aiAnalysis: {
      detectedPlate: 'MKS-3390',
      plateConfidence: 0.91,
      matchesUserPlate: true,
      classification: 'Estacionamiento en doble fila',
      classificationConfidence: 0.78,
      tags: ['doble fila', 'via principal'],
      risk: 'media',
      processedAt: '2026-08-12T08:41:15',
    },
  },
  {
    id: 'ZM-1047',
    plate: 'RTX-2205',
    plateState: 'JAL',
    vehicle: { type: 'auto', color: 'Gris', brand: 'Chevrolet Spark' },
    type: 'Invasion de carril exclusivo',
    location: {
      text: 'Av. Mexico 2200, colonia Ladron de Guevara',
      lat: 20.6910,
      lng: -103.3810,
      accuracy: 15,
    },
    notes: '',
    occurredAt: '2026-08-11T19:50:00',
    createdAt: '2026-08-11T19:55:00',
    status: 'info_requerida',
    reviewNote: 'La placa no es legible. Sube una foto de las placas con mas detalle.',
    sancion: buildSancion('Invasion de carril exclusivo'),
    plateImage: CARRIL_BRT,
    evidenceImage: CARRIL_BRT,
    extraImages: [],
    exif: {
      capturedAt: '2026-08-11T19:52:48',
      gps: { lat: 20.6912, lng: -103.3812 },
      device: 'Motorola G84',
      valid: true,
    },
    responses: [],
    simulated: true,
    aiAnalysis: {
      detectedPlate: 'RTX-2Z05',
      plateConfidence: 0.63,
      matchesUserPlate: false,
      classification: 'Invasion de carril exclusivo',
      classificationConfidence: 0.71,
      tags: ['carril exclusivo', 'transporte publico'],
      risk: 'media',
      processedAt: '2026-08-11T19:55:44',
    },
  },
  {
    id: 'ZM-1044',
    plate: 'HTX-9902',
    plateState: 'JAL',
    vehicle: { type: 'camioneta', color: 'Cafe', brand: 'Jeep Grand Cherokee' },
    type: 'Cajon para personas con discapacidad',
    location: {
      text: 'Plaza Galerias, estacionamiento nivel 1',
      lat: 20.6668,
      lng: -103.4128,
      accuracy: 6,
    },
    notes: 'No portaba tarjeton de identificacion.',
    occurredAt: '2026-08-11T12:00:00',
    createdAt: '2026-08-11T12:03:00',
    status: 'revision',
    sancion: buildSancion('Cajon para personas con discapacidad'),
    plateImage: LINEA_AMARILLA,
    evidenceImage: LINEA_AMARILLA,
    extraImages: [],
    exif: {
      capturedAt: '2026-08-11T12:01:33',
      gps: { lat: 20.6669, lng: -103.4127 },
      device: 'iPhone 14 Pro',
      valid: true,
    },
    responses: [],
    simulated: true,
    aiAnalysis: {
      detectedPlate: 'HTX-9902',
      plateConfidence: 0.96,
      matchesUserPlate: true,
      classification: 'Cajon para personas con discapacidad',
      classificationConfidence: 0.93,
      tags: ['discapacidad', 'cajon reservado', 'centro comercial'],
      risk: 'alta',
      processedAt: '2026-08-11T12:03:11',
    },
  },
  {
    id: 'ZM-1030',
    plate: 'HTX-9902',
    plateState: 'JAL',
    vehicle: { type: 'camioneta', color: 'Cafe', brand: 'Jeep Grand Cherokee' },
    type: 'Cajon para personas con discapacidad',
    location: {
      text: 'Andares, estacionamiento visitantes',
      lat: 20.7108,
      lng: -103.4004,
      accuracy: 9,
    },
    notes: '',
    occurredAt: '2026-08-05T18:40:00',
    createdAt: '2026-08-05T18:43:00',
    resolvedAt: '2026-08-05T22:14:00',
    status: 'validado',
    reviewNote: 'Confirmado. Reincidente en cajon reservado.',
    sancion: buildSancion('Cajon para personas con discapacidad'),
    plateImage: LINEA_AMARILLA,
    evidenceImage: LINEA_AMARILLA,
    extraImages: [],
    exif: {
      capturedAt: '2026-08-05T18:41:02',
      gps: { lat: 20.7107, lng: -103.4005 },
      device: 'iPhone 14 Pro',
      valid: true,
    },
    responses: [],
    simulated: true,
    aiAnalysis: {
      detectedPlate: 'HTX-9902',
      plateConfidence: 0.93,
      matchesUserPlate: true,
      classification: 'Cajon para personas con discapacidad',
      classificationConfidence: 0.90,
      tags: ['discapacidad', 'cajon reservado'],
      risk: 'alta',
      processedAt: '2026-08-05T18:43:20',
    },
  },
  {
    id: 'ZM-1039',
    plate: 'BXR-4471',
    plateState: 'JAL',
    vehicle: { type: 'camioneta', color: 'Blanco', brand: 'Volkswagen Tiguan' },
    type: 'Invasion de banqueta',
    location: {
      text: 'Calle Morelos 88, colonia Americana',
      lat: 20.6733,
      lng: -103.3690,
      accuracy: 20,
    },
    notes: '',
    occurredAt: '2026-08-08T17:58:00',
    createdAt: '2026-08-08T18:02:00',
    resolvedAt: '2026-08-08T20:15:00',
    status: 'rechazado',
    reviewNote: 'Evidencia insuficiente: la placa no es legible en ninguna foto.',
    sancion: buildSancion('Invasion de banqueta'),
    plateImage: TIGUAN,
    evidenceImage: TIGUAN,
    extraImages: [],
    exif: {
      capturedAt: '2026-08-08T17:59:41',
      gps: { lat: 20.6734, lng: -103.3691 },
      device: 'Xiaomi Redmi 10',
      valid: true,
    },
    responses: [],
    simulated: true,
    aiAnalysis: {
      detectedPlate: null,
      plateConfidence: 0.41,
      matchesUserPlate: false,
      classification: null,
      classificationConfidence: 0.55,
      tags: ['banqueta'],
      risk: 'baja',
      processedAt: '2026-08-08T18:02:19',
    },
  },
]

export function ReportsProvider({ children }) {
  const [reports, setReports] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : seed
    } catch {
      return seed
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reports))
  }, [reports])

  const value = useMemo(
    () => ({
      reports,
      addReport: (r) => {
        const id = `ZM-${Math.floor(1000 + Math.random() * 9000)}`
        const createdAt = new Date().toISOString()
        const sancion = r.type ? buildSancion(r.type) : null
        setReports((prev) => [
          {
            id,
            createdAt,
            status: 'revision',
            extraImages: [],
            responses: [],
            sancion,
            ...r,
          },
          ...prev,
        ])
        return id
      },
      updateStatus: (id, status, reviewNote = '') => {
        setReports((prev) =>
          prev.map((r) =>
            r.id === id
              ? {
                  ...r,
                  status,
                  reviewNote,
                  resolvedAt:
                    status === 'info_requerida' ? r.resolvedAt : new Date().toISOString(),
                }
              : r,
          ),
        )
      },
      addResponse: (id, response) => {
        setReports((prev) =>
          prev.map((r) =>
            r.id === id
              ? {
                  ...r,
                  status: 'revision',
                  responses: [
                    ...(r.responses || []),
                    { at: new Date().toISOString(), ...response },
                  ],
                }
              : r,
          ),
        )
      },
      getReport: (id) => reports.find((r) => r.id === id) || null,
      getPlateHistory: (plate, excludeId) =>
        reports.filter((r) => r.plate === plate && r.id !== excludeId),
      resetSeed: () => setReports(seed),
    }),
    [reports],
  )

  return <ReportsContext.Provider value={value}>{children}</ReportsContext.Provider>
}

export function useReports() {
  const ctx = useContext(ReportsContext)
  if (!ctx) throw new Error('useReports debe usarse dentro de ReportsProvider')
  return ctx
}
