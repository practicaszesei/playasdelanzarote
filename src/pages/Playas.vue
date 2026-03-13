<template>
  <div class="h-screen flex flex-col">
    <Nav @toggle-sidebar="sidebarAbierto = !sidebarAbierto" />
    <div class="flex flex-1 overflow-hidden">
      <!-- sidebar -->
      <Sidebar v-if="sidebarAbierto" @close="sidebarAbierto = false">
        <div class="p-5 border-b border-gray-800">
          <div class="flex items-center space-x-2 mb-4"><div class="w-1 h-5 bg-gray-400 rounded-full"></div><h2 class="text-gray-300 font-medium uppercase tracking-wider text-xs">{{ $t('explorer.title') }}</h2></div>
          <PlayaSearch v-model="search" />
          <!-- contador pequeño justo debajo del buscador a la izquierda -->
          <div class="text-left mt-2 mb-1">
            <span class="text-xs text-gray-500 uppercase tracking-wider">{{ $t('counter.label', { count: filteredPlayas.length, total: playas.length }) }}</span>
          </div>
          <PlayaFilters :servicios="filtrosServicios" :ocupacion="ocupacion" :tiposArena="tiposArena" :accesos="accesos" :show="showFilters" @toggle="showFilters = !showFilters" @update:ocupacion="ocupacion=$event" @update:tiposArena="tiposArena=$event" @update:accesos="accesos=$event" />
        </div>
        <div v-if="cargando" class="flex-1 flex items-center justify-center"><p class="text-gray-400 uppercase text-sm">{{ $t('explorer.loading') }}</p></div>
        <PlayaList v-else :playas="filteredPlayas" :selectedId="selectedPlaya?.OBJECTID" :searchText="search" @select="seleccionarPlaya" />
      </Sidebar>
      <!-- contenido derecha -->
      <div :class="sidebarAbierto ? 'flex-1' : 'w-full'" class="p-6 overflow-y-auto">
        <div v-if="cargando" class="h-full flex items-center justify-center"><p class="text-gray-400 uppercase text-lg">{{ $t('explorer.loading') }}</p></div>
        <Carrusel v-else-if="!selectedPlaya" class="h-full" />
        <div v-else class="max-w-4xl mx-auto">
          <div class="flex justify-end mb-4"><button @click="cerrarDetalle" class="p-2 rounded-full bg-gray-800/80 backdrop-blur-sm hover:bg-gray-700 transition"><svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg></button></div>
          <!-- titulo y tags -->
          <div class="mb-6">
            <h1 class="text-4xl font-bold text-white mb-2 uppercase">{{ selectedPlaya.Nombre }}</h1>
            <div class="flex flex-wrap gap-2">
              <span v-if="selectedPlaya.Término_M" class="flex items-center text-xs bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full border border-gray-700"><svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 mr-1.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg><span class="text-white font-medium">{{ selectedPlaya.Término_M }}</span></span>  
              <span v-if="selectedPlaya.Longitud" class="flex items-center text-xs bg-white/5 backdrop-blur-sm px-3 py-1 rounded-full border border-gray-700"><svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 mr-1.5 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5" /></svg><span class="text-gray-300">{{ selectedPlaya.Longitud }}</span></span>
            </div>
          </div>
          <!-- caracteristicas y servicios -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div class="bg-gray-900/60 backdrop-blur-md rounded-xl p-5 border border-gray-800">
              <h2 class="text-sm font-medium text-white mb-3 flex items-center uppercase tracking-wide"><svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>{{ $t('details.characteristics') }}</h2>
              <div class="space-y-2 text-sm">
                <div class="flex justify-between"><span class="text-gray-500">{{ $t('details.longitude') }}:</span><span class="text-white">{{ selectedPlaya.Longitud || $t('details.notAvailable') }}</span></div>
                <div class="flex justify-between"><span class="text-gray-500">{{ $t('details.width') }}:</span><span class="text-white">{{ selectedPlaya.Anchura || $t('details.notAvailable') }}</span></div>
                <div class="flex justify-between"><span class="text-gray-500">{{ $t('details.composition') }}:</span><span class="text-white">{{ fmtValue(selectedPlaya.Composici, 'composition') }}</span></div>
                <div class="flex justify-between"><span class="text-gray-500">{{ $t('details.sandType') }}:</span><span class="text-white">{{ fmtValue(selectedPlaya.Tipo_de_ar, 'sand') }}</span></div>
                <div v-if="selectedPlaya.Condicione" class="flex justify-between"><span class="text-gray-500">{{ $t('details.conditions') }}:</span><span class="text-white">{{ fmtValue(selectedPlaya.Condicione, 'conditions') }}</span></div>
                <div v-if="selectedPlaya.Grado_ocup" class="flex justify-between"><span class="text-gray-500">{{ $t('details.occupancy') }}:</span><span class="text-white">{{ fmtValue(selectedPlaya.Grado_ocup, 'occupancy') }}</span></div>
                <div v-if="selectedPlaya.Forma_de_a" class="flex justify-between"><span class="text-gray-500">{{ $t('details.access') }}:</span><span class="text-white">{{ fmtValue(selectedPlaya.Forma_de_a, 'access') }}</span></div>
              </div>
            </div>
            <div class="bg-gray-900/60 backdrop-blur-md rounded-xl p-5 border border-gray-800">
              <h2 class="text-sm font-medium text-white mb-3 flex items-center uppercase tracking-wide"><svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" /></svg>{{ $t('details.services') }}</h2>
              <div class="grid grid-cols-2 gap-3">
                <div v-for="s in serviciosLista" :key="s.key" class="flex items-center">
                  <svg v-if="selectedPlaya[s.key]==='Sí'" class="h-4 w-4 mr-2 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" /></svg>
                  <svg v-else class="h-4 w-4 mr-2 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                  <span :class="selectedPlaya[s.key]==='Sí' ? 'text-gray-300' : 'text-gray-600'">{{ $t(s.labelKey) }}</span>
                </div>
              </div>
            </div>
          </div>
          <!-- descripcion -->
          <div v-if="selectedPlaya.Descripci" class="bg-gray-900/60 backdrop-blur-md rounded-xl p-5 border border-gray-800 mb-6">
            <h2 class="text-sm font-medium text-white mb-2 flex items-center uppercase tracking-wide"><svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h7" /></svg>{{ $t('details.description') }}</h2>
            <p class="text-gray-300 text-sm leading-relaxed">{{ descripcionTraducida }}</p>
          </div>
          <!-- imagen -->
          <div class="w-full rounded-xl overflow-hidden border border-gray-800 shadow-lg mb-6">
            <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80" class="w-full h-64 object-cover">
          </div>
        <!-- mapa detalle texto debajo -->
        <div class="mb-6">
        <MapaDetalle :playa="selectedPlaya" />
        </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import Nav from '../components/Nav.vue'
