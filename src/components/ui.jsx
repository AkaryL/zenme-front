import { forwardRef } from 'react'

export function Button({
  as: Comp = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 font-semibold uppercase tracking-wider ' +
    'border-2 border-ink transition-none select-none ' +
    'focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ' +
    'disabled:opacity-40 disabled:cursor-not-allowed'
  const sizes = {
    sm: 'h-10 px-4 text-[11px]',
    md: 'h-12 px-5 text-[12px]',
    lg: 'h-14 px-6 text-[13px]',
  }
  const variants = {
    primary:
      'bg-ink text-paper hover:bg-ink-2 active:translate-x-[2px] active:translate-y-[2px]',
    signal:
      'bg-signal text-ink hover:bg-signal-2 shadow-[var(--shadow-hard)] hover:shadow-[var(--shadow-hard-sm)] active:shadow-none active:translate-x-[3px] active:translate-y-[3px]',
    secondary:
      'bg-paper text-ink hover:bg-paper-alt',
    ghost:
      'bg-transparent border-transparent text-ink hover:bg-paper-alt',
    danger:
      'bg-danger text-paper hover:opacity-95',
  }
  return (
    <Comp className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...props}>
      {children}
    </Comp>
  )
}

export const TextField = forwardRef(function TextField(
  { label, hint, error, className = '', id, mono, ...props },
  ref,
) {
  const inputId = id || props.name
  return (
    <label htmlFor={inputId} className={`block ${className}`}>
      {label && (
        <span className="block text-[10px] uppercase tracking-[0.14em] font-semibold text-ink mb-1.5">
          {label}
        </span>
      )}
      <input
        ref={ref}
        id={inputId}
        className={
          'w-full h-12 border-2 bg-paper px-3.5 text-[15px] text-ink ' +
          'placeholder:text-mute-2 focus:outline-none focus:bg-white ' +
          (mono ? 'font-mono tracking-wider ' : '') +
          (error ? 'border-danger' : 'border-ink')
        }
        {...props}
      />
      {hint && !error && (
        <span className="block text-[11px] text-mute mt-1.5 uppercase tracking-wider">{hint}</span>
      )}
      {error && (
        <span className="block text-[11px] text-danger mt-1.5 uppercase tracking-wider font-medium">
          {error}
        </span>
      )}
    </label>
  )
})

export function Card({ className = '', children, ...props }) {
  return (
    <div className={'border-2 border-ink bg-paper ' + className} {...props}>
      {children}
    </div>
  )
}

const statusMap = {
  revision:       { label: 'En revision',   cls: 'bg-signal text-ink border-ink' },
  info_requerida: { label: 'Info requerida', cls: 'bg-paper text-ink border-ink' },
  validado:       { label: 'Validado',      cls: 'bg-ink text-paper border-ink' },
  rechazado:      { label: 'Rechazado',     cls: 'bg-danger text-paper border-danger' },
}

export function StatusPill({ status, className = '' }) {
  const s = statusMap[status] || statusMap.revision
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] font-semibold border-2 ${s.cls} ${className}`}
    >
      {s.label}
    </span>
  )
}

export function SectionTitle({ children, action, className = '' }) {
  return (
    <div className={'flex items-end justify-between ' + className}>
      <h2 className="text-[11px] uppercase tracking-[0.18em] font-semibold text-ink">
        {children}
      </h2>
      {action}
    </div>
  )
}

export function Divider({ className = '' }) {
  return <div className={'h-[2px] bg-ink ' + className} />
}

export function AsciiRule({ className = '' }) {
  return <div className={'ascii-rule h-[2px] w-full ' + className} />
}

export function Label({ children, className = '' }) {
  return (
    <span
      className={
        'inline-block text-[10px] uppercase tracking-[0.18em] font-semibold text-mute ' +
        className
      }
    >
      {children}
    </span>
  )
}
