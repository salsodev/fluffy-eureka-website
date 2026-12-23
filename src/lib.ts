import { clsx } from 'clsx'
import type { ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export const cn = (...inputs: Array<ClassValue>) => twMerge(clsx(inputs))

/** A page's <head>: its title, description and social preview. */
export function pageHead(title: string, description: string, path: string) {
  const fullTitle = path === '/' ? title : `${title} | DukaOps`
  return {
    meta: [
      { title: fullTitle },
      { name: 'description', content: description },
      { property: 'og:title', content: fullTitle },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: `${import.meta.env.VITE_SITE_URL ?? ''}${path}` },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }
}
