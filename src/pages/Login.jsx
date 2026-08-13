import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, TextField, Label, AsciiRule } from '../components/ui.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const { signIn, signInAsAdmin } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const onChange = (setter) => (e) => {
    if (error) setError('')
    setter(e.target.value)
  }

  const submit = (e) => {
    e.preventDefault()
    if (!email.includes('@') || password.length < 4) {
      setError('Verifica correo y contrasena.')
      return
    }
    signIn({ email })
    navigate('/inicio', { replace: true })
  }

  const useDemo = () => {
    setEmail('javier@zenme.mx')
    setPassword('demo1234')
    setError('')
  }

  const enterAsAdmin = () => {
    signInAsAdmin()
    navigate('/admin', { replace: true })
  }

  return (
    <div className="px-5 pt-2 pb-8">
      <Label>Bienvenido a</Label>
      <h1 className="mt-1 text-[40px] leading-[0.9] font-bold uppercase tracking-tight">
        Zenme
      </h1>
      <p className="mt-3 text-[13px] text-mute leading-relaxed max-w-[34ch]">
        Plataforma ciudadana para reportar infracciones viales con evidencia verificada.
      </p>

      <AsciiRule className="mt-6" />

      <div className="mt-6 flex items-baseline justify-between">
        <Label>Acceso</Label>
        <span className="text-[10px] uppercase tracking-widest text-mute">Ingresar</span>
      </div>

      <form onSubmit={submit} className="mt-5 space-y-5">
        <TextField
          label="Correo"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="tu@correo.com"
          value={email}
          onChange={onChange(setEmail)}
        />
        <TextField
          label="Contrasena"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="********"
          value={password}
          onChange={onChange(setPassword)}
          error={error || undefined}
        />

        <div className="flex justify-end -mt-2">
          <button type="button" className="text-[11px] uppercase tracking-widest text-mute hover:text-ink">
            Olvide mi contrasena
          </button>
        </div>

        <Button type="submit" variant="signal" size="lg" className="w-full">
          Ingresar
          <span aria-hidden>→</span>
        </Button>
      </form>

      <AsciiRule className="mt-10" />

      <div className="mt-6 border-2 border-ink bg-paper-alt">
        <div className="p-3 flex items-start gap-3">
          <span className="font-mono text-[10px] font-semibold uppercase bg-ink text-paper px-1.5 py-0.5">
            Demo
          </span>
          <div className="flex-1">
            <p className="text-[12px] text-ink">
              Sin backend todavia. Usa cualquier correo con <span className="font-mono">@</span> y 4+ caracteres.
            </p>
            <button
              type="button"
              onClick={useDemo}
              className="mt-2 text-[11px] uppercase tracking-widest font-semibold text-ink underline underline-offset-4 hover:text-mute"
            >
              Rellenar credenciales demo
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={enterAsAdmin}
          className="w-full border-t-2 border-ink bg-ink text-paper h-11 text-[11px] uppercase tracking-[0.16em] font-semibold hover:bg-ink-2 flex items-center justify-center gap-2"
        >
          Entrar como revisor (admin)
          <span aria-hidden>→</span>
        </button>
      </div>

      <p className="mt-6 text-center text-[12px] text-mute uppercase tracking-widest">
        No tienes cuenta?{' '}
        <Link to="/registro" className="text-ink font-semibold underline underline-offset-4">
          Crear cuenta
        </Link>
      </p>
    </div>
  )
}
