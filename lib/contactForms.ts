// These are public Apps Script deployment URLs, embedded in the static site.
// Keep defaults so GitHub Pages builds also work without local environment files.
export const CONTACT_FORM_ENDPOINT =
  process.env.NEXT_PUBLIC_GOOGLE_WEB_APP_URL?.trim() ||
  'https://script.google.com/macros/s/AKfycbyM_r8F368DURM5BPZliHGh1cx5NSAijtxWpH98MvVuv9vNBnQpuW9HlygUjz4j2zU7/exec'

export const DIAGNOSTIC_NOTE_ENDPOINT =
  process.env.NEXT_PUBLIC_PRICING_SESSION_FORM_URL?.trim() ||
  'https://script.google.com/macros/s/AKfycbxP8yIR5ayqlbKAJW0uuH0YV6oMoulZkBCxd5T8aoa9AF3XlEP5sfUjefJRKnCxIWBL/exec'

export async function submitContactForm(endpoint: string, formData: FormData): Promise<void> {
  const body = new URLSearchParams()
  formData.forEach((value, key) => {
    if (typeof value === 'string') body.append(key, value)
  })

  const controller = new AbortController()
  // The diagnostic backend can wait up to 30 seconds for its spreadsheet lock.
  // Allow time for the save and notification work after that wait.
  const timeout = setTimeout(() => controller.abort(), 60000)

  try {
    // URL-encoded form data is a CORS simple request and matches Apps Script's
    // e.parameter parser. Read its JSON acknowledgement before showing success.
    const response = await fetch(endpoint, {
      method: 'POST',
      mode: 'cors',
      credentials: 'omit',
      body,
      signal: controller.signal,
    })

    if (!response.ok) {
      throw new Error(`Form submission failed (${response.status})`)
    }

    const result: unknown = await response.json()
    if (
      !result ||
      typeof result !== 'object' ||
      !('result' in result) ||
      result.result !== 'success'
    ) {
      throw new Error('The form service did not confirm receipt. Please try again.')
    }
  } finally {
    clearTimeout(timeout)
  }
}