import Sidebar from '../components/Sidebar.vue'
import Carrusel from '../components/Carrusel.vue'
import MapaDetalle from '../components/MapaDetalle.vue'
import PlayaSearch from '../components/PlayaSearch.vue'
import PlayaFilters from '../components/PlayaFilters.vue'
import PlayaList from '../components/PlayaList.vue'
import PlayaCounter from '../components/PlayaCounter.vue'
import { usePlayas } from '../composables/usePlayas.js'

const route = useRoute(), router = useRouter()
const { t, tm, locale } = useI18n()
const { playas, filtrar, cargando } = usePlayas()

// estados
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

const serviciosLista = [
  { key:'Aseos', labelKey:'details.serviceLabels.toilets' },
  { key:'Duchas', labelKey:'details.serviceLabels.showers' },
  { key:'Aparcamien', labelKey:'details.serviceLabels.parking' },
  { key:'Autobús', labelKey:'details.serviceLabels.bus' },
  { key:'Papelera', labelKey:'details.serviceLabels.bins' },
  { key:'Acceso_dis', labelKey:'details.serviceLabels.accessible' }
]

const valueAtoms = computed(() => tm('data.valueAtoms') || {})

const fmtValue = (val, type) => {
  if (!val) return t('details.notAvailable')
  const atoms = valueAtoms.value[type] || {}
  const lowerAtoms = Object.fromEntries(Object.entries(atoms).map(([k, v]) => [k.toLowerCase(), v]))
  const parts = String(val).split('/').map(p => p.trim()).filter(Boolean)
  const mappedParts = parts.map(p => atoms[p] || lowerAtoms[p.toLowerCase()] || p)
  return mappedParts.join(' / ')
}

const descripcionTraducida = computed(() => {
  const desc = selectedPlaya.value?.Descripci
  if (!desc) return ''
  const slug = (selectedPlaya.value.Nombre || '').toLowerCase().replace(/[^a-z0-9]+/gi, '-').replace(/^-+|-+$/g, '')
  const key = `data.descriptions.${slug}`
  const translated = t(key)
  if (translated !== key) return translated
  return desc
})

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

const seleccionarPlaya = p => { selectedPlaya.value = p; router.push(`/playas/${encodeURIComponent(p.Nombre)}`) }
const cerrarDetalle = () => { selectedPlaya.value = null; router.push('/playas') }
</script>