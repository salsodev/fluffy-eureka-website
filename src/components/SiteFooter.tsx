import { Link } from '@tanstack/react-router'
import { site, whatsappLink } from '@/site.config'
import { Wordmark } from './Wordmark'

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-ink">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Link to="/" aria-label="DukaOps home"><Wordmark /></Link>
          <p className="mt-4 max-w-xs leading-relaxed text-ink/70">Order, delivery and cash tracking for stores that sell on pay on delivery.</p>
        </div>
        <nav aria-label="Pages">
          <ul className="space-y-3">
            <li><Link to="/features" className="text-ink/75 hover:text-ink hover:underline">Features</Link></li>
            <li><Link to="/pricing" className="text-ink/75 hover:text-ink hover:underline">Pricing</Link></li>
            <li><Link to="/about" className="text-ink/75 hover:text-ink hover:underline">About</Link></li>
            <li><Link to="/contact" className="text-ink/75 hover:text-ink hover:underline">Contact</Link></li>
            <li><a href={site.signInUrl} className="text-ink/75 hover:text-ink hover:underline">Sign in</a></li>
          </ul>
        </nav>
        <div>
          <ul className="space-y-3">
            <li><a href={whatsappLink()} target="_blank" rel="noreferrer" className="text-ink/75 hover:text-ink hover:underline">WhatsApp {site.whatsappDisplay}</a></li>
            <li><a href={`mailto:${site.email}`} className="text-ink/75 hover:text-ink hover:underline">{site.email}</a></li>
            <li><Link to="/terms" className="text-ink/75 hover:text-ink hover:underline">Terms</Link></li>
            <li><Link to="/privacy" className="text-ink/75 hover:text-ink hover:underline">Privacy</Link></li>
            <li><Link to="/cookies" className="text-ink/75 hover:text-ink hover:underline">Cookies</Link></li>
          </ul>
        </div>
      </div>
      <p className="mx-auto max-w-6xl px-5 pb-10 text-sm text-ink/60 sm:px-8">© {new Date().getFullYear()} {site.name}</p>
    </footer>
  )
}
