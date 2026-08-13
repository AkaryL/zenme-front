import { Link } from 'react-router-dom'
import { AsciiRule, Label, SectionTitle, StatusPill } from '../components/ui.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useReports } from '../context/ReportsContext.jsx'
import { IconMapPin, IconPlus } from '../components/Icons.jsx'

export default function Home() {
  const { user } = useAuth()
  const { reports } = useReports()

  const counts = reports.reduce(
    (acc, r) => ((acc[r.status] = (acc[r.status] || 0) + 1), acc),
    { revision: 0, validado: 0, rechazado: 0 },
  )

  return (
    <div className="px-5 pt-4 pb-6">
      <Label>Hola</Label>
      <h1 className="mt-1 text-[26px] font-bold uppercase tracking-tight leading-tight">
        {user?.name || 'Ciudadano'}
      </h1>

      <Link
        to="/reportar"
        className="mt-6 block border-2 border-ink bg-signal p-5 hover:bg-signal-2 transition-none active:translate-x-[2px] active:translate-y-[2px]"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <Label>Accion principal</Label>
            <p className="mt-2 text-[22px] font-bold uppercase leading-[0.95] tracking-tight">
              Levantar
              <br />
              reporte
            </p>
          </div>
          <div className="w-14 h-14 border-2 border-ink bg-ink text-signal grid place-items-center">
            <span className="w-7 h-7"><IconPlus /></span>
          </div>
        </div>
      </Link>

      <div className="mt-6 border-2 border-ink divide-x-2 divide-ink grid grid-cols-3">
        <Metric value={counts.revision} label="Revision" />
        <Metric value={counts.validado} label="Validados" />
        <Metric value={counts.rechazado} label="Rechazados" />
      </div>

      <AsciiRule className="mt-8" />

      <SectionTitle
        className="mt-6 mb-3"
        action={
          <Link to="/historial" className="text-[11px] uppercase tracking-widest text-mute hover:text-ink">
            Ver todo →
          </Link>
        }
      >
        Actividad reciente
      </SectionTitle>

      <div className="border-2 border-ink divide-y-2 divide-ink">
        {reports.slice(0, 4).map((r) => (
          <RecentItem key={r.id} report={r} />
        ))}
        {reports.length === 0 && (
          <div className="p-6 text-center text-[13px] text-mute">
            Aun no has levantado reportes.
          </div>
        )}
      </div>

      <div className="mt-8 border-2 border-ink p-4 bg-paper-alt">
        <Label>Aviso</Label>
        <p className="mt-2 text-[13px] leading-relaxed">
          Manten una distancia segura al fotografiar. Nunca obstruyas la via publica ni
          confrontes al conductor.
        </p>
      </div>
    </div>
  )
}

function Metric({ value, label }) {
  return (
    <div className="p-3 text-center">
      <div className="font-mono text-[28px] font-bold leading-none tabular-nums">{value}</div>
      <div className="text-[10px] uppercase tracking-[0.16em] text-mute mt-1.5">{label}</div>
    </div>
  )
}

function RecentItem({ report }) {
  return (
    <Link to={`/reporte/${report.id}`} className="block p-3.5 hover:bg-paper-alt transition-none">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[12px] font-semibold tracking-wider">{report.id}</span>
        <StatusPill status={report.status} />
      </div>
      <p className="mt-2 text-[14px] font-semibold leading-tight">{report.type}</p>
      <div className="mt-1.5 flex items-center gap-1 text-[12px] text-mute">
        <span className="w-3.5 h-3.5"><IconMapPin /></span>
        <span className="truncate">{report.location?.text || 'Sin ubicacion'}</span>
      </div>
    </Link>
  )
}
