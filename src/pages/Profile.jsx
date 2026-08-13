import { useNavigate } from 'react-router-dom'
import { Button, Label } from '../components/ui.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { IconChevronRight, IconShield, IconUser, IconAlert } from '../components/Icons.jsx'

export default function Profile() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  const handleSignOut = () => {
    signOut()
    navigate('/', { replace: true })
  }

  return (
    <div className="px-5 pt-2 pb-8">
      <Label>Cuenta</Label>
      <h1 className="mt-1 text-[26px] font-bold uppercase tracking-tight leading-tight">
        Perfil
      </h1>

      <div className="mt-6 border-2 border-ink p-4 flex items-center gap-4">
        <div className="w-14 h-14 border-2 border-ink bg-signal grid place-items-center">
          <span className="w-7 h-7"><IconUser /></span>
        </div>
        <div className="min-w-0">
          <p className="text-[16px] font-semibold truncate">{user?.name || 'Ciudadano'}</p>
          <p className="text-[12px] font-mono text-mute truncate">{user?.email}</p>
        </div>
      </div>

      <div className="mt-6">
        <Label>Configuracion</Label>
        <div className="mt-2 border-2 border-ink divide-y-2 divide-ink">
          <Row icon={IconUser} label="Datos personales" />
          <Row icon={IconShield} label="Privacidad y seguridad" />
          <Row icon={IconAlert} label="Notificaciones" />
        </div>
      </div>

      <div className="mt-6">
        <Label>Legal</Label>
        <div className="mt-2 border-2 border-ink divide-y-2 divide-ink">
          <Row label="Terminos de uso" />
          <Row label="Aviso de privacidad" />
          <Row label="Version 0.1.0" muted />
        </div>
      </div>

      <Button
        variant="secondary"
        size="lg"
        className="mt-8 w-full text-danger border-danger"
        onClick={handleSignOut}
      >
        Cerrar sesion
      </Button>
    </div>
  )
}

function Row({ icon: Icon, label, muted }) {
  return (
    <div className="flex items-center gap-3 p-4">
      {Icon && (
        <div className="w-9 h-9 border-2 border-ink bg-paper-alt grid place-items-center">
          <span className="w-5 h-5"><Icon /></span>
        </div>
      )}
      <span
        className={
          'flex-1 text-[13.5px] ' +
          (muted ? 'text-mute uppercase tracking-widest font-mono' : 'text-ink')
        }
      >
        {label}
      </span>
      {!muted && <span className="w-4 h-4 text-mute"><IconChevronRight /></span>}
    </div>
  )
}
