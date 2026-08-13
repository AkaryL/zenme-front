import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, TextField, Label } from '../components/ui.jsx'
import {
  IconCamera,
  IconCheck,
  IconMapPin,
  IconAlert,
  IconSparkle,
  IconPlus,
} from '../components/Icons.jsx'
import { useReports } from '../context/ReportsContext.jsx'
import { INFRACCIONES, TIPOS_VEHICULO, COLORES } from '../lib/infracciones.js'
import { ESTADOS_MX } from '../lib/estados.js'

const STEPS = ['Placas', 'Vehiculo', 'Evidencia', 'Detalles', 'Revision']

function nowLocal() {
  const d = new Date()
  d.setSeconds(0, 0)
  const yyyy = d.getFullYear()
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  const hh = String(d.getHours()).padStart(2, '0')
  const mi = String(d.getMinutes()).padStart(2, '0')
  return { date: `${yyyy}-${mm}-${dd}`, time: `${hh}:${mi}` }
}

export default function Report() {
  const navigate = useNavigate()
  const { addReport } = useReports()
  const [step, setStep] = useState(0)
  const { date: today, time: nowT } = nowLocal()

  const [data, setData] = useState({
    plateImage: null,
    plate: '',
    plateState: 'JAL',
    vehicle: { type: '', color: '', brand: '' },
    evidenceImage: null,
    extraImages: [],
    type: '',
    occurredDate: today,
    occurredTime: nowT,
    location: { text: '', lat: null, lng: null, accuracy: null },
    notes: '',
  })

  const set = (k, v) => setData((d) => ({ ...d, [k]: v }))
  const setVehicle = (k, v) =>
    setData((d) => ({ ...d, vehicle: { ...d.vehicle, [k]: v } }))
  const setLocation = (patch) =>
    setData((d) => ({ ...d, location: { ...d.location, ...patch } }))

  const canNext =
    (step === 0 && data.plateImage && data.plate.length >= 5 && data.plateState) ||
    (step === 1 && data.vehicle.type && data.vehicle.color) ||
    (step === 2 && data.evidenceImage) ||
    (step === 3 &&
      data.type &&
      data.location.text.length >= 4 &&
      data.occurredDate &&
      data.occurredTime) ||
    step === 4

  const next = () => {
    if (step < 4) setStep(step + 1)
    else {
      const occurredAt = new Date(`${data.occurredDate}T${data.occurredTime}`).toISOString()
      const id = addReport({
        plate: data.plate.toUpperCase(),
        plateState: data.plateState,
        vehicle: data.vehicle,
        type: data.type,
        location: data.location,
        notes: data.notes,
        occurredAt,
        plateImage: data.plateImage,
        evidenceImage: data.evidenceImage,
        extraImages: data.extraImages,
        exif: {
          capturedAt: new Date().toISOString(),
          gps: data.location.lat
            ? { lat: data.location.lat, lng: data.location.lng }
            : null,
          device: navigator.userAgent.includes('iPhone')
            ? 'iPhone'
            : navigator.userAgent.includes('Android')
              ? 'Android'
              : 'Escritorio',
          valid: true,
        },
      })
      navigate(`/reporte/${id}`, { replace: true })
    }
  }

  return (
    <div className="px-5 pt-2 pb-8">
      <div className="flex items-center justify-between">
        <Label>Nuevo reporte</Label>
        <span className="font-mono text-[11px] text-mute">
          {String(step + 1).padStart(2, '0')} / 05
        </span>
      </div>

      <h1 className="mt-2 text-[26px] font-bold uppercase tracking-tight leading-tight">
        {STEPS[step]}
      </h1>

      <Stepper step={step} />

      <div className="mt-6">
        {step === 0 && <StepPlate data={data} set={set} />}
        {step === 1 && <StepVehicle data={data} setVehicle={setVehicle} />}
        {step === 2 && <StepEvidence data={data} set={set} />}
        {step === 3 && <StepDetails data={data} set={set} setLocation={setLocation} />}
        {step === 4 && <StepReview data={data} />}
      </div>

      <div className="mt-8 flex gap-3">
        {step > 0 && (
          <Button
            variant="secondary"
            size="lg"
            className="flex-1"
            onClick={() => setStep(step - 1)}
          >
            Atras
          </Button>
        )}
        <Button
          size="lg"
          variant={step === 4 ? 'signal' : 'primary'}
          className="flex-[2]"
          disabled={!canNext}
          onClick={next}
        >
          {step < 4 ? 'Continuar' : 'Enviar reporte'}
          <span aria-hidden>→</span>
        </Button>
      </div>

      <button
        type="button"
        onClick={() => navigate(-1)}
        className="mt-5 w-full text-center text-[11px] uppercase tracking-widest text-mute hover:text-ink"
      >
        Cancelar y salir
      </button>
    </div>
  )
}

