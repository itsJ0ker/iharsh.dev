/**
 * Validation and configuration helpers for the Web3Forms contact form.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PLACEHOLDER_KEYS = new Set([
  '',
  'YOUR_ACCESS_KEY_HERE',
  'your_web3forms_access_key_here',
  'placeholder',
])

export function getWeb3FormsKey(rawKey) {
  const key = typeof rawKey === 'string' ? rawKey.trim() : ''
  if (!key || PLACEHOLDER_KEYS.has(key)) return null
  return key
}

export function validateContactForm({ name, email, message }) {
  const errors = {}
  const trimmedName = (name || '').trim()
  const trimmedEmail = (email || '').trim()
  const trimmedMessage = (message || '').trim()

  if (!trimmedName) {
    errors.name = 'Please enter your name.'
  } else if (trimmedName.length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_RE.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!trimmedMessage) {
    errors.message = 'Please enter a message.'
  } else if (trimmedMessage.length < 10) {
    errors.message = 'Message must be at least 10 characters.'
  }

  return errors
}
