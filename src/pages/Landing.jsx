import { Link } from 'react-router-dom'
import { Button, AsciiRule, Label } from '../components/ui.jsx'

export default function Landing() {
  return (
    <div className="px-5 pt-6 pb-8">
      <div className="flex items-center justify-between">
        <Label>Expediente 001</Label>
        <span className="font-mono text-[11px] text-mute">v0.1</span>
      </div>

      <h1 className="mt-4 text-[42px] leading-[0.95] font-bold tracking-[-0.02em] uppercase">
        Reporta
        <br />
        <span className="inline-block bg-signal px-1.5 -mx-1.5">una infraccion</span>
        <br />
        vial.
      </h1>

      <p className="mt-5 text-[14px] text-ink/80 leading-relaxed max-w-[32ch]">
        Plataforma ciudadana para documentar faltas viales con evidencia verificada.
        Trazabilidad completa. Datos resguardados.
      </p>

      <div className="mt-8 space-y-3">
        <Button as={Link} to="/registro" variant="signal" size="lg" className="w-full">
          Crear cuenta
          <span aria-hidden>→</span>
        </Button>
        <Button as={Link} to="/ingresar" variant="secondary" size="lg" className="w-full">
          Ya tengo cuenta
        </Button>
      </div>

      <AsciiRule className="mt-10" />

      <div className="mt-8">
        <Label>Como funciona</Label>
        <ol className="mt-4 space-y-5">
          <Step n="01" title="Capturas evidencia" desc="Foto de placas y del contexto, guiado paso a paso." />
          <Step n="02" title="Analisis asistido" desc="Reconocimiento y clasificacion previa antes de revision humana." />
          <Step n="03" title="Seguimiento" desc="Folio unico, timeline y estatus de cada reporte." />
        </ol>
      </div>

      <AsciiRule className="mt-10" />

      <p className="mt-6 text-[10px] uppercase tracking-[0.16em] text-mute text-center">
        Uso responsable. Cada reporte queda registrado con identidad para su validacion.
      </p>
    </div>
  )
}

function Step({ n, title, desc }) {
  return (
    <li className="flex gap-4">
      <span className="font-mono text-[13px] font-semibold text-ink pt-0.5">{n}</span>
      <div>
        <p className="text-[15px] font-semibold text-ink leading-tight">{title}</p>
        <p className="text-[13px] text-mute mt-1 leading-relaxed">{desc}</p>
      </div>
    </li>
  )
}
