import { createI18n } from 'vue-i18n'
import { messages } from './messages'

const getStartingLocale = () => {
  if (typeof window !== 'undefined') {
    const stored = window.localStorage.getItem('locale')
    if (stored && messages[stored]) return stored

    const browser = window.navigator?.language?.split('-')?.[0]
    if (browser && messages[browser]) return browser
  }
  return 'es'
}

const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale: getStartingLocale(),
  fallbackLocale: 'es',
  messages
})

export const availableLocales = Object.keys(messages)

export const setLocale = locale => {
  if (!messages[locale]) return
  i18n.global.locale.value = locale
  if (typeof window !== 'undefined') {
    window.localStorage.setItem('locale', locale)
  }
}

export default i18n
