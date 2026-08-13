import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Button, Label, AsciiRule, StatusPill } from '../components/ui.jsx'
import { useReports } from '../context/ReportsContext.jsx'
import {
  IconMapPin,
  IconSparkle,
  IconAlert,
  IconCheck,
  IconShield,
} from '../components/Icons.jsx'
import { infraccionByLabel, montoMxn } from '../lib/infracciones.js'
import { ESTADOS_MX } from '../lib/estados.js'

const RISK_LABEL = { alta: 'Alta', media: 'Media', baja: 'Baja' }

export default function AdminReview() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getReport, updateStatus, getPlateHistory } = useReports()
  const report = getReport(id)
  const [mode, setMode] = useState(null)
  const [reviewNote, setReviewNote] = useState('')

  const history = useMemo(
    () => (report ? getPlateHistory(report.plate, report.id) : []),
    [report, getPlateHistory],
  )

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
  const sancion = report.sancion || infraccionByLabel(report.type)
  const sancionMxn = sancion?.mxn || (sancion?.umas ? montoMxn(sancion.umas) : null)
  const stateLabel =
    ESTADOS_MX.find((e) => e.id === report.plateState)?.label || report.plateState
  const pending = report.status === 'revision' || report.status === 'info_requerida'
  const reincidente = history.length > 0
  const validadosPrev = history.filter((r) => r.status === 'validado').length
  const reportDate = new Date(report.createdAt)
  const occurredDate = report.occurredAt ? new Date(report.occurredAt) : null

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
        <span>{report.location?.text || 'Sin ubicacion'}</span>
      </div>

      {reincidente && (
        <div className="mt-4 border-2 border-danger bg-danger/10 p-3 flex items-start gap-2">
          <span className="w-4 h-4 text-danger mt-0.5"><IconAlert /></span>
          <div className="flex-1">
            <p className="text-[12px] font-semibold uppercase tracking-widest text-danger">
              Reincidente
            </p>
            <p className="text-[12px] mt-0.5 leading-relaxed">
              Esta placa acumula {history.length} reporte(s) previo(s)
              {validadosPrev > 0 && ` (${validadosPrev} ya validado(s))`}.
            </p>
          </div>
        </div>
      )}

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
          {(report.extraImages || []).map((src, i) => (
            <BigEvidence
              key={i}
              src={src}
              caption={`Adicional ${i + 1}`}
              simulated={false}
            />
          ))}
        </div>
      </div>

      <div className="mt-6 border-2 border-ink">
        <div className="p-3 border-b-2 border-ink bg-paper-alt flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-4 h-4"><IconShield /></span>
            <span className="text-[11px] uppercase tracking-[0.16em] font-semibold">
              Datos del reporte
            </span>
          </div>
        </div>
        <div className="divide-y-2 divide-ink">
          <KV k="Placa" v={`${report.plate} · ${stateLabel}`} mono />
          <KV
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
          {occurredDate && (
            <KV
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
          <KV
            k="Reportado"
            v={reportDate.toLocaleString('es-MX', {
              day: '2-digit',
              month: 'short',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
            mono
          />
          {report.location?.lat && (
            <KV
              k="GPS"
              v={`${report.location.lat}, ${report.location.lng} ±${report.location.accuracy}m`}
              mono
            />
          )}
          {report.notes && <KV k="Notas" v={report.notes} />}
        </div>
      </div>

      {sancion && (
        <div className="mt-6 border-2 border-ink">
          <div className="p-3 border-b-2 border-ink bg-signal flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-[0.16em] font-semibold">
              Sancion propuesta
            </span>
            <span className="text-[10px] uppercase tracking-widest font-mono">
              Auto
            </span>
          </div>
          <div className="divide-y-2 divide-ink">
            <KV k="Fundamento" v={sancion.articulo} mono />
            <KV
              k="Multa"
              v={`${sancion.umas} UMA`}
              trailing={
                <span className="font-mono text-[13px] font-semibold">
                  ${sancionMxn?.toLocaleString('es-MX')} MXN
                </span>
              }
            />
            <KV k="Gravedad" v={cap(sancion.gravedad || 'baja')} />
          </div>
        </div>
      )}

      <div className="mt-6 border-2 border-ink">
        <div className="p-3 border-b-2 border-ink flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-4 h-4"><IconSparkle /></span>
            <span className="text-[11px] uppercase tracking-[0.16em] font-semibold">
              Analisis asistido
            </span>
          </div>
          <span className="text-[10px] uppercase tracking-widest font-mono">Beta</span>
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
          <AiRow k="Riesgo estimado" v={RISK_LABEL[ai.risk] || 'Baja'} />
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

      {report.exif && (
        <div className="mt-6 border-2 border-ink">
          <div className="p-3 border-b-2 border-ink bg-paper-alt flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-[0.16em] font-semibold">
              Metadatos de imagen (EXIF)
            </span>
            {report.exif.valid ? (
              <span className="text-[10px] uppercase tracking-widest text-ok font-semibold inline-flex items-center gap-0.5">
                <span className="w-3 h-3"><IconCheck /></span> Consistente
              </span>
            ) : (
              <span className="text-[10px] uppercase tracking-widest text-danger font-semibold">
                Inconsistente
              </span>
            )}
          </div>
          <div className="divide-y-2 divide-ink">
            <KV
              k="Captura"
              v={new Date(report.exif.capturedAt).toLocaleString('es-MX', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
              mono
            />
            {report.exif.gps && (
              <KV
                k="GPS foto"
                v={`${report.exif.gps.lat}, ${report.exif.gps.lng}`}
                mono
              />
            )}
            <KV k="Dispositivo" v={report.exif.device} />
          </div>
        </div>
      )}

      {history.length > 0 && (
        <div className="mt-6">
          <Label>Historial de la placa · {report.plate}</Label>
          <div className="mt-2 border-2 border-ink divide-y-2 divide-ink">
            {history.map((h) => (
              <Link
                key={h.id}
                to={`/admin/reporte/${h.id}`}
                className="block p-3 hover:bg-paper-alt"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[12px] font-semibold tracking-wider">
                    {h.id}
                  </span>
                  <StatusPill status={h.status} />
                </div>
                <p className="mt-1 text-[13px] leading-tight">{h.type}</p>
                <p className="mt-0.5 text-[11px] font-mono text-mute">
                  {new Date(h.createdAt).toLocaleDateString('es-MX', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                  })}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {(report.responses || []).length > 0 && (
        <div className="mt-6">
          <Label>Respuestas del ciudadano</Label>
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

      {report.reviewNote && report.status !== 'revision' && (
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
            Validar y sancionar
            <span aria-hidden>→</span>
          </Button>
          <Button
            variant="secondary"
            size="lg"
            className="w-full"
            onClick={() => setMode('info')}
          >
            Solicitar mas informacion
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
            {mode === 'validar'
              ? 'Confirmar validacion'
              : mode === 'info'
                ? 'Que informacion necesitas del ciudadano?'
                : 'Motivo de rechazo'}
          </Label>
          <textarea
            rows={3}
            value={reviewNote}
            onChange={(e) => setReviewNote(e.target.value)}
            placeholder={
              mode === 'validar'
                ? 'Observaciones (opcional)'
                : mode === 'info'
                  ? 'Ej. Foto de placas mas cercana'
                  : 'Explica al ciudadano el motivo'
            }
            className="mt-2 w-full border-2 border-ink bg-paper p-3 text-[13.5px] focus:outline-none focus:bg-white resize-none"
          />
          <div className="mt-4 flex gap-3">
            <Button
              variant="secondary"
              size="lg"
              className="flex-1"
              onClick={() => setMode(null)}
            >
              Cancelar
            </Button>
            <Button
              variant={mode === 'validar' ? 'signal' : mode === 'info' ? 'primary' : 'danger'}
              size="lg"
              className="flex-1"
              disabled={mode !== 'validar' && reviewNote.trim().length < 5}
              onClick={() =>
                confirm(
                  mode === 'validar'
                    ? 'validado'
                    : mode === 'info'
                      ? 'info_requerida'
                      : 'rechazado',
                )
              }
            >
              Confirmar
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

function KV({ k, v, mono, trailing }) {
  return (
    <div className="p-3 flex items-start gap-3">
      <span className="text-[10px] uppercase tracking-widest text-mute w-24 shrink-0 pt-0.5">
        {k}
      </span>
      <span className={'text-[13.5px] flex-1 ' + (mono ? 'font-mono tracking-wider' : '')}>
        {v}
      </span>
      {trailing && <span className="shrink-0">{trailing}</span>}
    </div>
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
              className={
                'h-full ' +
                (pct >= 80 ? 'bg-ink' : pct >= 60 ? 'bg-signal' : 'bg-danger')
              }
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
  if (!s) return ''
  return s.charAt(0).toUpperCase() + s.slice(1)
}
