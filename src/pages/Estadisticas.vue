<template>
  <div class="min-h-screen flex flex-col">
    <Nav />
    <div class="flex-1 p-8 overflow-y-auto">
      <div class="max-w-4xl mx-auto">
        <h1 class="text-4xl font-bold text-white mb-8 uppercase tracking-wider text-center">{{ $t('statsPage.title') }}</h1>
        
        <!-- total playas -->
        <div class="text-center mb-12">
          <span class="text-7xl font-bold text-blue-400">{{ totalPlayas }}</span>
          <p class="text-xl text-gray-400 uppercase tracking-wider mt-2">{{ $t('statsPage.totalLabel') }}</p>
        </div>

        <!-- grid  -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <!-- servicios -->
          <div class="bg-gray-900/60 backdrop-blur-md rounded-xl p-6 border border-gray-800">
            <h2 class="text-lg font-medium text-white mb-4 flex items-center uppercase tracking-wide">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              {{ $t('statsPage.services') }}
            </h2>
            <div class="space-y-3">
              <div v-for="s in serviciosOrdenados" :key="s.key" class="flex justify-between items-center">
                <span class="text-gray-400">{{ $t(s.labelKey) }}</span>
                <div class="flex items-center space-x-3">
                  <span class="text-white font-bold">{{ s.cantidad }}</span>
                  <span class="text-gray-500 text-sm w-12 text-right">{{ s.porcentaje }}%</span>
                </div>
              </div>
            </div>
          </div>

          <!-- niveles ocupación -->
          <div class="bg-gray-900/60 backdrop-blur-md rounded-xl p-6 border border-gray-800">
            <h2 class="text-lg font-medium text-white mb-4 flex items-center uppercase tracking-wide">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              {{ $t('statsPage.occupancy') }}
            </h2>
            <div class="space-y-3">
              <div v-for="o in ocupacionOrdenados" :key="o.key" class="flex justify-between items-center">
                <span class="text-gray-400">{{ $t(o.labelKey) }}</span>
                <div class="flex items-center space-x-3">
                  <span class="text-white font-bold">{{ o.cantidad }}</span>
                  <span class="text-gray-500 text-sm w-12 text-right">{{ o.porcentaje }}%</span>
                </div>
              </div>
            </div>
          </div>

          <!-- tipos arena -->
          <div class="bg-gray-900/60 backdrop-blur-md rounded-xl p-6 border border-gray-800">
            <h2 class="text-lg font-medium text-white mb-4 flex items-center uppercase tracking-wide">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 2v4M12 22v-4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M22 12h-4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
              </svg>
              {{ $t('statsPage.sand') }}
            </h2>
            <div class="space-y-3">
              <div v-for="t in arenaOrdenados" :key="t.key" class="flex justify-between items-center">
                <span class="text-gray-400">{{ $t(t.labelKey) }}</span>
                <div class="flex items-center space-x-3">
                  <span class="text-white font-bold">{{ t.cantidad }}</span>
                  <span class="text-gray-500 text-sm w-12 text-right">{{ t.porcentaje }}%</span>
                </div>
              </div>
            </div>
          </div>

          <!-- tipos acceso -->
          <div class="bg-gray-900/60 backdrop-blur-md rounded-xl p-6 border border-gray-800">
            <h2 class="text-lg font-medium text-white mb-4 flex items-center uppercase tracking-wide">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
              {{ $t('statsPage.access') }}
            </h2>
            <div class="space-y-3">
              <div v-for="a in accesoOrdenados" :key="a.key" class="flex justify-between items-center">
                <span class="text-gray-400">{{ $t(a.labelKey) }}</span>
                <div class="flex items-center space-x-3">
                  <span class="text-white font-bold">{{ a.cantidad }}</span>
                  <span class="text-gray-500 text-sm w-12 text-right">{{ a.porcentaje }}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import Nav from '../components/Nav.vue'
import { usePlayas } from '../composables/usePlayas.js'

const { playas } = usePlayas() // datos json

const totalPlayas = computed(() => playas.value.length) // total de registros

