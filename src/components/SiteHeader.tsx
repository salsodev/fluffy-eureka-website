import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from '@tanstack/react-router'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import { JOBS } from '@/jobs'
import { cn } from '@/lib'
import { site } from '@/site.config'
import { Photo } from './Photo'
import { Wordmark } from './Wordmark'

const LINKS = [
  { label: 'Pricing', to: '/pricing' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
] as const

const item = 'flex h-10 items-center rounded-lg px-4 text-base transition-colors'

/**
 * A bar that floats over the top of the page. It takes no space of its own
 * (h-0), so each page's first panel runs up behind it.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [jobs, setJobs] = useState(false)
  const [moved, setMoved] = useState(false)
  const bar = useRef<HTMLDivElement>(null)
  const jobsButton = useRef<HTMLButtonElement>(null)
  const { pathname, hash } = useLocation()
  const close = () => { setOpen(false); setJobs(false) }

  useEffect(close, [pathname, hash])
  useEffect(() => {
    const read = () => setMoved(window.scrollY > 24)
    read()
    window.addEventListener('scroll', read, { passive: true })
    return () => window.removeEventListener('scroll', read)
  }, [])
  useEffect(() => {
    if (!open && !jobs) return
    const outside = (event: PointerEvent) => { if (event.target instanceof Node && !bar.current?.contains(event.target)) close() }
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') { if (jobs) jobsButton.current?.focus(); close() } }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape) }
  }, [open, jobs])

  return (
    <header className="sticky top-0 z-40 h-0 px-6 sm:px-9">
      <div ref={bar} className={cn('relative mx-auto max-w-[80rem] rounded-2xl bg-white ring-1 ring-ink/8 transition-[translate,box-shadow] duration-300 ease-out-soft', moved ? 'translate-y-3' : 'translate-y-6 sm:translate-y-9', moved || open || jobs ? 'shadow-[0_24px_50px_-24px_rgb(23_20_47/0.45)]' : '')}>
        <div className="grid h-16 grid-cols-[1fr_auto] items-center pr-3 pl-4 lg:grid-cols-[1fr_auto_1fr]">
          <Link to="/" aria-label="DukaOps home" className="justify-self-start"><Wordmark /></Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            <button ref={jobsButton} type="button" aria-expanded={jobs} aria-controls="jobs-menu" onClick={() => setJobs(!jobs)} className={cn(item, 'gap-1.5', jobs || pathname.startsWith('/features') ? 'bg-fog font-semibold text-ink' : 'text-soft hover:bg-fog hover:text-ink')}>
              Features<ChevronDown className={cn('h-4 w-4 transition-transform duration-200', jobs && 'rotate-180')} aria-hidden />
            </button>
            {LINKS.map((link) => <Link key={link.to} to={link.to} className={item} inactiveProps={{ className: 'text-soft hover:bg-fog hover:text-ink' }} activeProps={{ className: 'bg-fog font-semibold text-ink', 'aria-current': 'page' }}>{link.label}</Link>)}
          </nav>

          <div className="hidden items-center gap-2 justify-self-end lg:flex">
            <a href={site.signInUrl} className={cn(item, 'font-medium hover:bg-fog')}>Sign in</a>
            <a href={site.signUpUrl} className="flex h-11 items-center rounded-xl bg-cobalt px-5 text-base font-semibold text-white transition-colors hover:bg-cobalt-dark">Create your store</a>
          </div>

          <button type="button" className="flex h-11 w-11 items-center justify-center rounded-xl bg-fog lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="site-menu" aria-label={open ? 'Close the menu' : 'Open the menu'}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {jobs && (
          <div id="jobs-menu" className="absolute inset-x-0 top-full mt-2 hidden animate-rise grid-cols-[1fr_19rem] gap-3 rounded-3xl bg-white p-3 shadow-[0_40px_80px_-30px_rgb(23_20_47/0.5)] ring-1 ring-ink/8 [animation-duration:250ms] lg:grid">
            <ul className="grid grid-cols-2 content-start gap-1 p-2">
              {JOBS.map((job) => (
                <li key={job.id}><Link to="/features" hash={job.id} onClick={close} className="group flex items-center gap-4 rounded-2xl p-3 transition-colors hover:bg-fog">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky text-cobalt transition-colors group-hover:bg-cobalt group-hover:text-white"><job.icon className="h-5 w-5" aria-hidden /></span>
                  <span className="leading-snug"><span className="block font-semibold">{job.name}</span><span className="block text-[0.9375rem] text-soft">{job.text}</span></span>
                </Link></li>
              ))}
            </ul>
            <Link to="/features" onClick={close} className="on-dark group relative min-h-80 overflow-hidden rounded-2xl text-white">
              <Photo name="pack" alt="" sizes="19rem" className="absolute inset-0 transition-transform duration-700 ease-out-soft group-hover:scale-105" />
              <span className="absolute inset-0 bg-linear-to-t from-ink/90 to-transparent to-70%" />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5"><span className="font-display text-2xl leading-tight font-bold">Try every part of it</span><ArrowRight className="mb-1 h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden /></span>
            </Link>
          </div>
        )}

        {open && (
          <nav id="site-menu" className="max-h-[calc(100dvh-7rem)] animate-rise overflow-y-auto px-3 pb-3 [animation-duration:250ms] lg:hidden" aria-label="Main">
            <ul className="border-t border-line pt-3">
              {[{ label: 'Features', to: '/features' } as const, ...LINKS].map((link) => <li key={link.to}><Link to={link.to} onClick={close} className="block rounded-xl px-3 py-3 font-display text-2xl font-bold" activeProps={{ className: 'bg-fog text-cobalt', 'aria-current': 'page' }}>{link.label}</Link></li>)}
            </ul>
            <div className="mt-3 grid grid-cols-[1fr_1.6fr] gap-2 whitespace-nowrap">
              <a href={site.signInUrl} className="flex h-13 items-center justify-center rounded-xl border-2 border-line font-semibold">Sign in</a>
              <a href={site.signUpUrl} className="flex h-13 items-center justify-center rounded-xl bg-cobalt font-semibold text-white">Create your store</a>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