function Stepper({ step }) {
  return (
    <div className="mt-4 flex gap-1">
      {STEPS.map((_, i) => (
        <div
          key={i}
          className={
            'h-1.5 flex-1 border-2 border-ink transition-none ' +
            (i < step ? 'bg-ink' : i === step ? 'bg-signal' : 'bg-paper')
          }
        />
      ))}
    </div>
  )
}

function PhotoInput({ label, hint, image, onFile, aspect = 'aspect-[4/3]' }) {
  const id = 'file-' + label.replace(/\s+/g, '-')
  return (
    <label
      htmlFor={id}
      className={
        `relative block ${aspect} border-2 border-ink overflow-hidden cursor-pointer ` +
        (image ? 'bg-ink' : 'bg-paper-alt')
      }
    >
      {image ? (
        <img src={image} alt="" className="w-full h-full object-cover" />
      ) : (
        <div className="absolute inset-0 grid place-items-center text-center px-6">
          <div>
            <div className="mx-auto w-12 h-12 border-2 border-ink bg-signal grid place-items-center">
              <span className="w-6 h-6"><IconCamera /></span>
            </div>
            <p className="mt-3 text-[13px] font-semibold uppercase tracking-wider">{label}</p>
            {hint && (
              <p className="text-[11px] text-mute mt-1 uppercase tracking-widest">{hint}</p>
            )}
          </div>
        </div>
      )}
      <input
        id={id}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={(e) => {
          const file = e.target.files?.[0]
          if (!file) return
          onFile(URL.createObjectURL(file))
        }}
        className="absolute inset-0 opacity-0 cursor-pointer"
      />
    </label>
  )
}

function StepPlate({ data, set }) {
  return (
    <div className="space-y-4">
      <PhotoInput
        label="Foto de placas"
        hint="Sin reflejos"
        image={data.plateImage}
        onFile={(url) => set('plateImage', url)}
      />
      {data.plateImage && (
        <div className="border-2 border-ink bg-paper-alt p-3 flex items-start gap-2">
          <span className="w-4 h-4 mt-0.5"><IconSparkle /></span>
          <p className="text-[12px] leading-relaxed">
            Deteccion asistida activa. Verifica que el texto coincida con las placas.
          </p>
        </div>
      )}
      <div className="grid grid-cols-[3fr_2fr] gap-3">
        <TextField
          label="Numero de placa"
          name="plate"
          mono
          placeholder="Ej. JGH-7821"
          value={data.plate}
          onChange={(e) => set('plate', e.target.value.toUpperCase())}
        />
        <SelectField
          label="Estado emisor"
          value={data.plateState}
          onChange={(v) => set('plateState', v)}
          options={ESTADOS_MX.map((e) => ({ value: e.id, label: e.id }))}
        />
      </div>
    </div>
  )
}

