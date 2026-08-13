import { Link, useParams } from 'react-router-dom'
import { StatusPill, Button, Label, AsciiRule } from '../components/ui.jsx'
import { useReports } from '../context/ReportsContext.jsx'
import { IconMapPin } from '../components/Icons.jsx'

export default function ReportDetail() {
  const { id } = useParams()
  const { getReport } = useReports()
  const report = getReport(id)

  if (!report) {
    return (
      <div className="px-5 pt-8 text-center">
        <p className="text-[14px] text-mute">No encontramos ese reporte.</p>
        <Link
          to="/historial"
          className="mt-3 inline-block text-[11px] uppercase tracking-widest font-semibold underline underline-offset-4"
        >
          Volver al historial
        </Link>
      </div>
    )
  }

  const timeline = [
    { label: 'Recibido', done: true, date: report.createdAt },
    { label: 'En revision', done: report.status !== 'rechazado', date: null },
    { label: 'Resolucion', done: report.status !== 'revision', date: null },
  ]

  return (
    <div className="px-5 pt-2 pb-8">
      <div className="flex items-center justify-between">
        <Label>Expediente</Label>
        <StatusPill status={report.status} />
      </div>
      <p className="mt-2 font-mono text-[18px] font-semibold tracking-wider">{report.id}</p>
      <h1 className="mt-3 text-[22px] font-bold uppercase tracking-tight leading-tight">
        {report.type}
      </h1>
      <div className="mt-2 flex items-center gap-1 text-[12px] text-mute">
        <span className="w-3.5 h-3.5"><IconMapPin /></span>
        <span>{report.location}</span>
      </div>

      <AsciiRule className="mt-6" />

      <div className="mt-6">
        <Label>Evidencias</Label>
        <div className="mt-2 grid grid-cols-2 gap-3">
          <Evidence src={report.plateImage} caption="Placas" simulated={report.simulated} />
          <Evidence src={report.evidenceImage} caption="Contexto" simulated={report.simulated} />
        </div>
      </div>

      <div className="mt-6 border-2 border-ink divide-y-2 divide-ink">
        <Field k="Placa" v={report.plate} mono />
        <Field
          k="Fecha"
          v={new Date(report.createdAt).toLocaleString('es-MX', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          })}
        />
        {report.notes && <Field k="Notas" v={report.notes} />}
      </div>

      <div className="mt-8">
        <Label>Seguimiento</Label>
        <ol className="mt-4 relative border-l-2 border-ink ml-2 space-y-4 pl-4">
          {timeline.map((t, i) => (
            <li key={i} className="relative">
              <span
                className={
                  'absolute -left-[22px] top-1 w-3.5 h-3.5 border-2 border-ink ' +
                  (t.done ? 'bg-ink' : 'bg-paper')
                }
              />
              <p
                className={
                  'text-[13.5px] uppercase tracking-wider font-semibold ' +
                  (t.done ? 'text-ink' : 'text-mute-2')
                }
              >
                {t.label}
              </p>
              {t.date && (
                <p className="text-[11px] font-mono text-mute mt-0.5">
                  {new Date(t.date).toLocaleString('es-MX', {
                    day: '2-digit',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              )}
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-8 flex gap-3">
        <Button as={Link} to="/historial" variant="secondary" size="lg" className="flex-1">
          Volver
        </Button>
        <Button as={Link} to="/reportar" variant="signal" size="lg" className="flex-1">
          Nuevo →
        </Button>
      </div>
    </div>
  )
}

function Evidence({ src, caption, simulated }) {
  return (
    <figure>
      <div className="relative aspect-[4/3] border-2 border-ink bg-paper-alt overflow-hidden">
        {src ? (
          <img
            src={src}
            alt={caption}
            className="w-full h-full object-cover"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.display = 'none'
            }}
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center text-[10px] uppercase tracking-widest text-mute">
            Sin evidencia
          </div>
        )}
        {simulated && src && (
          <span className="absolute top-1.5 left-1.5 bg-ink text-paper px-1.5 py-0.5 text-[9px] uppercase tracking-[0.16em] font-semibold border-2 border-ink">
            Simulada
          </span>
        )}
      </div>
      <figcaption className="mt-1 text-[10px] uppercase tracking-widest text-mute text-center">
        {caption}
      </figcaption>
    </figure>
  )
}

function Field({ k, v, mono }) {
  return (
    <div className="p-3 flex items-start gap-3">
      <span className="text-[10px] uppercase tracking-widest text-mute w-20 shrink-0 pt-0.5">
        {k}
      </span>
      <span className={'text-[13.5px] flex-1 ' + (mono ? 'font-mono tracking-wider' : '')}>
        {v}
      </span>
    </div>
  )
}