const withPercentage = stats => stats.map(entry => ({
  ...entry,
  porcentaje: totalPlayas.value ? ((entry.cantidad / totalPlayas.value) * 100).toFixed(1) : 0 // añade porcentaje
}))

const serviciosConfig = [
  { field: 'Aseos', key: 'aseos', labelKey: 'filters.services.toilets' },
  { field: 'Duchas', key: 'duchas', labelKey: 'filters.services.showers' },
  { field: 'Aparcamien', key: 'aparcamiento', labelKey: 'filters.services.parking' },
  { field: 'Autobús', key: 'autobus', labelKey: 'filters.services.bus' },
  { field: 'Papelera', key: 'papelera', labelKey: 'filters.services.bins' }
]

const serviciosStats = computed(() => withPercentage(
  serviciosConfig.map(item => ({
    ...item,
    cantidad: playas.value.filter(p => p[item.field] === 'Sí').length // cuenta servicios
  }))
))

const serviciosOrdenados = computed(() => 
  [...serviciosStats.value].sort((a, b) => b.porcentaje - a.porcentaje) // ordena desc
)

const ocupacionConfig = [
  { key: 'high', labelKey: 'filters.occupancy.high', test: p => p.Grado_ocup === 'Alto' },
  { key: 'medium', labelKey: 'filters.occupancy.medium', test: p => p.Grado_ocup === 'Medio' },
  { key: 'low', labelKey: 'filters.occupancy.low', test: p => p.Grado_ocup === 'Bajo' || p.Grado_ocup === 'bajo' }
]

const ocupacionStats = computed(() => withPercentage(
  ocupacionConfig.map(item => ({
    ...item,
    cantidad: playas.value.filter(item.test).length // cuenta ocupacion por nivel
  }))
))

const ocupacionOrdenados = computed(() => 
  [...ocupacionStats.value].sort((a, b) => b.porcentaje - a.porcentaje) // ordena desc
)

const arenaStats = computed(() => {
  const dorada = playas.value.filter(p => p.Tipo_de_ar === 'Dorada').length
  const blanca = playas.value.filter(p => p.Tipo_de_ar === 'Blanca').length
  const oscura = playas.value.filter(p => p.Tipo_de_ar === 'Oscura').length
  const otros = Math.max(totalPlayas.value - dorada - blanca - oscura, 0) //cuenta otros paraa los sin tipos

  const base = [
    { key: 'golden', labelKey: 'filters.sandTypes.golden', cantidad: dorada },
    { key: 'white', labelKey: 'filters.sandTypes.white', cantidad: blanca },
    { key: 'dark', labelKey: 'filters.sandTypes.dark', cantidad: oscura },
    { key: 'other', labelKey: 'filters.sandTypes.other', cantidad: otros }
  ]

  return withPercentage(base)
})

const arenaOrdenados = computed(() => 
  [...arenaStats.value].filter(s => s.cantidad > 0).sort((a, b) => b.porcentaje - a.porcentaje) // sin ceros y ordenado
)

const accessText = playa => (playa.Forma_de_a || '').toLowerCase() // normaliza acceso

const accesoConfig = [
  { key: 'walkEasy', labelKey: 'filters.accessTypes.walkEasy', test: p => accessText(p).includes('fácil') },
  { key: 'walkHard', labelKey: 'filters.accessTypes.walkHard', test: p => accessText(p).includes('difícil') },
  { key: 'car', labelKey: 'filters.accessTypes.car', test: p => accessText(p).includes('coche') },
  { key: 'boat', labelKey: 'filters.accessTypes.boat', test: p => accessText(p).includes('barco') }
]

const accesoStats = computed(() => withPercentage(
  accesoConfig.map(item => ({
    ...item,
    cantidad: playas.value.filter(item.test).length // cuenta accesos
  }))
))

const accesoOrdenados = computed(() => 
  [...accesoStats.value].filter(s => s.cantidad > 0).sort((a, b) => b.porcentaje - a.porcentaje)
)
</script>