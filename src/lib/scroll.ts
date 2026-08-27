/**
 * Scrolls to the element matching an in-page anchor (e.g. `#about`).
 * Falls back to a hash navigation when the target is missing or the
 * selector is invalid, so navigation never becomes a no-op.
 */
export function scrollToSection(href: string) {
  let element: Element | null = null
  try {
    element = document.querySelector(href)
  } catch (error) {
    console.error(`Invalid section selector "${href}"`, error)
  }

  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
    return
  }

  console.warn(`Section "${href}" not found; falling back to hash navigation`)
  if (href.startsWith('#')) {
    window.location.hash = href
  }
}