function StepVehicle({ data, setVehicle }) {
  return (
    <div className="space-y-5">
      <div>
        <Label>Tipo de vehiculo</Label>
        <div className="mt-2 grid grid-cols-2 gap-0 border-2 border-ink">
          {TIPOS_VEHICULO.map((t, i) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setVehicle('type', t.id)}
              className={
                'h-12 px-3 text-[13px] font-medium text-left transition-none ' +
                (i % 2 === 1 ? 'border-l-2 border-ink ' : '') +
                (i >= 2 ? 'border-t-2 border-ink ' : '') +
                (data.vehicle.type === t.id
                  ? 'bg-signal'
                  : 'bg-paper hover:bg-paper-alt')
              }
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <SelectField
        label="Color"
        value={data.vehicle.color}
        onChange={(v) => setVehicle('color', v)}
        placeholder="Selecciona"
        options={COLORES.map((c) => ({ value: c, label: c }))}
      />

      <TextField
        label="Marca y modelo (opcional)"
        name="brand"
        placeholder="Ej. Nissan Versa"
        value={data.vehicle.brand}
        onChange={(e) => setVehicle('brand', e.target.value)}
      />
    </div>
  )
}

function StepEvidence({ data, set }) {
  const addExtra = (url) => set('extraImages', [...data.extraImages, url])
  const removeExtra = (idx) =>
    set('extraImages', data.extraImages.filter((_, i) => i !== idx))

  return (
    <div className="space-y-4">
      <PhotoInput
        label="Foto principal"
        hint="Vehiculo + contexto"
        image={data.evidenceImage}
        onFile={(url) => set('evidenceImage', url)}
      />

      {data.extraImages.length < 2 && (
        <PhotoInput
          label={`Foto adicional (opcional)`}
          hint={`${data.extraImages.length}/2 agregadas`}
          image={null}
          onFile={addExtra}
          aspect="aspect-[3/2]"
        />
      )}

      {data.extraImages.length > 0 && (
        <div className="grid grid-cols-2 gap-3">
          {data.extraImages.map((src, i) => (
            <div key={i} className="relative aspect-[4/3] border-2 border-ink overflow-hidden">
              <img src={src} alt="" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => removeExtra(i)}
                className="absolute top-1 right-1 bg-paper border-2 border-ink w-7 h-7 grid place-items-center text-[11px] uppercase font-semibold"
                aria-label="Quitar"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="border-2 border-ink bg-danger/10 p-3 flex items-start gap-2">
        <span className="w-4 h-4 text-danger mt-0.5"><IconAlert /></span>
        <p className="text-[12px] leading-relaxed">
          Manten distancia segura. No obstruyas la via ni interactues con el conductor.
        </p>
      </div>
    </div>
  )
}

function StepDetails({ data, set, setLocation }) {
  const useLocation = () => {
    if (!navigator.geolocation) {
      setLocation({ lat: 20.6736, lng: -103.344, accuracy: 30 })
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          lat: +pos.coords.latitude.toFixed(5),
          lng: +pos.coords.longitude.toFixed(5),
          accuracy: Math.round(pos.coords.accuracy),
        })
      },
      () => {
        setLocation({ lat: 20.6736, lng: -103.344, accuracy: 30 })
      },
      { timeout: 4000 },
    )
  }

  return (
    <div className="space-y-5">
      <div>
        <Label>Tipo de infraccion</Label>
        <div className="mt-2 border-2 border-ink divide-y-2 divide-ink">
          {INFRACCIONES.map((op) => (
            <button
              key={op.id}
              type="button"
              onClick={() => set('type', op.label)}
              className={
                'w-full text-left px-4 h-14 flex items-center justify-between gap-2 transition-none ' +
                (data.type === op.label ? 'bg-signal' : 'bg-paper hover:bg-paper-alt')
              }
            >
              <span className="flex-1 min-w-0">
                <span className="block text-[13.5px] leading-tight truncate">
                  {op.label}
                </span>
                <span className="block text-[10px] uppercase tracking-widest text-mute mt-0.5 font-mono">
                  {op.articulo} · {op.umas} UMA
                </span>
              </span>
              {data.type === op.label && <span className="w-4 h-4"><IconCheck /></span>}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <TextField
          label="Fecha del hecho"
          name="occurredDate"
          type="date"
          value={data.occurredDate}
          onChange={(e) => set('occurredDate', e.target.value)}
        />
        <TextField
          label="Hora del hecho"
          name="occurredTime"
          type="time"
          value={data.occurredTime}
          onChange={(e) => set('occurredTime', e.target.value)}
        />
      </div>

      <div>
        <TextField
          label="Ubicacion"
          name="location"
          placeholder="Calle, colonia, referencia"
          value={data.location.text}
          onChange={(e) => setLocation({ text: e.target.value })}
        />
        <button
          type="button"
          onClick={useLocation}
          className="mt-2 w-full h-11 border-2 border-ink bg-paper hover:bg-paper-alt flex items-center justify-center gap-2 text-[12px] uppercase tracking-widest font-semibold"
        >
          <span className="w-4 h-4"><IconMapPin /></span>
          Usar mi ubicacion actual
        </button>
        {data.location.lat && (
          <p className="mt-2 text-[11px] font-mono text-mute uppercase tracking-widest">
            GPS · {data.location.lat}, {data.location.lng} · ±{data.location.accuracy}m
          </p>
        )}
      </div>

      <label className="block">
        <Label>Notas (opcional)</Label>
        <textarea
          rows={3}
          value={data.notes}
          onChange={(e) => set('notes', e.target.value)}
          placeholder="Describe brevemente lo observado"
          className="mt-1.5 w-full border-2 border-ink bg-paper p-3 text-[14px] focus:outline-none focus:bg-white resize-none"
        />
      </label>
    </div>
  )
}

function StepReview({ data }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <ImagePreview src={data.plateImage} label="Placas" />
        <ImagePreview src={data.evidenceImage} label="Evidencia" />
      </div>
      {data.extraImages.length > 0 && (
        <div className="grid grid-cols-2 gap-3">
          {data.extraImages.map((src, i) => (
            <ImagePreview key={i} src={src} label={`Extra ${i + 1}`} />
          ))}
        </div>
      )}
      <div className="border-2 border-ink divide-y-2 divide-ink">
        <Row k="Placa" v={`${data.plate || '-'} · ${data.plateState}`} mono />
        <Row
          k="Vehiculo"
          v={
            [
              data.vehicle.type,
              data.vehicle.color,
              data.vehicle.brand,
            ]
              .filter(Boolean)
              .join(' · ') || '-'
          }
        />
        <Row k="Infraccion" v={data.type || '-'} />
        <Row
          k="Fecha y hora"
          v={
            data.occurredDate && data.occurredTime
              ? `${data.occurredDate} · ${data.occurredTime}`
              : '-'
          }
          mono
        />
        <Row k="Ubicacion" v={data.location.text || '-'} icon={IconMapPin} />
        {data.location.lat && (
          <Row
            k="GPS"
            v={`${data.location.lat}, ${data.location.lng} ±${data.location.accuracy}m`}
            mono
          />
        )}
        {data.notes && <Row k="Notas" v={data.notes} />}
      </div>
      <div className="border-2 border-ink bg-signal p-3">
        <p className="text-[12px] leading-relaxed">
          Al enviar se genera un folio unico y el reporte entra en proceso de validacion.
        </p>
      </div>
    </div>
  )
}

function SelectField({ label, value, onChange, options, placeholder }) {
  return (
    <label className="block">
      <span className="block text-[10px] uppercase tracking-[0.14em] font-semibold text-ink mb-1.5">
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-12 border-2 border-ink bg-paper px-3 text-[15px] text-ink focus:outline-none focus:bg-white appearance-none"
      >
        {placeholder && !value && <option value="">{placeholder}</option>}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  )
}

function ImagePreview({ src, label }) {
  return (
    <div>
      <div className="aspect-[4/3] border-2 border-ink overflow-hidden bg-paper-alt">
        {src ? <img src={src} className="w-full h-full object-cover" alt="" /> : null}
      </div>
      <p className="mt-1 text-[10px] uppercase tracking-widest text-mute text-center">
        {label}
      </p>
    </div>
  )
}

function Row({ k, v, mono, icon: Icon }) {
  return (
    <div className="p-3 flex items-start gap-3">
      <span className="text-[10px] uppercase tracking-widest text-mute w-20 shrink-0 pt-0.5">
        {k}
      </span>
      <span
        className={
          'text-[13.5px] flex-1 flex items-start gap-1.5 ' +
          (mono ? 'font-mono tracking-wider' : '')
        }
      >
        {Icon && <span className="w-4 h-4 mt-0.5 text-mute"><Icon /></span>}
        {v}
      </span>
    </div>
  )
}
