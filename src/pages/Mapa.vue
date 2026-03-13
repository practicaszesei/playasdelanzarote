<template>
  <div class="h-screen flex flex-col">
    <Nav @toggle-sidebar="sidebarAbierto = !sidebarAbierto" />
    <div class="flex flex-1 overflow-hidden">
      <!-- sidebar -->
      <Sidebar v-if="sidebarAbierto" @close="sidebarAbierto = false">
        <div class="p-5 border-b border-gray-800">
          <div class="flex items-center space-x-2 mb-4"><div class="w-1 h-5 bg-gray-400 rounded-full"></div><h2 class="text-gray-300 font-medium uppercase tracking-wider text-xs">{{ $t('explorer.title') }}</h2></div>
          <PlayaSearch v-model="search" />
          <!-- contador resultados -->
          <div class="text-left mt-2 mb-1">
            <span class="text-xs text-gray-500 uppercase tracking-wider">{{ $t('counter.label', { count: filteredPlayas.length, total: playas.length }) }}</span>
          </div>
          <PlayaFilters :servicios="filtrosServicios" :ocupacion="ocupacion" :tiposArena="tiposArena" :accesos="accesos" :show="showFilters" @toggle="showFilters = !showFilters" @update:ocupacion="ocupacion=$event" @update:tiposArena="tiposArena=$event" @update:accesos="accesos=$event" />
        </div>
        <div v-if="cargando" class="flex-1 flex items-center justify-center"><p class="text-gray-400 uppercase text-sm">{{ $t('explorer.loading') }}</p></div>
        <PlayaList v-else :playas="filteredPlayas" :selectedId="selectedPlaya?.OBJECTID" :searchText="search" @select="seleccionarPlaya" />
      </Sidebar>
      <!-- mapa -->
      <div :class="sidebarAbierto ? 'flex-1' : 'w-full'" class="relative">
        <div v-if="cargando" class="absolute inset-0 flex items-center justify-center bg-gray-900/80 z-10"><p class="text-gray-400 uppercase text-lg">{{ $t('explorer.loading') }}</p></div>
        <MapaPlayas :playas="filteredPlayas" :playaSeleccionada="selectedPlaya" :centrarEnPlayas="true" :deshabilitarZoom="false" altura="100%" :mostrarTodas="true" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Nav from '../components/Nav.vue'
import Sidebar from '../components/Sidebar.vue'
import MapaPlayas from '../components/MapaPlayas.vue'
import PlayaSearch from '../components/PlayaSearch.vue'
import PlayaFilters from '../components/PlayaFilters.vue'
import PlayaList from '../components/PlayaList.vue'
import PlayaCounter from '../components/PlayaCounter.vue'
import { usePlayas } from '../composables/usePlayas.js'

const route = useRoute(), router = useRouter()
const { playas, filtrar, cargando } = usePlayas()

// estado
const sidebarAbierto = ref(true)
const selectedPlaya = ref(null)
const search = ref('')
const showFilters = ref(false)

// filtros
const filtrosServicios = ref([
  { key:'Aseos', labelKey:'filters.services.toilets', checked:false },
  { key:'Duchas', labelKey:'filters.services.showers', checked:false },
  { key:'Aparcamien', labelKey:'filters.services.parking', checked:false },
  { key:'Autobús', labelKey:'filters.services.bus', checked:false },
  { key:'Papelera', labelKey:'filters.services.bins', checked:false }
])

const ocupacion = ref('')

// tipos de arena
const tiposArena = ref([
  { value: 'Dorada', labelKey: 'filters.sandTypes.golden', checked:false },
  { value: 'Blanca', labelKey: 'filters.sandTypes.white', checked:false },
  { value: 'Oscura', labelKey: 'filters.sandTypes.dark', checked:false }
])

// formas de acceso
const accesos = ref([
  { value: 'A pie fácil', labelKey: 'filters.accessTypes.walkEasy', checked:false },
  { value: 'A pie difícil', labelKey: 'filters.accessTypes.walkHard', checked:false },
  { value: 'Coche', labelKey: 'filters.accessTypes.car', checked:false },
  { value: 'Barco', labelKey: 'filters.accessTypes.boat', checked:false }
])

// playas filtradas
const filteredPlayas = computed(() => {
  if(!playas.value.length) return []
  const sa = filtrosServicios.value.filter(f=>f.checked)
  const ta = tiposArena.value.filter(t=>t.checked).map(t=>t.value)
  const aa = accesos.value.filter(a=>a.checked).map(a=>a.value)
  return filtrar(playas.value, search.value, sa, ocupacion.value, ta, aa)
})

onMounted(() => {
  const param = route.params.playa
  if(param) selectedPlaya.value = playas.value.find(p=>p.Nombre === decodeURIComponent(param))
})

const seleccionarPlaya = p => { selectedPlaya.value = p; router.push(`/mapa_playas/${encodeURIComponent(p.Nombre)}`) }
</script>