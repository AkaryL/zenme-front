import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const ReportsContext = createContext(null)
const STORAGE_KEY = 'zenme.reports.v4'

const LINEA_AMARILLA = '/mock/linea-amarilla.jpg'
const CHEVY_BLANCO   = '/mock/chevy-blanco.jpg'
const DOBLE_FILA     = '/mock/doble-fila.png'
const CARRIL_BRT     = '/mock/carril-brt.jpg'
const TIGUAN         = '/mock/tiguan.jpg'

const seed = [
  {
    id: 'ZM-1042',
    plate: 'JGH-7821',
    type: 'Estacionamiento en linea amarilla',
    location: 'Av. Vallarta 1234, colonia Centro',
    createdAt: '2026-08-11T09:24:00',
    status: 'validado',
    plateImage: LINEA_AMARILLA,
    evidenceImage: LINEA_AMARILLA,
    simulated: true,
    notes: 'Vehiculo llevaba mas de una hora estacionado.',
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
    type: 'Obstruccion de rampa peatonal',
    location: 'Calle Independencia 210, colonia Centro',
    createdAt: '2026-08-12T17:10:00',
    status: 'revision',
    plateImage: CHEVY_BLANCO,
    evidenceImage: CHEVY_BLANCO,
    simulated: true,
    notes: '',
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
    type: 'Estacionamiento en doble fila',
    location: 'Av. Chapultepec 415, colonia Americana',
    createdAt: '2026-08-12T08:41:00',
    status: 'revision',
    plateImage: DOBLE_FILA,
    evidenceImage: DOBLE_FILA,
    simulated: true,
    notes: 'Bloqueaba salida del estacionamiento.',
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
    type: 'Invasion de carril exclusivo',
    location: 'Av. Mexico 2200, colonia Ladron de Guevara',
    createdAt: '2026-08-11T19:55:00',
    status: 'revision',
    plateImage: CARRIL_BRT,
    evidenceImage: CARRIL_BRT,
    simulated: true,
    notes: '',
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
    type: 'Cajon para personas con discapacidad',
    location: 'Plaza Galerias, estacionamiento nivel 1',
    createdAt: '2026-08-11T12:03:00',
    status: 'revision',
    plateImage: LINEA_AMARILLA,
    evidenceImage: LINEA_AMARILLA,
    simulated: true,
    notes: 'No portaba tarjeton de identificacion.',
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
    id: 'ZM-1039',
    plate: 'BXR-4471',
    type: 'Invasion de banqueta',
    location: 'Calle Morelos 88, colonia Americana',
    createdAt: '2026-08-08T18:02:00',
    status: 'rechazado',
    plateImage: TIGUAN,
    evidenceImage: TIGUAN,
    simulated: true,
    notes: '',
    reviewNote: 'Evidencia insuficiente: la placa no es legible.',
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
        setReports((prev) => [{ id, createdAt, status: 'revision', ...r }, ...prev])
        return id
      },
      updateStatus: (id, status, reviewNote = '') => {
        setReports((prev) =>
          prev.map((r) =>
            r.id === id
              ? { ...r, status, reviewNote, resolvedAt: new Date().toISOString() }
              : r,
          ),
        )
      },
      getReport: (id) => reports.find((r) => r.id === id) || null,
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
