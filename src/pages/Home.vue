<template>
  <div class="min-h-screen flex items-center justify-center p-6">
    <div class="flex flex-col items-center w-full max-w-6xl">
      <h1 class="text-5xl md:text-7xl font-bold text-white mb-3 uppercase tracking-wider text-center">{{ $t('home.headline') }}</h1>
      <p class="text-base md:text-lg text-gray-500 max-w-lg text-center mb-12 uppercase tracking-wide">{{ $t('home.subheadline') }}</p>
      <!-- botones -->
      <div class="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-2xl">
        <router-link to="/playas" class="w-full sm:w-auto">
          <button class="relative w-full sm:w-auto px-8 py-4 overflow-hidden rounded-xl bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 uppercase tracking-wide text-white font-medium text-base flex items-center justify-center space-x-2 group">
            <span class="absolute inset-0 bg-linear-to-r from-white/0 via-white/10 to-white/0 translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-white relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span class="relative z-10">{{ $t('home.list') }}</span>
          </button>
        </router-link>
        <router-link to="/mapa_playas" class="w-full sm:w-auto">
          <button class="relative w-full sm:w-auto px-8 py-4 overflow-hidden rounded-xl bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 uppercase tracking-wide text-white font-medium text-base flex items-center justify-center space-x-2 group">
            <span class="absolute inset-0 bg-linear-to-r from-white/0 via-white/10 to-white/0 translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-white relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
            <span class="relative z-10">{{ $t('home.map') }}</span>
          </button>
        </router-link>
        <router-link to="/estadisticas" class="w-full sm:w-auto">
          <button class="relative w-full sm:w-auto px-8 py-4 overflow-hidden rounded-xl bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 uppercase tracking-wide text-white font-medium text-base flex items-center justify-center space-x-2 group">
            <span class="absolute inset-0 bg-linear-to-r from-white/0 via-white/10 to-white/0 translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-white relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <span class="relative z-10">{{ $t('home.stats') }}</span>
          </button>
        </router-link>
      </div>

      <div class="flex items-center justify-center mt-8">
        <div class="flex bg-white/10 backdrop-blur-md border border-white/20 rounded-full overflow-hidden shadow-sm">
          <button
            v-for="lang in locales"
            :key="lang"
            type="button"
            class="px-4 py-2 text-lg transition flex items-center justify-center"
            :class="lang === locale ? 'bg-white/20 text-white' : 'text-gray-200 hover:text-white'"
            :aria-label="labels[lang]"
            @click="changeLocale(lang)"
          >
            <span aria-hidden="true">{{ flags[lang] }}</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { availableLocales, setLocale } from '../i18n'

const { locale } = useI18n()
const locales = availableLocales
const flags = { es: '🇪🇸', en: '🇬🇧' }
const labels = { es: 'Español', en: 'English' }

const changeLocale = lang => {
  if (lang === locale.value) return
  setLocale(lang)
}
</script>