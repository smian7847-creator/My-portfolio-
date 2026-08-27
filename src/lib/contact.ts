export type ContactMessage = {
  name: string
  email: string
  message: string
}

/** How the message left the browser, so the UI can tell the visitor what happened. */
export type ContactDelivery = 'endpoint' | 'mail-client'

const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT

const CONTACT_EMAIL = 'saeedmian074@gmail.com'

function openMailClient({ name, email, message }: ContactMessage) {
  const subject = `Portfolio enquiry from ${name}`
  const body = `${message}\n\n—\n${name} <${email}>`
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`
}

/**
 * Delivers a contact message. Throws when delivery fails so callers can show
 * the failure instead of reporting a success that never happened.
 */
export async function sendContactMessage(
  message: ContactMessage,
): Promise<ContactDelivery> {
  if (!endpoint) {
    openMailClient(message)
    return 'mail-client'
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(message),
  })

  if (!response.ok) {
    throw new Error(
      `The contact service rejected the message (HTTP ${response.status}).`,
    )
  }

  return 'endpoint'
}
