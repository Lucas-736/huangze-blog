// Adapted from https://equk.co.uk/2023/02/02/generating-slug-from-title-in-astro/
// Extended for Chinese / Unicode titles (original regex stripped CJK → empty slug).

import { GENERATE_SLUG_FROM_TITLE } from '../config'

export default function (title: string, staticSlug: string) {
  if (!GENERATE_SLUG_FROM_TITLE) {
    return staticSlug
  }

  const slug = title
    // remove leading & trailing whitespace
    .trim()
    // output lowercase (Latin only; CJK unchanged)
    .toLowerCase()
    // replace spaces
    .replace(/\s+/g, '-')
    // keep letters (incl. CJK), numbers, hyphens — drop other punctuation
    .replace(/[^\p{L}\p{N}-]+/gu, '')
    // collapse multiple hyphens
    .replace(/-+/g, '-')
    // remove leading & trailing separators
    .replace(/^-+|-+$/g, '')

  // Filename-based slug as fallback when title yields nothing useful
  return slug || staticSlug
}
