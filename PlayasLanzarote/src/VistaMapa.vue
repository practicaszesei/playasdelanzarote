<script setup>
import { ref } from 'vue';
import MapaPlayas from './MapaPlayas.vue';
import PlayasLista from './components/PlayasLista.vue'; 
import { usePlayas } from './composables/usePlayas';

const { playasFiltradas } = usePlayas();
const playaCentrada = ref(null);

const centrarEnMapa = (playa) => {
  playaCentrada.value = playa;
};
</script>

<template>
  <div class="flex flex-col h-screen w-full bg-gray-100 overflow-hidden font-sans">
    <header class="w-full bg-[#2c3e50] text-white p-4 shadow-lg z-10 flex justify-between items-center">
  <h1 class="text-xl font-bold">{{ $t('app.title') }}</h1>
  
  <div class="flex items-center gap-6"> <nav class="flex gap-4">
      <router-link to="/playas" active-class="text-blue-400 border-b">{{ $t('nav.list') }}</router-link>
      <router-link to="/mapa-completo" active-class="text-blue-400 border-b">{{ $t('nav.map') }}</router-link>
      <router-link to="/Estadisticas" active-class="text-blue-400 border-b">{{ $t('nav.stats') }}</router-link>
    </nav>

    <div class="flex bg-slate-700 rounded p-1 shadow-inner">
      <button 
        @click="$i18n.locale = 'es'" 
        :class="{'bg-blue-500': $i18n.locale === 'es'}" 
        class="px-2 py-1 text-xs rounded transition-colors">ES</button>
      <button 
        @click="$i18n.locale = 'en'" 
        :class="{'bg-blue-500': $i18n.locale === 'en'}" 
        class="px-2 py-1 text-xs rounded transition-colors">EN</button>
    </div>
  </div>
</header>

    <div class="flex flex-1 overflow-hidden">
      <PlayasLista 
        :model-value="playaCentrada?.properties?.Nombre" 
        @seleccionar="centrarEnMapa" 
      />

      <main class="flex-1 relative">
        <MapaPlayas :playas="playasFiltradas" :centro-especifico="playaCentrada" />
      </main>
    </div>
  </div>
</template>