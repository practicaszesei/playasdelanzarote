<template>
  <div>
    <div class="relative w-full h-64 rounded-xl overflow-hidden border border-gray-800">
      <!-- mapa estatico -->
      <MapaPlayas 
        v-if="playa"
        :playas="[playa]" 
        :playaSeleccionada="playa"
        :sinInteraccion="true"
        :zoomInicial="9"
        :centroInicial="[29.0, -13.6]"
        :deshabilitarZoom="true"
        altura="100%"
        :mostrarTodas="false"
      />
      <!-- hover ver en mapa -->
      <div class="absolute inset-0 bg-black/60 backdrop-blur-sm opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center cursor-pointer z-20" @click="irAlMapa">
        <button class="px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/30 rounded-lg text-white font-bold uppercase tracking-wide transition-all duration-300 hover:scale-110 shadow-lg pointer-events-none">
          {{ $t('map.viewOnMap') }}
        </button>
      </div>
      <!-- boton street view -->
      <button @click="abrirStreetView" class="absolute top-3 right-3 flex items-center gap-2 bg-white/10 backdrop-blur-md hover:bg-white/30 text-white text-sm font-bold py-2 px-4 rounded-lg transition-all duration-300 border border-white/20 z-30 shadow-lg">
        <img src="https://www.google.com/images/branding/product/ico/maps15_bnuw3a_32dp.ico" class="w-5 h-5">
        <span class="uppercase tracking-wide">{{ $t('map.streetView') }}</span>
      </button>
    </div>
    <p class="text-xs text-gray-500 mt-2 text-center uppercase tracking-wide">{{ $t('map.hoverHint') }}</p>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import MapaPlayas from './MapaPlayas.vue'

const props = defineProps({ playa: Object })
const router = useRouter()
const { t } = useI18n()

const irAlMapa = () => router.push(`/mapa_playas/${encodeURIComponent(props.playa.Nombre)}`)
const abrirStreetView = () => {
  if(!props.playa?.geometry?.coordinates) return
  const [lng,lat] = props.playa.geometry.coordinates
  window.open(`https://www.google.com/maps?q=&layer=c&cbll=${lat},${lng}`,'_blank')
}
</script>