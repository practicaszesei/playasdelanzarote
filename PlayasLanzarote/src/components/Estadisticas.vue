<template>
  <div class="p-6 bg-grey min-h-full font-sans text-slate-700">
    <h2 class="text-2xl font-bold mb-6 text-slate-800">{{ $t('stats.title') }}</h2>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-2">
      
      <div class="bg-white p-8 shadow-sm border flex flex-col items-center justify-center min-h-[200px]">
        <span class="text-5xl font-black text-black-600">{{ stats.total }}</span>
        <span class="text-xs font-bold text-black-400 uppercase ">{{ $t('stats.total') }}</span>
      </div>

      <div class="bg-white p-8 shadow-sm border md:col-span-2">
        <h3 class="text-sm font-bold mb-6 text-black-500 uppercase">{{ $t('stats.services') }}</h3>
        <div class="grid grid-cols-5 gap-2 text-center">
          <div v-for="(val, key) in stats.servicios" :key="key" class="flex flex-col items-center">
            <span class="text-2xl mb-1">{{ iconosServicios[key] }}</span>
            <span class="text-[12px] font-bold text-black-400 uppercase">{{ $t(`labels.${key}`) }}</span>
            <span class="text-lg font-bold text-black-700">{{ val }}</span>
            <span class="text-[12px] text-black-400">{{ ((val/stats.total)*100).toFixed(2) }}%</span>
          </div>
        </div>
      </div>

      <div class="bg-white p-8 shadow-sm border ">
        <h3 class="text-sm font-bold mb-4 black-500 uppercase">{{ $t('stats.occupancy') }}</h3>
        <div class="space-y-4">
          <div v-for="(val, label) in stats.ocupacion" :key="label">
            <div class="flex justify-between text-xs mb-1">
              <span class="capitalize font-medium">{{ $t(`labels.${label}`) }}</span>
              <span class="font-bold">{{ val }} ({{ ((val/stats.total)*100).toFixed(2) }}%)</span>
            </div>
            <div class="w-full bg-black-400 h-2 overflow-hidden">
              <div class="bg-purple-500 h-full" :style="{ width: (val/stats.total)*100 + '%' }"></div>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-white p-8 shadow-sm border">
        <h3 class="text-sm font-bold mb-4 text-black-500 uppercase">{{ $t('stats.sand') }}</h3>
        <div class="space-y-4">
          <div v-for="(val, label) in stats.arena" :key="label">
            <div class="flex justify-between text-xs mb-1">
              <span class="capitalize font-medium">{{ $t(`labels.${label}`) }}</span>
              <span class="font-bold">{{ val }} ({{ ((val/stats.total)*100).toFixed(2) }}%)</span>
            </div>
            <div class="w-full bg-black-400 h-2 overflow-hidden">
              <div class="bg-red-400 h-full" :style="{ width: (val/stats.total)*100 + '%' }"></div>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-white p-8 shadow-sm border">
        <h3 class="text-sm font-bold mb-4 text-black-500 uppercase">{{ $t('stats.access') }}</h3>
        <div class="space-y-4">
          <div v-for="(val, label) in stats.acceso" :key="label">
            <div class="flex justify-between text-xs mb-1">
              <span class="capitalize font-medium">{{ $t(`labels.${label}`) }}</span>
              <span class="font-bold">{{ val }} ({{ ((val/stats.total)*100).toFixed(2) }}%)</span>
            </div>
            <div class="w-full bg-black-400 h-2 overflow-hidden">
              <div class="bg-yellow-400 h-full" :style="{ width: (val/stats.total)*100 + '%' }"></div>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { usePlayas } from '../composables/usePlayas';
import { useI18n } from 'vue-i18n'; 

const { estadisticas: stats } = usePlayas();
const { t } = useI18n(); 


const iconosServicios = {
  Aseos: '🚾',
  Duchas: '🛀🏻',
  Aparcamiento: '🅿️',
  Autobús: '🚍',
  Papeleras: '🚮'
};
</script>