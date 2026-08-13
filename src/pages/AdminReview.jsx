import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Button, Label, AsciiRule, StatusPill } from '../components/ui.jsx'
import { useReports } from '../context/ReportsContext.jsx'
import { IconMapPin, IconSparkle, IconAlert, IconCheck } from '../components/Icons.jsx'

export default function AdminReview() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getReport, updateStatus } = useReports()
  const report = getReport(id)
  const [mode, setMode] = useState(null)
  const [reviewNote, setReviewNote] = useState('')

  if (!report) {
    return (
      <div className="px-5 pt-8 text-center">
        <p className="text-[14px] text-mute">No encontramos ese reporte.</p>
        <Link
          to="/admin"
          className="mt-3 inline-block text-[11px] uppercase tracking-widest font-semibold underline underline-offset-4"
        >
          Volver a cola
        </Link>
      </div>
    )
  }

  const ai = report.aiAnalysis || {}
  const pending = report.status === 'revision'

  const confirm = (status) => {
    updateStatus(report.id, status, reviewNote)
    navigate('/admin', { replace: true })
  }

  return (
    <div className="px-5 pt-2 pb-8">
      <div className="flex items-center justify-between">
        <Label>Revision</Label>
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

      <AsciiRule className="mt-5" />

      <div className="mt-5">
        <Label>Evidencias</Label>
        <div className="mt-2 space-y-3">
          <BigEvidence
            src={report.evidenceImage}
            caption="Contexto"
            simulated={report.simulated}
          />
          <BigEvidence
            src={report.plateImage}
            caption="Placas"
            simulated={report.simulated}
          />
        </div>
      </div>

      <div className="mt-6 border-2 border-ink">
        <div className="flex items-center justify-between p-3 border-b-2 border-ink bg-signal">
          <div className="flex items-center gap-2">
            <span className="w-4 h-4"><IconSparkle /></span>
            <span className="text-[11px] uppercase tracking-[0.16em] font-semibold">
              Analisis asistido
            </span>
          </div>
          <span className="text-[10px] uppercase tracking-widest font-mono">
            Beta
          </span>
        </div>
        <div className="divide-y-2 divide-ink">
          <AiRow
            k="Placa detectada"
            v={ai.detectedPlate || 'No legible'}
            mono
            score={ai.plateConfidence}
            warn={ai.matchesUserPlate === false}
          />
          <AiRow
            k="Reportada"
            v={report.plate}
            mono
            trailing={
              ai.matchesUserPlate === false ? (
                <span className="text-[10px] uppercase tracking-widest text-danger font-semibold">
                  No coincide
                </span>
              ) : ai.matchesUserPlate === true ? (
                <span className="text-[10px] uppercase tracking-widest text-ok font-semibold inline-flex items-center gap-0.5">
                  <span className="w-3 h-3"><IconCheck /></span> Coincide
                </span>
              ) : null
            }
          />
          <AiRow
            k="Clasificacion"
            v={ai.classification || 'Sin clasificar'}
            score={ai.classificationConfidence}
          />
          <AiRow k="Riesgo estimado" v={cap(ai.risk || 'baja')} />
          {ai.tags?.length > 0 && (
            <div className="p-3">
              <span className="text-[10px] uppercase tracking-widest text-mute">
                Etiquetas
              </span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {ai.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] uppercase tracking-widest font-mono border-2 border-ink px-1.5 py-0.5"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="p-2.5 border-t-2 border-ink bg-paper-alt text-[10px] uppercase tracking-widest text-mute text-center">
          Referencia preliminar · Confirmacion humana requerida
        </div>
      </div>

      {report.notes && (
        <div className="mt-6 border-2 border-ink p-3">
          <Label>Notas del ciudadano</Label>
          <p className="mt-1.5 text-[13px] leading-relaxed">{report.notes}</p>
        </div>
      )}

      {report.reviewNote && (
        <div className="mt-6 border-2 border-ink p-3 bg-paper-alt">
          <Label>Nota del revisor</Label>
          <p className="mt-1.5 text-[13px] leading-relaxed">{report.reviewNote}</p>
        </div>
      )}

      {pending && !mode && (
        <div className="mt-8 space-y-3">
          <Button
            variant="signal"
            size="lg"
            className="w-full"
            onClick={() => setMode('validar')}
          >
            Validar reporte
            <span aria-hidden>→</span>
          </Button>
          <Button
            variant="secondary"
            size="lg"
            className="w-full border-danger text-danger"
            onClick={() => setMode('rechazar')}
          >
            Rechazar
          </Button>
        </div>
      )}

      {pending && mode && (
        <div className="mt-8 border-2 border-ink p-4">
          <Label>
            {mode === 'validar' ? 'Confirmar validacion' : 'Motivo de rechazo'}
          </Label>
          <textarea
            rows={3}
            value={reviewNote}
            onChange={(e) => setReviewNote(e.target.value)}
            placeholder={
              mode === 'validar'
                ? 'Observaciones (opcional)'
                : 'Explica al ciudadano el motivo'
            }
            className="mt-2 w-full border-2 border-ink bg-paper p-3 text-[13.5px] focus:outline-none focus:bg-white resize-none"
          />
          <div className="mt-4 flex gap-3">
            <Button variant="secondary" size="lg" className="flex-1" onClick={() => setMode(null)}>
              Cancelar
            </Button>
            <Button
              variant={mode === 'validar' ? 'signal' : 'danger'}
              size="lg"
              className="flex-1"
              disabled={mode === 'rechazar' && reviewNote.trim().length < 5}
              onClick={() => confirm(mode === 'validar' ? 'validado' : 'rechazado')}
            >
              {mode === 'validar' ? 'Confirmar' : 'Rechazar'}
            </Button>
          </div>
        </div>
      )}

      {!pending && (
        <div className="mt-8">
          <Button as={Link} to="/admin" variant="secondary" size="lg" className="w-full">
            Volver a cola
          </Button>
        </div>
      )}
    </div>
  )
}

function BigEvidence({ src, caption, simulated }) {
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
        <span className="absolute top-1.5 left-1.5 bg-ink text-paper px-1.5 py-0.5 text-[9px] uppercase tracking-[0.16em] font-semibold border-2 border-ink">
          {caption}
        </span>
        {simulated && src && (
          <span className="absolute bottom-1.5 right-1.5 bg-paper text-ink px-1.5 py-0.5 text-[9px] uppercase tracking-[0.16em] font-semibold border-2 border-ink">
            Simulada
          </span>
        )}
      </div>
    </figure>
  )
}

