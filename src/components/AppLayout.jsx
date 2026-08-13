import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { IconHome, IconList, IconUser, IconChevronLeft, IconCheck } from './Icons.jsx'
import { Logo } from './Logo.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useReports } from '../context/ReportsContext.jsx'

const hideTabsOn = ['/reportar', '/ingresar', '/registro']

export default function AppLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const { isAuthenticated, isAdmin } = useAuth()
  const showTabs =
    isAuthenticated && !hideTabsOn.some((p) => location.pathname.startsWith(p))
  const isRoot = ['/', '/inicio', '/admin'].includes(location.pathname)

  return (
    <div className="min-h-screen bg-paper flex justify-center">
      <div className="w-full max-w-md relative bg-paper min-h-screen flex flex-col border-x-2 border-ink/10">
        <TopBar isRoot={isRoot} isAdmin={isAdmin} onBack={() => navigate(-1)} />
        <main className={'flex-1 ' + (showTabs ? 'pb-20' : 'pb-6')}>
          <Outlet />
        </main>
        {showTabs && (isAdmin ? <AdminTabBar /> : <CitizenTabBar />)}
      </div>
    </div>
  )
}

function TopBar({ isRoot, isAdmin, onBack }) {
  return (
    <header className="sticky top-0 z-30 bg-paper border-b-2 border-ink">
      <div className="h-14 px-4 flex items-center justify-between">
        {isRoot ? (
          <div className="flex items-center gap-2">
            <Logo />
            {isAdmin && (
              <span className="text-[9px] uppercase tracking-[0.16em] font-semibold bg-ink text-paper px-1.5 py-0.5 border-2 border-ink">
                Admin
              </span>
            )}
          </div>
        ) : (
          <button
            onClick={onBack}
            aria-label="Regresar"
            className="w-10 h-10 -ml-2 grid place-items-center text-ink hover:bg-paper-alt"
          >
            <span className="w-5 h-5"><IconChevronLeft /></span>
          </button>
        )}
        <div className="text-[10px] uppercase tracking-[0.2em] font-semibold text-mute">
          {isAdmin ? 'Panel de revision' : 'Plataforma ciudadana'}
        </div>
      </div>
    </header>
  )
}

function CitizenTabBar() {
  const { reports } = useReports()
  const needsResponse = reports.filter((r) => r.status === 'info_requerida').length
  const tabs = [
    { to: '/inicio', label: 'Inicio', icon: IconHome },
    { to: '/historial', label: 'Historial', icon: IconList, badge: needsResponse },
    { to: '/perfil', label: 'Perfil', icon: IconUser },
  ]
  return <BottomBar tabs={tabs} />
}

function AdminTabBar() {
  const { reports } = useReports()
  const pending = reports.filter(
    (r) => r.status === 'revision' || r.status === 'info_requerida',
  ).length
  const tabs = [
    { to: '/admin', label: 'Cola', icon: IconHome, badge: pending },
    { to: '/admin/resueltos', label: 'Resueltos', icon: IconCheck },
    { to: '/perfil', label: 'Perfil', icon: IconUser },
  ]
  return <BottomBar tabs={tabs} />
}

function BottomBar({ tabs }) {
  return (
    <nav className="fixed bottom-0 inset-x-0 flex justify-center">
      <div className="w-full max-w-md bg-paper border-t-2 border-ink">
        <div className="grid grid-cols-3 h-16">
          {tabs.map((t, i) => (
            <NavLink
              key={t.to}
              to={t.to}
              end={t.to === '/admin'}
              className={({ isActive }) =>
                'relative flex flex-col items-center justify-center gap-1 text-[10px] uppercase tracking-[0.14em] font-semibold ' +
                (i > 0 ? 'border-l-2 border-ink ' : '') +
                (isActive ? 'bg-signal text-ink' : 'text-ink hover:bg-paper-alt')
              }
            >
              <span className="w-5 h-5"><t.icon /></span>
              {t.label}
              {t.badge > 0 && (
                <span className="absolute top-1.5 right-3 min-w-[18px] h-[18px] px-1 grid place-items-center bg-ink text-paper text-[10px] font-mono font-semibold border-2 border-ink">
                  {t.badge}
                </span>
              )}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  )
}
