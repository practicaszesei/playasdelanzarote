<template>
  <!-- nav-->
  <nav v-if="$route.path !== '/'" 
    class="flex items-center h-20 px-8 bg-gray-900/80 backdrop-blur-md border-b border-gray-800 w-full">
    <div class="relative w-full flex items-center">
      <div class="flex items-center space-x-2">
        <router-link to="/" class="p-2 rounded hover:bg-gray-800 transition text-gray-300 hover:text-white">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
        </router-link>
        <router-link to="/playas" class="p-2 rounded hover:bg-gray-800 transition text-gray-300 hover:text-white">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </router-link>
        <router-link to="/mapa_playas" class="p-2 rounded hover:bg-gray-800 transition text-gray-300 hover:text-white">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
          </svg>
        </router-link>
        <router-link to="/estadisticas" class="p-2 rounded hover:bg-gray-800 transition text-gray-300 hover:text-white">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </router-link>
      </div>
      <div class="flex-1 flex justify-center">
        <router-link to="/" class="flex items-center space-x-3 cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /> 
          </svg>
          <span class="text-2xl font-semibold text-white tracking-wide">{{ $t('brand') }}</span>
        </router-link>
      </div>
      <div class="w-32 flex justify-end">
        <div class="flex bg-gray-800/80 border border-gray-700 rounded-full overflow-hidden shadow-sm">
          <button
            v-for="lang in locales"
            :key="lang"
            type="button"
            class="px-3 py-1.5 text-sm transition flex items-center justify-center"
            :class="lang === locale ? 'bg-white/20 text-white' : 'text-gray-300 hover:text-white'"
            :aria-label="labels[lang]"
            @click="changeLocale(lang)"
          >
            <span aria-hidden="true">{{ flags[lang] }}</span>
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { availableLocales, setLocale } from '../i18n'

const $route = useRoute()
const { locale } = useI18n()
const locales = availableLocales
const flags = { es: '🇪🇸', en: '🇬🇧' }
const labels = { es: 'Español', en: 'English' }

const changeLocale = lang => {
  if (lang === locale.value) return
  setLocale(lang)
}
</script>