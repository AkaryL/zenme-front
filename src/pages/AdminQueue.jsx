import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Label, AsciiRule, StatusPill, PriorityPill } from '../components/ui.jsx'
import { useReports } from '../context/ReportsContext.jsx'
import { IconMapPin, IconChevronRight, IconSparkle, IconAlert } from '../components/Icons.jsx'

const SORTS = [
  { key: 'nuevos', label: 'Nuevos' },
  { key: 'antiguos', label: 'Antiguos' },
  { key: 'prioridad', label: 'Prioridad' },
]

const FILTERS = [
  { key: 'todos', label: 'Todos' },
  { key: 'revision', label: 'Revision' },
  { key: 'info_requerida', label: 'Info requerida' },
]

const CAT_FILTERS = [
  { key: 'todas', label: 'Todas' },
  { key: 'transito', label: 'Transito' },
  { key: 'civica', label: 'Civica' },
]

export default function AdminQueue() {
  const { reports } = useReports()
  const [sort, setSort] = useState('nuevos')
  const [filter, setFilter] = useState('todos')
  const [catFilter, setCatFilter] = useState('todas')

  const pool = useMemo(
    () => reports.filter((r) => r.status === 'revision' || r.status === 'info_requerida'),
    [reports],
  )
  const filtered = useMemo(() => {
    let arr = pool
    if (filter !== 'todos') arr = arr.filter((r) => r.status === filter)
    if (catFilter !== 'todas') arr = arr.filter((r) => r.categoria === catFilter)
    return arr
  }, [pool, filter, catFilter])

  const sorted = useMemo(() => {
    const arr = [...filtered]
    if (sort === 'nuevos') arr.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    if (sort === 'antiguos') arr.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
    if (sort === 'prioridad') {
      const w = { critica: 4, alta: 3, media: 2, baja: 1 }
      arr.sort((a, b) => (w[b.prioridad] || 0) - (w[a.prioridad] || 0))
    }
    return arr
  }, [filtered, sort])

  const enRev = reports.filter((r) => r.status === 'revision').length
  const enInfo = reports.filter((r) => r.status === 'info_requerida').length
  const validados = reports.filter((r) => r.status === 'validado').length

  return (
    <div className="px-5 pt-4 pb-6">
      <Label>Panel de revision</Label>
      <h1 className="mt-1 text-[26px] font-bold uppercase tracking-tight leading-tight">
        Cola
      </h1>

      <div className="mt-6 border-2 border-ink divide-x-2 divide-ink grid grid-cols-3">
        <Metric value={enRev} label="Revision" highlight />
        <Metric value={enInfo} label="Info req" />
        <Metric value={validados} label="Validados" />
      </div>

      <div className="mt-5 -mx-5 px-5 overflow-x-auto no-scrollbar">
        <div className="flex min-w-max border-2 border-ink">
          {FILTERS.map((f, i) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={
                'h-9 px-3 text-[10px] uppercase tracking-widest font-semibold ' +
                (i > 0 ? 'border-l-2 border-ink ' : '') +
                (filter === f.key ? 'bg-ink text-paper' : 'bg-paper hover:bg-paper-alt')
              }
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-2 -mx-5 px-5 overflow-x-auto no-scrollbar">
        <div className="flex min-w-max border-2 border-ink">
          {CAT_FILTERS.map((f, i) => (
            <button
              key={f.key}
              onClick={() => setCatFilter(f.key)}
              className={
                'h-9 px-3 text-[10px] uppercase tracking-widest font-semibold ' +
                (i > 0 ? 'border-l-2 border-ink ' : '') +
                (catFilter === f.key ? 'bg-ink text-paper' : 'bg-paper hover:bg-paper-alt')
              }
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <Label>Ordenar</Label>
        <div className="flex border-2 border-ink">
          {SORTS.map((s, i) => (
            <button
              key={s.key}
              onClick={() => setSort(s.key)}
              className={
                'h-8 px-3 text-[10px] uppercase tracking-widest font-semibold ' +
                (i > 0 ? 'border-l-2 border-ink ' : '') +
                (sort === s.key ? 'bg-ink text-paper' : 'bg-paper hover:bg-paper-alt')
              }
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 border-2 border-ink divide-y-2 divide-ink">
        {sorted.map((r) => (
          <QueueItem key={r.id} report={r} />
        ))}
        {sorted.length === 0 && (
          <div className="p-8 text-center text-[13px] text-mute">Sin reportes en cola.</div>
        )}
      </div>

      <AsciiRule className="mt-8" />

      <p className="mt-6 text-[10px] uppercase tracking-[0.16em] text-mute text-center">
        Analisis asistido preliminar · Confirmacion humana obligatoria
      </p>
    </div>
  )
}

function Metric({ value, label, highlight }) {
  return (
    <div className={'p-3 text-center ' + (highlight ? 'bg-signal' : '')}>
      <div className="font-mono text-[28px] font-bold leading-none tabular-nums">{value}</div>
      <div className="text-[10px] uppercase tracking-[0.16em] text-ink mt-1.5">{label}</div>
    </div>
  )
}

function QueueItem({ report }) {
  const ai = report.aiAnalysis || {}
  const flagMismatch = ai.matchesUserPlate === false
  const waitingHours = Math.round(
    (Date.now() - new Date(report.createdAt).getTime()) / 36e5,
  )
  const iaScore = ai.plateConfidence || ai.classificationConfidence || 0

  return (
    <Link
      to={`/admin/reporte/${report.id}`}
      className="block p-3.5 hover:bg-paper-alt transition-none"
    >
      <div className="flex items-start gap-3">
        <div className="w-16 h-16 border-2 border-ink shrink-0 bg-paper-alt overflow-hidden relative">
          {report.evidenceImage && (
            <img
              src={report.evidenceImage}
              alt=""
              className="w-full h-full object-cover"
              loading="lazy"
            />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[12px] font-semibold tracking-wider">
              {report.id}
            </span>
            <StatusPill status={report.status} />
          </div>
          <p className="mt-1 text-[13px] font-semibold leading-tight truncate">
            {report.type}
          </p>
          <div className="mt-1 flex items-center gap-1 text-[11px] text-mute min-w-0">
            <span className="w-3 h-3 shrink-0"><IconMapPin /></span>
            <span className="truncate">
              {report.location?.text || 'Sin ubicacion'}
            </span>
          </div>
          <div className="mt-1.5 flex items-center gap-2 text-[10px] uppercase tracking-widest text-mute flex-wrap">
            <PriorityPill priority={report.prioridad || 'media'} />
            <span className="inline-flex items-center gap-1">
              <span className="w-3 h-3"><IconSparkle /></span>
              IA {Math.round(iaScore * 100)}%
            </span>
            <span className="font-mono">{waitingHours}h en cola</span>
            {flagMismatch && (
              <span className="text-danger font-semibold inline-flex items-center gap-0.5">
                <span className="w-3 h-3"><IconAlert /></span> Placa no coincide
              </span>
            )}
          </div>
        </div>
        <span className="w-4 h-4 text-mute mt-1"><IconChevronRight /></span>
      </div>
    </Link>
  )
}
