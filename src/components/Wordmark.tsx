/** "DukaOps", with a small torn receipt for a mark. */
export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 text-2xl font-black tracking-tight ${className}`}>
      <svg viewBox="0 0 24 28" className="h-7 w-6" aria-hidden>
        <path d="M2 1h20v22l-3.3 3-3.4-3-3.3 3-3.3-3-3.4 3L2 23z" fill="#fff" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M7 8h10M7 12h10M7 16h6" stroke="#2340b8" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span>Duka<span className="text-ballpoint">Ops</span></span>
    </span>
  )
}
