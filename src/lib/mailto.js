import { ui } from '../data/site'

/** Monta o link mailto: com assunto e corpo já preenchidos. */
export function buildMailto(to, { name, email, message }) {
  const subject = ui.contact.subject(name)
  const body = `${message}\n\n— ${name} (${email})`
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
