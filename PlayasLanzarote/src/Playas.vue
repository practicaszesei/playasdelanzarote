<template>
  <div class="flex flex-col h-screen w-full bg-gray-100 overflow-hidden font-sans">
    <header class="w-full bg-[#2c3e50] text-white p-4 shadow-lg z-10 flex justify-between items-center">
      <h1 class="text-xl font-bold">{{ $t('app.title') }}</h1>
      
      <div class="flex items-center gap-6"> 
        <nav class="flex gap-4">
          <router-link to="/playas" active-class="text-blue-400 border-b">{{ $t('nav.list') }}</router-link>
          <router-link to="/mapa-completo" active-class="text-blue-400 border-b">{{ $t('nav.map') }}</router-link>
          <router-link to="/Estadisticas" active-class="text-blue-400 border-b">{{ $t('nav.stats') }}</router-link>
        </nav>

        <div class="flex bg-slate-700 rounded p-1 shadow-inner">
          <button 
            @click="$i18n.locale = 'es'" 
            :class="{'bg-blue-500': $i18n.locale === 'es'}" 
            class="px-2 py-1 text-xs rounded transition-colors uppercase font-bold">ES</button>
          <button 
            @click="$i18n.locale = 'en'" 
            :class="{'bg-blue-500': $i18n.locale === 'en'}" 
            class="px-2 py-1 text-xs rounded transition-colors uppercase font-bold">EN</button>
        </div>
      </div>
    </header>

    <div class="flex flex-1 overflow-hidden">
      <PlayasLista 
        :model-value="route.params.playa" 
        @seleccionar="(p) => $router.push(`/playas/${p.properties.Nombre}`)" 
      />

      <main class="flex-1 p-6 overflow-y-auto bg-gray-100">
        <div v-if="playasStore.playaSeleccionada.value" 
             :key="route.params.playa" 
             class="max-w-4xl mx-auto animate-fade-in">
          
          <div class="bg-white p-8 rounded-2xl shadow-xl border-t-8 border-blue-600">
             <h2 class="text-4xl font-black text-blue-900 mb-6 uppercase italic border-b-4 border-blue-500 pb-2">
               {{ playasStore.playaSeleccionada.value.properties.Nombre }}
             </h2>

             <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div class="p-4 bg-blue-50 rounded-lg border border-blue-100">
                 <p class="text-xs font-bold text-blue-400 uppercase">{{ $t('details.municipality') }}</p>
                 <p class="text-lg font-medium text-gray-700">{{ playasStore.playaSeleccionada.value.properties.Término_M }}</p>
               </div>

               <div class="p-4 bg-blue-50 rounded-lg border border-blue-100">
                 <p class="text-xs font-bold text-blue-400 uppercase">{{ $t('stats.sand') }}</p>
                 <p class="text-lg font-medium text-gray-700">
                   {{ $t(`labels.${playasStore.playaSeleccionada.value.properties.Tipo_de_ar}`) }}
                 </p>
               </div>

               <div class="p-4 bg-blue-50 rounded-lg border border-blue-100">
                 <p class="text-xs font-bold text-blue-400 uppercase">{{ $t('details.dimensions') }}</p>
                 <p class="text-lg font-medium text-gray-700">
                    {{ playasStore.playaSeleccionada.value.properties.Longitud }}{{ $t('units.meters') }} x {{ playasStore.playaSeleccionada.value.properties.Anchura }}{{ $t('units.meters') }}
                 </p>
               </div>

               <div class="p-4 bg-blue-50 rounded-lg border border-blue-100">
                 <p class="text-xs font-bold text-blue-400 uppercase">{{ $t('stats.occupancy') }}</p>
                 <p class="text-lg font-medium text-gray-700">
                   {{ $t(`labels.${playasStore.playaSeleccionada.value.properties.Grado_ocup}`) }}
                 </p>
               </div>

               <div class="md:col-span-2 p-4 bg-blue-50 rounded-lg border border-blue-100">
                 <p class="text-xs font-bold text-blue-400 uppercase">{{ $t('details.description') }}</p>
                 <p class="text-sm text-gray-700 leading-relaxed">
                   {{ playasStore.playaSeleccionada.value.properties.Descripci || $t('details.noDescription') }}
                 </p>
               </div>

               <div class="md:col-span-2 p-4 bg-blue-50 rounded-lg border border-blue-200">
                 <p class="text-xs font-bold text-blue-400 uppercase mb-3">{{ $t('stats.services') }}</p>
                 <div class="flex flex-wrap gap-4">
                    <span v-for="serv in ['Aseos', 'Duchas', 'Autobús', 'Aparcamien', 'Papelera']" :key="serv"
                          class="flex items-center gap-2 text-sm"
                          :class="playasStore.playaSeleccionada.value.properties[serv] === 'Sí' ? 'text-green-600' : 'text-gray-300 line-through'">
                      <span v-if="playasStore.playaSeleccionada.value.properties[serv] === 'Sí'">✓</span> 
                      <span v-else>✕</span>
                      {{ $t(`labels.${serv === 'Aparcamien' ? 'Aparcamiento' : (serv === 'Papelera' ? 'Papeleras' : serv)}`) }}
                    </span>
                 </div>
               </div>

               <div class="p-4 bg-blue-50 rounded-lg border border-red-100">
                 <p class="text-xs font-bold text-red-400 uppercase">{{ $t('details.hospital') }}</p>
                 <p class="text-sm font-medium text-red-800">{{ playasStore.playaSeleccionada.value.properties.Hospital || $t('labels. ') }}</p>
               </div>

               <div class="p-4 bg-blue-50 rounded-lg border border-green-100">
                 <p class="text-xs font-bold text-green-400 uppercase">{{ $t('details.accessForm') }}</p>
                 <p class="text-sm font-medium text-green-800">
                   {{ $t(`labels.${playasStore.playaSeleccionada.value.properties.Forma_de_a}`) }}
                 </p>
               </div>

             </div>
          </div>
        </div>

        <div v-else class="h-full flex flex-col items-center justify-center text-gray-400">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 mb-4 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p class="text-xl font-light italic">{{ $t('details.selectPlaya') }}</p>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router';
import { usePlayas } from './composables/usePlayas';
import PlayasLista from './components/PlayasLista.vue';

const route = useRoute();
const playasStore = usePlayas();
</script>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.3s ease-in-out;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(5px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>