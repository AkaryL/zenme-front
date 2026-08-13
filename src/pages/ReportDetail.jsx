import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { StatusPill, Button, Label, AsciiRule, PriorityPill } from '../components/ui.jsx'
import { useReports } from '../context/ReportsContext.jsx'
import { IconMapPin, IconCamera, IconAlert } from '../components/Icons.jsx'
import { ESTADOS_MX } from '../lib/estados.js'

export default function ReportDetail() {
  const { id } = useParams()
  const { getReport, addResponse } = useReports()
  const report = getReport(id)

  const [responseText, setResponseText] = useState('')
  const [responseImage, setResponseImage] = useState(null)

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

  const stateLabel =
    ESTADOS_MX.find((e) => e.id === report.plateState)?.label || report.plateState
  const occurredDate = report.occurredAt ? new Date(report.occurredAt) : null
  const canRespond = report.status === 'info_requerida'

  const timeline = [
    { label: 'Recibido', done: true, date: report.createdAt },
    {
      label: 'En revision',
      done: report.status !== 'rechazado' || report.status === 'validado',
      date: null,
    },
    {
      label:
        report.status === 'validado'
          ? 'Validado'
          : report.status === 'rechazado'
            ? 'Rechazado'
            : report.status === 'info_requerida'
              ? 'Esperando tu respuesta'
              : 'Resolucion',
      done: report.status === 'validado' || report.status === 'rechazado',
      date: report.resolvedAt || null,
    },
  ]

  const submitResponse = () => {
    if (responseText.trim().length < 3) return
    addResponse(report.id, { text: responseText.trim(), image: responseImage })
    setResponseText('')
    setResponseImage(null)
  }

  return (
    <div className="px-5 pt-2 pb-8">
      <div className="flex items-center justify-between">
        <Label>Expediente</Label>
        <div className="flex items-center gap-2">
          <PriorityPill priority={report.prioridad || 'media'} />
          <StatusPill status={report.status} />
        </div>
      </div>
      <p className="mt-2 font-mono text-[18px] font-semibold tracking-wider">{report.id}</p>
      <h1 className="mt-3 text-[22px] font-bold uppercase tracking-tight leading-tight">
        {report.type}
      </h1>
      <div className="mt-2 flex items-center gap-1 text-[12px] text-mute">
        <span className="w-3.5 h-3.5"><IconMapPin /></span>
        <span>{report.location?.text || 'Sin ubicacion'}</span>
      </div>

      {canRespond && (
        <div className="mt-4 border-2 border-signal bg-signal p-3 flex items-start gap-2">
          <span className="w-4 h-4 mt-0.5"><IconAlert /></span>
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-widest">
              Necesitamos mas informacion
            </p>
            {report.reviewNote && (
              <p className="text-[12.5px] mt-1 leading-relaxed">{report.reviewNote}</p>
            )}
          </div>
        </div>
      )}

      <AsciiRule className="mt-6" />

      <div className="mt-6">
        <Label>Evidencias</Label>
        <div className="mt-2 grid grid-cols-2 gap-3">
          <Evidence src={report.plateImage} caption="Placas" simulated={report.simulated} />
          <Evidence
            src={report.evidenceImage}
            caption="Contexto"
            simulated={report.simulated}
          />
        </div>
        {(report.extraImages || []).length > 0 && (
          <div className="mt-3 grid grid-cols-2 gap-3">
            {report.extraImages.map((src, i) => (
              <Evidence
                key={i}
                src={src}
                caption={`Adicional ${i + 1}`}
                simulated={false}
              />
            ))}
          </div>
        )}
      </div>

      <div className="mt-6 border-2 border-ink divide-y-2 divide-ink">
        {report.plate && <Field k="Placa" v={`${report.plate} · ${stateLabel}`} mono />}
        {report.vehicle && (
          <Field
            k="Vehiculo"
            v={
              [
                cap(report.vehicle?.type || ''),
                report.vehicle?.color,
                report.vehicle?.brand,
              ]
                .filter(Boolean)
                .join(' · ') || '-'
            }
          />
        )}
        <Field k="Categoria" v={report.categoria === 'civica' ? 'Civica' : 'Transito'} />
        {occurredDate && (
          <Field
            k="Fecha del hecho"
            v={occurredDate.toLocaleString('es-MX', {
              day: '2-digit',
              month: 'short',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
            mono
          />
        )}
        <Field
          k="Reportado"
          v={new Date(report.createdAt).toLocaleString('es-MX', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          })}
          mono
        />
        {report.location?.lat && (
          <Field
            k="GPS"
            v={`${report.location.lat}, ${report.location.lng} ±${report.location.accuracy}m`}
            mono
          />
        )}
        {report.notes && <Field k="Notas" v={report.notes} />}
      </div>

      {report.status === 'validado' && report.sancion && (
        <div className="mt-6 border-2 border-ink">
          <div className="p-3 border-b-2 border-ink bg-ink text-paper flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-[0.16em] font-semibold">
              Sancion aplicada
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest">
              {report.sancion.articulo}
            </span>
          </div>
          <div className="p-4 flex items-baseline justify-between">
            <span className="text-[11px] uppercase tracking-widest text-mute">Multa</span>
            <span className="font-mono text-[22px] font-bold">
              ${report.sancion.mxn?.toLocaleString('es-MX')}
              <span className="text-[11px] text-mute ml-1">MXN</span>
            </span>
          </div>
        </div>
      )}

      {report.reviewNote && report.status !== 'info_requerida' && (
        <div className="mt-6 border-2 border-ink p-3 bg-paper-alt">
          <Label>Nota del revisor</Label>
          <p className="mt-1.5 text-[13px] leading-relaxed">{report.reviewNote}</p>
        </div>
      )}

      {(report.responses || []).length > 0 && (
        <div className="mt-6">
          <Label>Tus respuestas</Label>
          <div className="mt-2 space-y-2">
            {report.responses.map((r, i) => (
              <div key={i} className="border-2 border-ink p-3">
                <p className="text-[11px] font-mono text-mute uppercase tracking-widest">
                  {new Date(r.at).toLocaleString('es-MX', {
                    day: '2-digit',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
                <p className="mt-1 text-[13px]">{r.text}</p>
                {r.image && (
                  <div className="mt-2 aspect-[4/3] border-2 border-ink overflow-hidden">
                    <img src={r.image} alt="" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {canRespond && (
        <div className="mt-6 border-2 border-ink p-4">
          <Label>Enviar aclaracion</Label>
          <textarea
            rows={3}
            value={responseText}
            onChange={(e) => setResponseText(e.target.value)}
            placeholder="Describe o aclara lo solicitado"
            className="mt-2 w-full border-2 border-ink bg-paper p-3 text-[13.5px] focus:outline-none focus:bg-white resize-none"
          />
          <label
            htmlFor="resp-img"
            className={
              'mt-3 relative block aspect-[4/1] border-2 border-dashed border-ink cursor-pointer overflow-hidden ' +
              (responseImage ? 'bg-ink' : 'bg-paper-alt')
            }
          >
            {responseImage ? (
              <img src={responseImage} alt="" className="w-full h-full object-cover" />
            ) : (
              <div className="absolute inset-0 grid place-items-center text-[11px] uppercase tracking-widest text-mute gap-1 flex">
                <span className="w-4 h-4"><IconCamera /></span>
                Foto adicional (opcional)
              </div>
            )}
            <input
              id="resp-img"
              type="file"
              accept="image/*"
              capture="environment"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (!file) return
                setResponseImage(URL.createObjectURL(file))
              }}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
          </label>
          <Button
            size="lg"
            variant="signal"
            className="mt-4 w-full"
            disabled={responseText.trim().length < 3}
            onClick={submitResponse}
          >
            Enviar
            <span aria-hidden>→</span>
          </Button>
        </div>
      )}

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
      <span className="text-[10px] uppercase tracking-widest text-mute w-24 shrink-0 pt-0.5">
        {k}
      </span>
      <span className={'text-[13.5px] flex-1 ' + (mono ? 'font-mono tracking-wider' : '')}>
        {v}
      </span>
    </div>
  )
}

function cap(s) {
  if (!s) return ''
  return s.charAt(0).toUpperCase() + s.slice(1)
}
