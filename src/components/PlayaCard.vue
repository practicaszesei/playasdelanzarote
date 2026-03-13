<template>
  <div class="flex items-start space-x-3 w-full h-full">
    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mt-0.5 text-gray-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
      <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
    <div class="flex-1">
      <div class="font-medium text-white uppercase text-xs tracking-wide">{{ playa.Nombre }}</div>
      <div class="flex items-center text-xs text-gray-500 mt-0.5">
        <span>{{ playa.Término_M || $t('card.noMunicipality') }}</span>
        <span class="mx-1 text-gray-700">•</span>
        <span>{{ playa.Longitud || $t('card.noLength') }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

useI18n()
defineProps({ playa: Object })
</script>