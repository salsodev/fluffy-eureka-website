import { useEffect, useState } from 'react'
import { Link, useLocation } from '@tanstack/react-router'
import { Menu, X } from 'lucide-react'
import { site } from '@/site.config'
import { Wordmark } from './Wordmark'

const LINKS = [
  { label: 'Features', to: '/features' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
] as const

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur">
      <div className="wrap flex h-18 items-center gap-10">
        <Link to="/" aria-label="DukaOps home"><Wordmark /></Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
          {LINKS.map((link) => (
            <Link key={link.to} to={link.to} className="text-base" inactiveProps={{ className: 'text-soft hover:text-ink' }} activeProps={{ className: 'font-semibold text-ink', 'aria-current': 'page' }}>{link.label}</Link>
          ))}
        </nav>

        <div className="ml-auto hidden items-center gap-6 md:flex">
          <a href={site.signInUrl} className="text-base font-medium hover:text-cobalt">Sign in</a>
          <a href={site.signUpUrl} className="inline-flex h-11 items-center rounded-full bg-ink px-5 text-base font-semibold text-white transition-colors hover:bg-cobalt">Create your store</a>
        </div>

        <button type="button" className="-mr-2 ml-auto rounded-md p-2 md:hidden" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="site-menu" aria-label={open ? 'Close the menu' : 'Open the menu'}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav id="site-menu" className="wrap animate-rise pt-2 pb-6 [animation-duration:300ms] md:hidden" aria-label="Main">
          {LINKS.map((link) => (
            <Link key={link.to} to={link.to} className="block border-b border-line py-4 font-display text-2xl font-semibold">{link.label}</Link>
          ))}
          <a href={site.signInUrl} className="block border-b border-line py-4 font-display text-2xl font-semibold">Sign in</a>
          <a href={site.signUpUrl} className="mt-5 flex h-14 items-center justify-center rounded-full bg-cobalt text-lg font-semibold text-white">Create your store</a>
        </nav>
      )}
    </header>
  )
}
