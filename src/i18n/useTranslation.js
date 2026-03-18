import { useAppStore } from '../store/appStore'
import en from './locales/en.json'
import ar from './locales/ar.json'

const locales = { en, ar }

function getNestedValue(obj, path) {
  return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : null), obj)
}

export function useTranslation() {
  const language = useAppStore((s) => s.language)
  const locale = locales[language] || locales.en

  const t = (key, fallback = '') => {
    const value = getNestedValue(locale, key)
    if (value !== null) return value
    // Fallback to English
    const enValue = getNestedValue(locales.en, key)
    return enValue !== null ? enValue : fallback || key
  }

  const isRTL = language === 'ar'

  return { t, language, isRTL }
}
