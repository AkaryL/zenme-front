import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, TextField, Label } from '../components/ui.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', curp: '', email: '', password: '' })
  const [accepted, setAccepted] = useState(false)
  const [error, setError] = useState('')

  const set = (k) => (e) => {
    if (error) setError('')
    setForm((f) => ({ ...f, [k]: e.target.value }))
  }

  const submit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email.includes('@') || form.password.length < 6) {
      setError('Completa los campos requeridos.')
      return
    }
    if (!accepted) {
      setError('Debes aceptar los terminos.')
      return
    }
    register(form)
    navigate('/inicio', { replace: true })
  }

  return (
    <div className="px-5 pt-2 pb-8">
      <Label>Alta ciudadana</Label>
      <h1 className="mt-2 text-[32px] leading-[0.95] font-bold uppercase tracking-tight">
        Crear cuenta
      </h1>
      <p className="mt-3 text-[13px] text-mute leading-relaxed">
        Tus datos se usan unicamente para validar los reportes.
      </p>

      <form onSubmit={submit} className="mt-7 space-y-5">
        <TextField
          label="Nombre completo"
          name="name"
          autoComplete="name"
          placeholder="Nombre y apellidos"
          value={form.name}
          onChange={set('name')}
        />
        <TextField
          label="CURP"
          name="curp"
          mono
          placeholder="XXXX000000XXXXXX00"
          value={form.curp}
          onChange={set('curp')}
          hint="Opcional en esta etapa"
        />
        <TextField
          label="Correo"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="tu@correo.com"
          value={form.email}
          onChange={set('email')}
        />
        <TextField
          label="Contrasena"
          name="password"
          type="password"
          autoComplete="new-password"
          placeholder="Minimo 6 caracteres"
          value={form.password}
          onChange={set('password')}
          error={error || undefined}
        />

        <label className="flex items-start gap-3 pt-1">
          <input
            type="checkbox"
            checked={accepted}
            onChange={(e) => {
              if (error) setError('')
              setAccepted(e.target.checked)
            }}
            className="mt-0.5 w-5 h-5 accent-ink border-2 border-ink"
          />
          <span className="text-[12px] text-mute leading-relaxed">
            Acepto los terminos de uso y confirmo que la informacion sera veridica.
          </span>
        </label>

        <Button type="submit" variant="signal" size="lg" className="w-full">
          Crear cuenta
          <span aria-hidden>→</span>
        </Button>
      </form>

      <p className="mt-6 text-center text-[12px] text-mute uppercase tracking-widest">
        Ya tienes cuenta?{' '}
        <Link to="/ingresar" className="text-ink font-semibold underline underline-offset-4">
          Ingresar
        </Link>
      </p>
    </div>
  )
}
