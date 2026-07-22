const STORAGE_KEY = 'cookieConsent'

export function getConsent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function saveConsent(analitica) {
  const consentimiento = {
    necesarias: true,
    analitica,
    fecha: new Date().toISOString(),
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(consentimiento))
  return consentimiento
}

export function borrarConsent() {
  localStorage.removeItem(STORAGE_KEY)
}
