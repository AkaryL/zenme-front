export function Logo({ className = '', variant = 'dark' }) {
  const color = variant === 'dark' ? 'text-ink' : 'text-paper'
  return (
    <div className={`inline-flex items-baseline gap-1.5 ${color} ${className}`}>
      <span className="text-[19px] font-bold tracking-tight leading-none">ZENME</span>
      <span className="w-6 h-[2px] bg-current mb-1" />
    </div>
  )
}