function AiRow({ k, v, mono, score, warn, trailing }) {
  const pct = typeof score === 'number' ? Math.round(score * 100) : null
  return (
    <div className="p-3">
      <div className="flex items-start justify-between gap-3">
        <span className="text-[10px] uppercase tracking-widest text-mute pt-0.5 shrink-0">
          {k}
        </span>
        <div className="flex-1 text-right min-w-0">
          <span
            className={
              'text-[13.5px] ' +
              (mono ? 'font-mono tracking-wider ' : '') +
              (warn ? 'text-danger font-semibold ' : '')
            }
          >
            {v}
          </span>
          {trailing && <div className="mt-1">{trailing}</div>}
        </div>
      </div>
      {pct !== null && (
        <div className="mt-2 flex items-center gap-2">
          <div className="flex-1 h-1.5 border-2 border-ink bg-paper">
            <div
              className={'h-full ' + (pct >= 80 ? 'bg-ink' : pct >= 60 ? 'bg-signal' : 'bg-danger')}
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-mute w-10 text-right">
            {pct}%
          </span>
        </div>
      )}
      {warn && (
        <div className="mt-2 flex items-center gap-1 text-[10px] uppercase tracking-widest text-danger font-semibold">
          <span className="w-3 h-3"><IconAlert /></span>
          Revisar manualmente
        </div>
      )}
    </div>
  )
}

function cap(s) {
  return s.charAt(0).toUpperCase() + s.slice(1)
}
