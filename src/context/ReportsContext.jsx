import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { infraccionByLabel, montoMxn } from '../lib/infracciones.js'
import { distanciaMetros } from '../lib/geocoding.js'

const ReportsContext = createContext(null)
const STORAGE_KEY = 'zenme.reports.v6'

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
    prioridad: i.prioridad,
  }
}

function newAudit(by, event, detail = '') {
  return { at: new Date().toISOString(), by, event, detail }
}

const seed = [
  {
    id: 'ZM-1042',
    categoria: 'transito',
    typeId: 'estacionamiento_prohibido',
    type: 'Estacionarse en lugar prohibido',
    prioridad: 'media',
    plate: 'JGH-7821',
    plateState: 'JAL',
    vehicle: { type: 'camioneta', color: 'Gris', brand: 'Jeep Grand Cherokee' },
    location: {
      text: 'Av. Vallarta 1234, colonia Centro, Guadalajara',
      lat: 20.6746,
      lng: -103.348,
      accuracy: 8,
      municipio: 'Guadalajara',
      colonia: 'Centro',
      calle: 'Av. Vallarta',
      numero: '1234',
    },
    notes: 'Vehiculo llevaba mas de una hora estacionado.',
    occurredAt: '2026-08-11T09:20:00',
    createdAt: '2026-08-11T09:24:00',
    resolvedAt: '2026-08-11T14:02:00',
    status: 'validado',
    reviewNote: 'Evidencia clara. Placa legible. Se aplica sancion.',
    sancion: buildSancion('Estacionarse en lugar prohibido'),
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
    auditLog: [
      { at: '2026-08-11T09:24:00', by: 'ciudadano', event: 'reporte_creado', detail: 'Folio ZM-1042 generado' },
      { at: '2026-08-11T09:24:30', by: 'sistema', event: 'ia_procesada', detail: 'Confianza placa 94%' },
      { at: '2026-08-11T09:24:31', by: 'sistema', event: 'antifraude', detail: 'Foto autentica (score 0.97)' },
      { at: '2026-08-11T14:00:12', by: 'admin', event: 'estado_cambiado', detail: 'revision → validado' },
    ],
    simulated: true,
    aiAnalysis: {
      detectedPlate: 'JGH-7821',
      plateConfidence: 0.94,
      matchesUserPlate: true,
      classification: 'Estacionarse en lugar prohibido',
      classificationConfidence: 0.89,
      priority: 'media',
      tags: ['linea amarilla', 'vehiculo particular', 'via publica'],
      detectedObjects: [
        { label: 'Vehiculo', confidence: 0.99 },
        { label: 'Placa', confidence: 0.94 },
        { label: 'Banqueta', confidence: 0.86 },
        { label: 'Senalamiento', confidence: 0.78 },
      ],
      authenticity: {
        score: 0.97,
        isAiGenerated: false,
        isEdited: false,
        exifTampered: false,
        flags: [],
      },
      processedAt: '2026-08-11T09:24:30',
    },
  },
  {
    id: 'ZM-1051',
    categoria: 'transito',
    typeId: 'banqueta',
    type: 'Estacionarse sobre banqueta o paso peatonal',
    prioridad: 'media',
    plate: 'PLC-1187',
    plateState: 'JAL',
    vehicle: { type: 'auto', color: 'Blanco', brand: 'Chevrolet Captiva' },
    location: {
      text: 'Calle Independencia 210, colonia Centro, Guadalajara',
      lat: 20.6796,
      lng: -103.3462,
      accuracy: 12,
      municipio: 'Guadalajara',
      colonia: 'Centro',
      calle: 'Calle Independencia',
      numero: '210',
    },
    notes: 'Peatones tuvieron que bajar a la calle para librar el vehiculo.',
    occurredAt: '2026-08-12T17:05:00',
    createdAt: '2026-08-12T17:10:00',
    status: 'revision',
    sancion: buildSancion('Estacionarse sobre banqueta o paso peatonal'),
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
    auditLog: [
      { at: '2026-08-12T17:10:00', by: 'ciudadano', event: 'reporte_creado', detail: 'Folio ZM-1051 generado' },
      { at: '2026-08-12T17:10:22', by: 'sistema', event: 'ia_procesada', detail: 'Confianza placa 97%' },
      { at: '2026-08-12T17:10:23', by: 'sistema', event: 'antifraude', detail: 'Foto autentica (score 0.94)' },
    ],
    simulated: true,
    aiAnalysis: {
      detectedPlate: 'PLC-1187',
      plateConfidence: 0.97,
      matchesUserPlate: true,
      classification: 'Estacionarse sobre banqueta o paso peatonal',
      classificationConfidence: 0.82,
      priority: 'media',
      tags: ['banqueta', 'movilidad reducida'],
      detectedObjects: [
        { label: 'Vehiculo', confidence: 0.99 },
        { label: 'Placa', confidence: 0.97 },
        { label: 'Banqueta', confidence: 0.93 },
        { label: 'Persona', confidence: 0.62 },
      ],
      authenticity: {
        score: 0.94,
        isAiGenerated: false,
        isEdited: false,
        exifTampered: false,
        flags: [],
      },
      processedAt: '2026-08-12T17:10:22',
    },
  },
  {
    id: 'ZM-1052',
    categoria: 'transito',
    typeId: 'banqueta',
    type: 'Estacionarse sobre banqueta o paso peatonal',
    prioridad: 'media',
    plate: 'PLC-1187',
    plateState: 'JAL',
    vehicle: { type: 'auto', color: 'Blanco', brand: 'Chevrolet Captiva' },
    location: {
      text: 'Calle Independencia 215, colonia Centro, Guadalajara',
      lat: 20.6797,
      lng: -103.3463,
      accuracy: 14,
      municipio: 'Guadalajara',
      colonia: 'Centro',
      calle: 'Calle Independencia',
      numero: '215',
    },
    notes: '',
    occurredAt: '2026-08-12T17:06:00',
    createdAt: '2026-08-12T17:12:00',
    status: 'revision',
    sancion: buildSancion('Estacionarse sobre banqueta o paso peatonal'),
    plateImage: CHEVY_BLANCO,
    evidenceImage: CHEVY_BLANCO,
    extraImages: [],
    exif: {
      capturedAt: '2026-08-12T17:08:04',
      gps: { lat: 20.6796, lng: -103.3464 },
      device: 'iPhone 13',
      valid: true,
    },
    responses: [],
    auditLog: [
      { at: '2026-08-12T17:12:00', by: 'ciudadano', event: 'reporte_creado', detail: 'Folio ZM-1052 generado' },
      { at: '2026-08-12T17:12:24', by: 'sistema', event: 'ia_procesada', detail: 'Confianza placa 92%' },
      { at: '2026-08-12T17:12:25', by: 'sistema', event: 'duplicado_detectado', detail: 'Posible duplicado con ZM-1051' },
    ],
    simulated: true,
    aiAnalysis: {
      detectedPlate: 'PLC-1187',
      plateConfidence: 0.92,
      matchesUserPlate: true,
      classification: 'Estacionarse sobre banqueta o paso peatonal',
      classificationConfidence: 0.8,
      priority: 'media',
      tags: ['banqueta', 'centro historico'],
      detectedObjects: [
        { label: 'Vehiculo', confidence: 0.98 },
        { label: 'Placa', confidence: 0.92 },
        { label: 'Banqueta', confidence: 0.9 },
      ],
      authenticity: {
        score: 0.91,
        isAiGenerated: false,
        isEdited: false,
        exifTampered: false,
        flags: [],
      },
      processedAt: '2026-08-12T17:12:24',
    },
  },
  {
    id: 'ZM-1049',
    categoria: 'transito',
    typeId: 'doble_fila',
    type: 'Estacionamiento en doble fila',
    prioridad: 'media',
    plate: 'MKS-3390',
    plateState: 'JAL',
    vehicle: { type: 'auto', color: 'Negro', brand: 'Seat Ibiza' },
    location: {
      text: 'Av. Chapultepec 415, colonia Americana, Guadalajara',
      lat: 20.672,
      lng: -103.3701,
      accuracy: 10,
      municipio: 'Guadalajara',
      colonia: 'Americana',
      calle: 'Av. Chapultepec',
      numero: '415',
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
    auditLog: [
      { at: '2026-08-12T08:41:00', by: 'ciudadano', event: 'reporte_creado', detail: 'Folio ZM-1049 generado' },
      { at: '2026-08-12T08:41:15', by: 'sistema', event: 'ia_procesada', detail: 'Confianza placa 91%' },
      { at: '2026-08-12T08:41:16', by: 'sistema', event: 'antifraude', detail: 'Foto autentica (score 0.95)' },
    ],
    simulated: true,
    aiAnalysis: {
      detectedPlate: 'MKS-3390',
      plateConfidence: 0.91,
      matchesUserPlate: true,
      classification: 'Estacionamiento en doble fila',
      classificationConfidence: 0.78,
      priority: 'media',
      tags: ['doble fila', 'via principal'],
      detectedObjects: [
        { label: 'Vehiculo', confidence: 0.99 },
        { label: 'Placa', confidence: 0.91 },
        { label: 'Carril', confidence: 0.87 },
      ],
      authenticity: {
        score: 0.95,
        isAiGenerated: false,
        isEdited: false,
        exifTampered: false,
        flags: [],
      },
      processedAt: '2026-08-12T08:41:15',
    },
  },
  {
    id: 'ZM-1047',
    categoria: 'transito',
    typeId: 'carril_exclusivo',
    type: 'Invasion de carril exclusivo',
    prioridad: 'alta',
    plate: 'RTX-2205',
    plateState: 'JAL',
    vehicle: { type: 'auto', color: 'Gris', brand: 'Chevrolet Spark' },
    location: {
      text: 'Av. Mexico 2200, colonia Ladron de Guevara, Guadalajara',
      lat: 20.691,
      lng: -103.381,
      accuracy: 15,
      municipio: 'Guadalajara',
      colonia: 'Ladron de Guevara',
      calle: 'Av. Mexico',
      numero: '2200',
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
    auditLog: [
      { at: '2026-08-11T19:55:00', by: 'ciudadano', event: 'reporte_creado', detail: 'Folio ZM-1047 generado' },
      { at: '2026-08-11T19:55:44', by: 'sistema', event: 'ia_procesada', detail: 'Confianza placa 63% (bajo umbral)' },
      { at: '2026-08-11T19:55:45', by: 'sistema', event: 'antifraude', detail: 'Foto autentica (score 0.88)' },
      { at: '2026-08-11T20:15:03', by: 'admin', event: 'estado_cambiado', detail: 'revision → info_requerida' },
    ],
    simulated: true,
    aiAnalysis: {
      detectedPlate: 'RTX-2Z05',
      plateConfidence: 0.63,
      matchesUserPlate: false,
      classification: 'Invasion de carril exclusivo',
      classificationConfidence: 0.71,
      priority: 'alta',
      tags: ['carril exclusivo', 'transporte publico'],
      detectedObjects: [
        { label: 'Vehiculo', confidence: 0.97 },
        { label: 'Autobus', confidence: 0.88 },
        { label: 'Carril exclusivo', confidence: 0.83 },
        { label: 'Placa', confidence: 0.63 },
      ],
      authenticity: {
        score: 0.88,
        isAiGenerated: false,
        isEdited: false,
        exifTampered: false,
        flags: ['placa_baja_calidad'],
      },
      processedAt: '2026-08-11T19:55:44',
    },
  },
  {
    id: 'ZM-1044',
    categoria: 'transito',
    typeId: 'discapacidad',
    type: 'Cajon para personas con discapacidad',
    prioridad: 'alta',
    plate: 'HTX-9902',
    plateState: 'JAL',
    vehicle: { type: 'camioneta', color: 'Cafe', brand: 'Jeep Grand Cherokee' },
    location: {
      text: 'Blvd. Puerta de Hierro 5000, Andares, Zapopan',
      lat: 20.7108,
      lng: -103.4004,
      accuracy: 6,
      municipio: 'Zapopan',
      colonia: 'Andares',
      calle: 'Blvd. Puerta de Hierro',
      numero: '5000',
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
      gps: { lat: 20.7109, lng: -103.4003 },
      device: 'iPhone 14 Pro',
      valid: true,
    },
    responses: [],
    auditLog: [
      { at: '2026-08-11T12:03:00', by: 'ciudadano', event: 'reporte_creado', detail: 'Folio ZM-1044 generado' },
      { at: '2026-08-11T12:03:11', by: 'sistema', event: 'ia_procesada', detail: 'Confianza placa 96%' },
      { at: '2026-08-11T12:03:12', by: 'sistema', event: 'reincidencia_detectada', detail: 'Placa HTX-9902 con 1 caso previo' },
      { at: '2026-08-11T12:03:13', by: 'sistema', event: 'antifraude', detail: 'Foto autentica (score 0.96)' },
    ],
    simulated: true,
    aiAnalysis: {
      detectedPlate: 'HTX-9902',
      plateConfidence: 0.96,
      matchesUserPlate: true,
      classification: 'Cajon para personas con discapacidad',
      classificationConfidence: 0.93,
      priority: 'alta',
      tags: ['discapacidad', 'cajon reservado', 'centro comercial'],
      detectedObjects: [
        { label: 'Vehiculo', confidence: 0.99 },
        { label: 'Placa', confidence: 0.96 },
        { label: 'Senalamiento discapacidad', confidence: 0.94 },
      ],
      authenticity: {
        score: 0.96,
        isAiGenerated: false,
        isEdited: false,
        exifTampered: false,
        flags: [],
      },
      processedAt: '2026-08-11T12:03:11',
    },
  },
  {
    id: 'ZM-1030',
    categoria: 'transito',
    typeId: 'discapacidad',
    type: 'Cajon para personas con discapacidad',
    prioridad: 'alta',
    plate: 'HTX-9902',
    plateState: 'JAL',
    vehicle: { type: 'camioneta', color: 'Cafe', brand: 'Jeep Grand Cherokee' },
    location: {
      text: 'Av. Patria 890, Country Club, Zapopan',
      lat: 20.6989,
      lng: -103.408,
      accuracy: 9,
      municipio: 'Zapopan',
      colonia: 'Country Club',
      calle: 'Av. Patria',
      numero: '890',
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
      gps: { lat: 20.6988, lng: -103.4081 },
      device: 'iPhone 14 Pro',
      valid: true,
    },
    responses: [],
    auditLog: [
      { at: '2026-08-05T18:43:00', by: 'ciudadano', event: 'reporte_creado', detail: 'Folio ZM-1030 generado' },
      { at: '2026-08-05T18:43:20', by: 'sistema', event: 'ia_procesada', detail: 'Confianza placa 93%' },
      { at: '2026-08-05T22:12:44', by: 'admin', event: 'nota_agregada', detail: 'Revisor: caso claro' },
      { at: '2026-08-05T22:14:00', by: 'admin', event: 'estado_cambiado', detail: 'revision → validado' },
    ],
    simulated: true,
    aiAnalysis: {
      detectedPlate: 'HTX-9902',
      plateConfidence: 0.93,
      matchesUserPlate: true,
      classification: 'Cajon para personas con discapacidad',
      classificationConfidence: 0.9,
      priority: 'alta',
      tags: ['discapacidad', 'cajon reservado'],
      detectedObjects: [
        { label: 'Vehiculo', confidence: 0.99 },
        { label: 'Placa', confidence: 0.93 },
        { label: 'Senalamiento discapacidad', confidence: 0.9 },
      ],
      authenticity: {
        score: 0.95,
        isAiGenerated: false,
        isEdited: false,
        exifTampered: false,
        flags: [],
      },
      processedAt: '2026-08-05T18:43:20',
    },
  },
  {
    id: 'ZM-1039',
    categoria: 'transito',
    typeId: 'banqueta',
    type: 'Estacionarse sobre banqueta o paso peatonal',
    prioridad: 'media',
    plate: 'BXR-4471',
    plateState: 'JAL',
    vehicle: { type: 'camioneta', color: 'Blanco', brand: 'Volkswagen Tiguan' },
    location: {
      text: 'Calle Morelos 88, colonia Americana, Guadalajara',
      lat: 20.6733,
      lng: -103.369,
      accuracy: 20,
      municipio: 'Guadalajara',
      colonia: 'Americana',
      calle: 'Calle Morelos',
      numero: '88',
    },
    notes: '',
    occurredAt: '2026-08-08T17:58:00',
    createdAt: '2026-08-08T18:02:00',
    resolvedAt: '2026-08-08T20:15:00',
    status: 'rechazado',
    reviewNote: 'Evidencia insuficiente: la placa no es legible en ninguna foto.',
    sancion: buildSancion('Estacionarse sobre banqueta o paso peatonal'),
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
    auditLog: [
      { at: '2026-08-08T18:02:00', by: 'ciudadano', event: 'reporte_creado', detail: 'Folio ZM-1039 generado' },
      { at: '2026-08-08T18:02:19', by: 'sistema', event: 'ia_procesada', detail: 'Confianza placa 41% (insuficiente)' },
      { at: '2026-08-08T20:15:00', by: 'admin', event: 'estado_cambiado', detail: 'revision → rechazado' },
    ],
    simulated: true,
    aiAnalysis: {
      detectedPlate: null,
      plateConfidence: 0.41,
      matchesUserPlate: false,
      classification: null,
      classificationConfidence: 0.55,
      priority: 'media',
      tags: ['banqueta'],
      detectedObjects: [
        { label: 'Vehiculo', confidence: 0.94 },
        { label: 'Banqueta', confidence: 0.72 },
      ],
      authenticity: {
        score: 0.82,
        isAiGenerated: false,
        isEdited: false,
        exifTampered: false,
        flags: ['placa_baja_calidad'],
      },
      processedAt: '2026-08-08T18:02:19',
    },
  },
  {
    id: 'ZM-1055',
    categoria: 'civica',
    typeId: 'basura',
    type: 'Tirar basura en la calle',
    prioridad: 'baja',
    plate: null,
    plateState: null,
    vehicle: null,
    location: {
      text: 'Calle Colon 220, colonia Moderna, Guadalajara',
      lat: 20.6612,
      lng: -103.3565,
      accuracy: 14,
      municipio: 'Guadalajara',
      colonia: 'Moderna',
      calle: 'Calle Colon',
      numero: '220',
    },
    notes: 'Bolsas de basura fuera de contenedor por mas de 3 dias.',
    occurredAt: '2026-08-12T10:00:00',
    createdAt: '2026-08-12T10:05:00',
    status: 'revision',
    sancion: buildSancion('Tirar basura en la calle'),
    plateImage: null,
    evidenceImage: LINEA_AMARILLA,
    extraImages: [],
    exif: {
      capturedAt: '2026-08-12T10:03:19',
      gps: { lat: 20.6612, lng: -103.3566 },
      device: 'iPhone 12',
      valid: true,
    },
    responses: [],
    auditLog: [
      { at: '2026-08-12T10:05:00', by: 'ciudadano', event: 'reporte_creado', detail: 'Folio ZM-1055 generado' },
      { at: '2026-08-12T10:05:18', by: 'sistema', event: 'ia_procesada', detail: 'Clasificacion 74%' },
    ],
    simulated: true,
    aiAnalysis: {
      detectedPlate: null,
      plateConfidence: null,
      matchesUserPlate: null,
      classification: 'Tirar basura en la calle',
      classificationConfidence: 0.74,
      priority: 'baja',
      tags: ['residuos', 'aseo publico'],
      detectedObjects: [
        { label: 'Contenedor', confidence: 0.86 },
        { label: 'Obstaculos', confidence: 0.72 },
      ],
      authenticity: {
        score: 0.92,
        isAiGenerated: false,
        isEdited: false,
        exifTampered: false,
        flags: [],
      },
      processedAt: '2026-08-12T10:05:18',
    },
  },
  {
    id: 'ZM-1056',
    categoria: 'civica',
    typeId: 'grafiti',
    type: 'Grafiti no autorizado',
    prioridad: 'media',
    plate: null,
    plateState: null,
    vehicle: null,
    location: {
      text: 'Av. Alcalde 500, Centro, Guadalajara',
      lat: 20.6812,
      lng: -103.3452,
      accuracy: 10,
      municipio: 'Guadalajara',
      colonia: 'Centro',
      calle: 'Av. Alcalde',
      numero: '500',
    },
    notes: 'Grafiti en fachada de edificio historico.',
    occurredAt: '2026-08-11T22:00:00',
    createdAt: '2026-08-12T08:15:00',
    status: 'revision',
    sancion: buildSancion('Grafiti no autorizado'),
    plateImage: null,
    evidenceImage: CHEVY_BLANCO,
    extraImages: [],
    exif: {
      capturedAt: '2026-08-12T08:12:50',
      gps: { lat: 20.6811, lng: -103.3453 },
      device: 'Samsung A54',
      valid: true,
    },
    responses: [],
    auditLog: [
      { at: '2026-08-12T08:15:00', by: 'ciudadano', event: 'reporte_creado', detail: 'Folio ZM-1056 generado' },
      { at: '2026-08-12T08:15:12', by: 'sistema', event: 'ia_procesada', detail: 'Clasificacion 81%' },
    ],
    simulated: true,
    aiAnalysis: {
      detectedPlate: null,
      plateConfidence: null,
      matchesUserPlate: null,
      classification: 'Grafiti no autorizado',
      classificationConfidence: 0.81,
      priority: 'media',
      tags: ['patrimonio', 'fachada'],
      detectedObjects: [
        { label: 'Fachada', confidence: 0.9 },
        { label: 'Senalamiento', confidence: 0.54 },
      ],
      authenticity: {
        score: 0.94,
        isAiGenerated: false,
        isEdited: false,
        exifTampered: false,
        flags: [],
      },
      processedAt: '2026-08-12T08:15:12',
    },
  },
]

const RELATED_TIME_WINDOW_MS = 24 * 60 * 60 * 1000
const RELATED_DIST_METERS = 200

function findRelatedFor(all, report) {
  return all.filter((r) => {
    if (r.id === report.id) return false
    const sameCategoryType = r.type === report.type
    if (!sameCategoryType) return false
    if (r.plate && report.plate && r.plate === report.plate) return true
    const tDiff = Math.abs(
      new Date(r.createdAt).getTime() - new Date(report.createdAt).getTime(),
    )
    if (tDiff > RELATED_TIME_WINDOW_MS) return false
    const dist = distanciaMetros(r.location, report.location)
    return dist < RELATED_DIST_METERS
  })
}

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
        const auditLog = [
          newAudit('ciudadano', 'reporte_creado', `Folio ${id} generado`),
        ]
        if (r.aiAnalysis) {
          auditLog.push(newAudit('sistema', 'ia_procesada', 'Analisis asistido completado'))
          if (r.aiAnalysis.authenticity) {
            auditLog.push(
              newAudit(
                'sistema',
                'antifraude',
                `Score autenticidad ${Math.round(
                  (r.aiAnalysis.authenticity.score || 0) * 100,
                )}%`,
              ),
            )
          }
        }
        const newReport = {
          id,
          createdAt,
          status: 'revision',
          extraImages: [],
          responses: [],
          sancion,
          auditLog,
          ...r,
        }
        const related = findRelatedFor(reports, newReport)
        if (related.length > 0) {
          newReport.auditLog.push(
            newAudit(
              'sistema',
              'duplicado_detectado',
              `Posible duplicado con ${related.map((x) => x.id).join(', ')}`,
            ),
          )
        }
        setReports((prev) => [newReport, ...prev])
        return id
      },
      updateStatus: (id, status, reviewNote = '') => {
        setReports((prev) =>
          prev.map((r) => {
            if (r.id !== id) return r
            return {
              ...r,
              status,
              reviewNote,
              resolvedAt:
                status === 'info_requerida' ? r.resolvedAt : new Date().toISOString(),
              auditLog: [
                ...(r.auditLog || []),
                newAudit('admin', 'estado_cambiado', `${r.status} → ${status}`),
                ...(reviewNote
                  ? [newAudit('admin', 'nota_agregada', reviewNote)]
                  : []),
              ],
            }
          }),
        )
      },
      addResponse: (id, response) => {
        setReports((prev) =>
          prev.map((r) => {
            if (r.id !== id) return r
            return {
              ...r,
              status: 'revision',
              responses: [
                ...(r.responses || []),
                { at: new Date().toISOString(), ...response },
              ],
              auditLog: [
                ...(r.auditLog || []),
                newAudit('ciudadano', 'respuesta_ciudadano', response.text || ''),
                newAudit('sistema', 'estado_cambiado', 'info_requerida → revision'),
              ],
            }
          }),
        )
      },
      getReport: (id) => reports.find((r) => r.id === id) || null,
      getPlateHistory: (plate, excludeId) =>
        plate ? reports.filter((r) => r.plate === plate && r.id !== excludeId) : [],
      findRelated: (report) => findRelatedFor(reports, report),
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
