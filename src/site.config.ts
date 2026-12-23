/**
 * Everything about DukaOps the website states as fact, in one place.
 *
 * REPLACE BEFORE LAUNCH: every value marked "placeholder" below is made up
 * so the pages can be built. Put the real ones in before the site goes live.
 */
const env = import.meta.env

const appUrl = (env.VITE_APP_URL as string | undefined)?.replace(/\/$/, '') ?? 'http://localhost:3000'

export const site = {
  name: 'DukaOps',
  /** This website's own address (for social previews and the sitemap). */
  url: (env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') ?? 'http://localhost:3100',

  /** The app: where stores sign up and sign in. */
  appUrl,
  signUpUrl: `${appUrl}/auth/register`,
  signInUrl: `${appUrl}/auth/login`,

  // ---- placeholders: replace before launch ----
  /** WhatsApp number, international format, digits only after the +. */
  whatsapp: '+2348000000000', // placeholder
  whatsappDisplay: '+234 800 000 0000', // placeholder
  email: 'hello@example.com', // placeholder
  /** The company behind DukaOps, as on the Terms and Privacy pages. */
  businessName: '[Business name]', // placeholder
  businessAddress: '[Business address, city, Nigeria]', // placeholder
  /** How soon you reply, shown on the Contact page. */
  replyTime: 'within a working day', // placeholder
  /** When the legal pages were last reviewed. */
  legalUpdated: '[Date]', // placeholder
} as const

/** A WhatsApp chat with a message already typed. */
export const whatsappLink = (message = 'Hi DukaOps, I sell online and want to know more about the pilot.') =>
  `https://wa.me/${site.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
