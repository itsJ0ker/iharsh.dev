/**
 * Routing helpers separating hash routes (#/, #/resume) from in-page section IDs (#projects).
 */

export const VALID_ROUTES = new Set(['/', '/resume'])

/**
 * Returns true if the given href represents a hash route (starts with "#/")
 * rather than an in-page section anchor (e.g. "#projects").
 */
export function isRouteHash(href) {
  return typeof href === 'string' && href.startsWith('#/')
}

/**
 * Returns true if the given href is a safe in-page section anchor ID (e.g. "#projects")
 * and NOT a hash route like "#/" or "#/resume".
 */
export function isSectionAnchor(href) {
  if (typeof href !== 'string') return false
  if (!href.startsWith('#') || href.startsWith('#/')) return false
  const id = href.slice(1)
  return /^[A-Za-z][A-Za-z0-9_-]*$/.test(id)
}

/**
 * Extracts the bare section ID from a section anchor href, or null if invalid.
 */
export function getSectionId(href) {
  return isSectionAnchor(href) ? href.slice(1) : null
}

/**
 * Normalizes window.location.hash into a known route ('/' or '/resume').
 */
export function parseRoute(hash) {
  if (!hash || hash === '#' || hash === '#/') return '/'
  if (hash === '#/resume') return '/resume'
  return '/'
}
