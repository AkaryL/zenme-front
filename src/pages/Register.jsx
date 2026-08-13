import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, TextField, Label } from '../components/ui.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { ESTADOS_MX, LADAS } from '../lib/estados.js'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [anonymous, setAnonymous] = useState(false)
  const [form, setForm] = useState({
    name: '',
    curp: '',
    email: '',
    lada: '+52',
    phone: '',
    state: 'JAL',
    password: '',
    passwordConfirm: '',
  })
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false)
  const [error, setError] = useState('')

  const set = (k) => (e) => {
    if (error) setError('')
    setForm((f) => ({ ...f, [k]: e.target.value }))
  }

  const submit = (e) => {
    e.preventDefault()
    if (!form.email.includes('@')) return setError('Correo invalido.')
    if (form.password.length < 6)
      return setError('La contrasena debe tener minimo 6 caracteres.')
    if (form.password !== form.passwordConfirm)
      return setError('Las contrasenas no coinciden.')
    if (!anonymous) {
      if (!form.name.trim()) return setError('Ingresa tu nombre.')
      if (form.phone.replace(/\D/g, '').length < 10)
        return setError('El telefono debe tener 10 digitos.')
    }
    if (!acceptedTerms || !acceptedPrivacy)
      return setError('Acepta terminos y aviso de privacidad.')

    register({
      anonymous,
      name: form.name,
      email: form.email,
      phone: anonymous ? null : `${form.lada} ${form.phone}`,
      state: anonymous ? null : form.state,
      curp: anonymous ? null : form.curp,
    })
    navigate('/inicio', { replace: true })
  }

  return (
    <div className="px-5 pt-2 pb-8">
      <Label>Alta ciudadana</Label>
      <h1 className="mt-2 text-[32px] leading-[0.95] font-bold uppercase tracking-tight">
        Crear cuenta
      </h1>
      <p className="mt-3 text-[13px] text-mute leading-relaxed">
        Tus datos se usan para validar reportes y notificarte del seguimiento.
      </p>

      <div className="mt-6 border-2 border-ink">
        <button
          type="button"
          onClick={() => setAnonymous((a) => !a)}
          className={
            'w-full flex items-center gap-3 p-3 text-left transition-none ' +
            (anonymous ? 'bg-signal' : 'bg-paper hover:bg-paper-alt')
          }
        >
          <span
            className={
              'w-5 h-5 border-2 border-ink shrink-0 grid place-items-center ' +
              (anonymous ? 'bg-ink text-paper' : 'bg-paper')
            }
          >
            {anonymous ? '×' : ''}
          </span>
          <div className="flex-1">
            <p className="text-[13px] font-semibold uppercase tracking-widest">
              Registro anonimo
            </p>
            <p className="text-[11px] text-mute mt-0.5">
              Solo correo. No compartes nombre ni telefono.
            </p>
          </div>
        </button>
      </div>

      <form onSubmit={submit} className="mt-6 space-y-5">
        {!anonymous && (
          <TextField
            label="Nombre completo"
            name="name"
            autoComplete="name"
            placeholder="Nombre y apellidos"
            value={form.name}
            onChange={set('name')}
          />
        )}

        <TextField
          label="Correo electronico"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="tu@correo.com"
          value={form.email}
          onChange={set('email')}
          hint={anonymous ? 'Solo se usa para notificarte' : undefined}
        />

        {!anonymous && (
          <>
            <div>
              <Label>Telefono movil</Label>
              <div className="mt-1.5 grid grid-cols-[2fr_5fr] gap-2">
                <select
                  value={form.lada}
                  onChange={set('lada')}
                  className="h-12 border-2 border-ink bg-paper px-2 text-[14px] focus:outline-none focus:bg-white appearance-none"
                >
                  {LADAS.map((l) => (
                    <option key={l.code} value={l.code}>
                      {l.code}
                    </option>
                  ))}
                </select>
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="10 digitos"
                  value={form.phone}
                  onChange={set('phone')}
                  className="h-12 border-2 border-ink bg-paper px-3.5 text-[15px] focus:outline-none focus:bg-white font-mono tracking-wider"
                />
              </div>
            </div>

            <div>
              <Label>Estado de residencia</Label>
              <select
                value={form.state}
                onChange={set('state')}
                className="mt-1.5 w-full h-12 border-2 border-ink bg-paper px-3 text-[15px] focus:outline-none focus:bg-white appearance-none"
              >
                {ESTADOS_MX.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.label}
                  </option>
                ))}
              </select>
            </div>

            <TextField
              label="CURP (opcional)"
              name="curp"
              mono
              placeholder="XXXX000000XXXXXX00"
              value={form.curp}
              onChange={set('curp')}
              hint="Se solicitara si el reporte procede a sancion"
            />
          </>
        )}

        <TextField
          label="Contrasena"
          name="password"
          type="password"
          autoComplete="new-password"
          placeholder="Minimo 6 caracteres"
          value={form.password}
          onChange={set('password')}
        />

        <TextField
          label="Confirmar contrasena"
          name="passwordConfirm"
          type="password"
          autoComplete="new-password"
          placeholder="Repite la contrasena"
          value={form.passwordConfirm}
          onChange={set('passwordConfirm')}
          error={error || undefined}
        />

        <div className="space-y-2.5 pt-1">
          <Checkbox
            checked={acceptedTerms}
            onChange={(v) => {
              if (error) setError('')
              setAcceptedTerms(v)
            }}
          >
            Acepto los <a className="underline">terminos de uso</a> y confirmo que
            la informacion sera veridica.
          </Checkbox>
          <Checkbox
            checked={acceptedPrivacy}
            onChange={(v) => {
              if (error) setError('')
              setAcceptedPrivacy(v)
            }}
          >
            He leido el <a className="underline">aviso de privacidad</a> sobre el
            tratamiento de mis datos personales.
          </Checkbox>
        </div>

        <Button type="submit" variant="signal" size="lg" className="w-full">
          {anonymous ? 'Crear cuenta anonima' : 'Crear cuenta'}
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

function Checkbox({ checked, onChange, children }) {
  return (
    <label className="flex items-start gap-3">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 w-5 h-5 accent-ink border-2 border-ink shrink-0"
      />
      <span className="text-[12px] text-mute leading-relaxed">{children}</span>
    </label>
  )
}
