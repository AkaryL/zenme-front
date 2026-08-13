import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, TextField, Label } from '../components/ui.jsx'
import { IconCamera, IconCheck, IconMapPin, IconAlert, IconSparkle } from '../components/Icons.jsx'
import { useReports } from '../context/ReportsContext.jsx'

const STEPS = ['Placas', 'Evidencia', 'Detalles', 'Revision']

const INFRACTIONS = [
  'Estacionamiento en linea amarilla',
  'Obstruccion de rampa peatonal',
  'Estacionamiento en doble fila',
  'Invasion de banqueta',
  'Invasion de carril exclusivo',
  'Cajon para personas con discapacidad',
]

export default function Report() {
  const navigate = useNavigate()
  const { addReport } = useReports()
  const [step, setStep] = useState(0)
  const [data, setData] = useState({
    plateImage: null,
    plate: '',
    evidenceImage: null,
    type: '',
    location: '',
    notes: '',
  })

  const set = (k, v) => setData((d) => ({ ...d, [k]: v }))

  const canNext =
    (step === 0 && data.plateImage && data.plate.length >= 5) ||
    (step === 1 && data.evidenceImage) ||
    (step === 2 && data.type && data.location.length >= 4) ||
    step === 3

  const next = () => {
    if (step < 3) setStep(step + 1)
    else {
      const id = addReport({
        plate: data.plate.toUpperCase(),
        type: data.type,
        location: data.location,
        notes: data.notes,
        plateImage: data.plateImage,
        evidenceImage: data.evidenceImage,
      })
      navigate(`/reporte/${id}`, { replace: true })
    }
  }

  return (
    <div className="px-5 pt-2 pb-8">
      <div className="flex items-center justify-between">
        <Label>Nuevo reporte</Label>
        <span className="font-mono text-[11px] text-mute">
          {String(step + 1).padStart(2, '0')} / 04
        </span>
      </div>

      <h1 className="mt-2 text-[26px] font-bold uppercase tracking-tight leading-tight">
        {STEPS[step]}
      </h1>

      <Stepper step={step} />

      <div className="mt-6">
        {step === 0 && <StepPlate data={data} set={set} />}
        {step === 1 && <StepEvidence data={data} set={set} />}
        {step === 2 && <StepDetails data={data} set={set} />}
        {step === 3 && <StepReview data={data} />}
      </div>

      <div className="mt-8 flex gap-3">
        {step > 0 && (
          <Button variant="secondary" size="lg" className="flex-1" onClick={() => setStep(step - 1)}>
            Atras
          </Button>
        )}
        <Button
          size="lg"
          variant={step === 3 ? 'signal' : 'primary'}
          className="flex-[2]"
          disabled={!canNext}
          onClick={next}
        >
          {step < 3 ? 'Continuar' : 'Enviar reporte'}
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

function PhotoInput({ label, hint, image, onFile }) {
  const id = 'file-' + label.replace(/\s+/g, '-')
  return (
    <label
      htmlFor={id}
      className={
        'relative block aspect-[4/3] border-2 border-ink overflow-hidden cursor-pointer ' +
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
            <p className="text-[11px] text-mute mt-1 uppercase tracking-widest">{hint}</p>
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
      <TextField
        label="Numero de placa"
        name="plate"
        mono
        placeholder="Ej. JGH-7821"
        value={data.plate}
        onChange={(e) => set('plate', e.target.value.toUpperCase())}
        hint="Formato del estado donde ocurrio"
      />
    </div>
  )
}

function StepEvidence({ data, set }) {
  return (
    <div className="space-y-4">
      <PhotoInput
        label="Foto de la infraccion"
        hint="Vehiculo + contexto"
        image={data.evidenceImage}
        onFile={(url) => set('evidenceImage', url)}
      />
      <div className="border-2 border-ink bg-danger/10 p-3 flex items-start gap-2">
        <span className="w-4 h-4 text-danger mt-0.5"><IconAlert /></span>
        <p className="text-[12px] leading-relaxed">
          Manten distancia segura. No obstruyas la via ni interactues con el conductor.
        </p>
      </div>
    </div>
  )
}

function StepDetails({ data, set }) {
  return (
    <div className="space-y-5">
      <div>
        <Label>Tipo de infraccion</Label>
        <div className="mt-2 border-2 border-ink divide-y-2 divide-ink">
          {INFRACTIONS.map((op) => (
            <button
              key={op}
              type="button"
              onClick={() => set('type', op)}
              className={
                'w-full text-left px-4 h-12 flex items-center justify-between transition-none ' +
                (data.type === op ? 'bg-signal' : 'bg-paper hover:bg-paper-alt')
              }
            >
              <span className="text-[13.5px]">{op}</span>
              {data.type === op && <span className="w-4 h-4"><IconCheck /></span>}
            </button>
          ))}
        </div>
      </div>

      <TextField
        label="Ubicacion"
        name="location"
        placeholder="Calle, colonia, referencia"
        value={data.location}
        onChange={(e) => set('location', e.target.value)}
        hint="Puedes usar tu ubicacion actual al enviar"
      />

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
      <div className="border-2 border-ink divide-y-2 divide-ink">
        <Row k="Placa" v={data.plate || '-'} mono />
        <Row k="Infraccion" v={data.type || '-'} />
        <Row k="Ubicacion" v={data.location || '-'} icon={IconMapPin} />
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

function ImagePreview({ src, label }) {
  return (
    <div>
      <div className="aspect-[4/3] border-2 border-ink overflow-hidden bg-paper-alt">
        {src ? <img src={src} className="w-full h-full object-cover" alt="" /> : null}
      </div>
      <p className="mt-1 text-[10px] uppercase tracking-widest text-mute text-center">{label}</p>
    </div>
  )
}

function Row({ k, v, mono, icon: Icon }) {
  return (
    <div className="p-3 flex items-start gap-3">
      <span className="text-[10px] uppercase tracking-widest text-mute w-20 shrink-0 pt-0.5">
        {k}
      </span>
      <span className={'text-[13.5px] flex-1 flex items-start gap-1.5 ' + (mono ? 'font-mono tracking-wider' : '')}>
        {Icon && <span className="w-4 h-4 mt-0.5 text-mute"><Icon /></span>}
        {v}
      </span>
    </div>
  )
}
