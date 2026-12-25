export default function SectionLabel({ children, className = "" }) {
  return (
    <p className={`flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] ${className}`}>
      <span aria-hidden="true" className="block h-px w-7 bg-current" />
      {children}
    </p>
  )
}
