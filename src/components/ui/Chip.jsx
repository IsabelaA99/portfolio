export default function Chip({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-line bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-ink/90 ${className}`}
    >
      {children}
    </span>
  )
}
