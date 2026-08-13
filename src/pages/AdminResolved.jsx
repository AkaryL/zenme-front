import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Label, StatusPill } from '../components/ui.jsx'
import { useReports } from '../context/ReportsContext.jsx'
import { IconMapPin } from '../components/Icons.jsx'

const FILTERS = [
  { key: 'todos', label: 'Todos' },
  { key: 'validado', label: 'Validados' },
  { key: 'rechazado', label: 'Rechazados' },
]

export default function AdminResolved() {
  const { reports } = useReports()
  const [filter, setFilter] = useState('todos')

  const resolved = useMemo(
    () => reports.filter((r) => r.status !== 'revision'),
    [reports],
  )
  const filtered = useMemo(
    () =>
      filter === 'todos'
        ? resolved
        : resolved.filter((r) => r.status === filter),
    [resolved, filter],
  )

  return (
    <div className="px-5 pt-2 pb-6">
      <Label>Historial de revision</Label>
      <h1 className="mt-1 text-[26px] font-bold uppercase tracking-tight leading-tight">
        Resueltos
      </h1>

      <div className="mt-5 -mx-5 px-5 overflow-x-auto no-scrollbar">
        <div className="flex min-w-max border-2 border-ink">
          {FILTERS.map((f, i) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={
                'h-10 px-4 text-[11px] uppercase tracking-widest font-semibold ' +
                (i > 0 ? 'border-l-2 border-ink ' : '') +
                (filter === f.key ? 'bg-ink text-paper' : 'bg-paper hover:bg-paper-alt')
              }
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 border-2 border-ink divide-y-2 divide-ink">
        {filtered.map((r) => (
          <Link
            key={r.id}
            to={`/admin/reporte/${r.id}`}
            className="block p-4 hover:bg-paper-alt transition-none"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[12px] font-semibold tracking-wider">{r.id}</span>
              <StatusPill status={r.status} />
            </div>
            <p className="mt-2 text-[14px] font-semibold leading-tight">{r.type}</p>
            <div className="mt-2 flex items-center justify-between">
              <div className="flex items-center gap-1 text-[12px] text-mute min-w-0">
                <span className="w-3.5 h-3.5 shrink-0"><IconMapPin /></span>
                <span className="truncate">{r.location?.text || 'Sin ubicacion'}</span>
              </div>
              <span className="text-[11px] font-mono text-mute shrink-0 ml-3">
                {formatDate(r.resolvedAt || r.createdAt)}
              </span>
            </div>
          </Link>
        ))}
        {filtered.length === 0 && (
          <div className="p-8 text-center text-[13px] text-mute">
            Sin registros en esta categoria.
          </div>
        )}
      </div>
    </div>
  )
}

function formatDate(iso) {
  return new Date(iso)
    .toLocaleDateString('es-MX', { day: '2-digit', month: 'short' })
    .toUpperCase()
}
