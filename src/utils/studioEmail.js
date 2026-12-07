// Letters to the studio's e-mail through Web3Forms (https://web3forms.com): a free service that
// receives the message and forwards it to the e-mail the key was created for. The site itself has no server.
//
// The access key comes from the file `.env.local` (VITE_WEB3FORMS_KEY=...). Web3Forms says the key may be
// public: it only allows sending messages to that one e-mail. Without a key the contact form
// falls back to opening the visitor's e-mail app (see ContactForm), and bookings are saved without a letter.
const ENDPOINT = 'https://api.web3forms.com/submit'
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY

export const CAN_SEND_FROM_SITE = Boolean(ACCESS_KEY)

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Sends one letter: `fields` become the lines of the letter ({ 'Ім’я': 'Олена', … }).
 * Returns true when the service confirms it was accepted; throws when it was not.
 */
export async function sendStudioEmail(subject, fields, replyTo = '') {
  const payload = { access_key: ACCESS_KEY, subject, from_name: 'Сайт ÉLAN BEAUTY', ...fields }
  // An e-mail address lets the studio answer with a simple «Reply»
  if (EMAIL_PATTERN.test(replyTo)) payload.replyto = replyTo

  // Sent as ordinary form data (like a plain HTML form): the browser then needs no extra permission
  // request before sending, which Web3Forms does not answer
  const body = new FormData()
  Object.entries(payload).forEach(([field, value]) => body.append(field, value))
  const response = await fetch(ENDPOINT, { method: 'POST', headers: { Accept: 'application/json' }, body })
  const result = await response.json().catch(() => ({}))
  if (!response.ok || !result.success) throw new Error(result.message || `Web3Forms: ${response.status}`)
  return true
}

/** The «Маєте запитання?» form. */
export function sendContactMessage({ name, contact, message }) {
  return sendStudioEmail(
    `Запитання з сайту від ${name.trim()}`,
    { name: name.trim(), 'Телефон або e-mail': contact.trim(), message: message.trim() },
    contact.trim(),
  )
}
