<template>
  <div class="border-t border-gray-800 pt-3">
    <!-- botón abrir filtros -->
    <button @click="$emit('toggle')" class="flex items-center justify-between w-full text-gray-300 hover:text-white transition mb-2">
      <span class="text-xs uppercase tracking-wider font-medium">
        {{ show ? $t('filters.close') : $t('filters.open') }}
      </span>
      <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 transition-transform" :class="{ 'rotate-180': show }" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
      </svg>
    </button>
    
    <!-- panel filtros -->
    <div v-if="show" class="mt-3 space-y-4">
      
      <!-- filtros servicios -->
      <div>
        <h3 class="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">{{ $t('filters.servicesTitle') }}</h3>
        <div class="grid grid-cols-2 gap-2">
          <label v-for="f in servicios" :key="f.key" class="flex items-center space-x-2 text-xs text-gray-300 cursor-pointer hover:text-white">
            <input type="checkbox" v-model="f.checked" class="rounded bg-gray-800 border-gray-600 text-white focus:ring-gray-500">
            <span>{{ $t(f.labelKey) }}</span>
          </label>
        </div>
      </div>
      
      <!-- grado ocupación -->
      <div>
        <h3 class="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">{{ $t('filters.occupancyTitle') }}</h3>
        <select :value="ocupacion" @change="$emit('update:ocupacion', $event.target.value)" class="w-full bg-gray-800/80 border border-gray-700 rounded-lg py-2 px-3 text-white text-xs focus:outline-none focus:ring-2 focus:ring-gray-500">
          <option value="">{{ $t('filters.occupancy.any') }}</option>
          <option value="Alto">{{ $t('filters.occupancy.high') }}</option>
          <option value="Medio">{{ $t('filters.occupancy.medium') }}</option>
          <option value="Bajo">{{ $t('filters.occupancy.low') }}</option>
        </select>
      </div>
      
      <!-- tipo arena -->
      <div>
        <h3 class="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2 flex justify-between">
          <span>{{ $t('filters.sandTitle') }}</span>
          <span class="text-gray-500">{{ contadorArena }}/2 {{ $t('filters.sandSelected') }}</span>
        </h3>
        <div class="grid grid-cols-2 gap-2">
          <label v-for="(t, index) in tiposArena" :key="index" class="flex items-center space-x-2 text-xs text-gray-300 cursor-pointer hover:text-white" :class="{ 'opacity-50': !t.checked && contadorArena >= 2 }">
            <input 
              type="checkbox" 
              :checked="t.checked" 
              @change="toggleArena(index, $event.target.checked)" 
              class="rounded bg-gray-800 border-gray-600 text-white focus:ring-gray-500"
              :disabled="!t.checked && contadorArena >= 2"
            >
            <span>{{ $t(t.labelKey) }}</span>
          </label>
        </div>
        <p v-if="contadorArena >= 2" class="text-xs text-yellow-500 mt-1">{{ $t('filters.sandLimit') }}</p>
      </div>
      
      <!-- forma acceso -->
      <div>
        <h3 class="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">{{ $t('filters.accessTitle') }}</h3>
        <div class="grid grid-cols-2 gap-2">
          <label v-for="(a, index) in accesos" :key="index" class="flex items-center space-x-2 text-xs text-gray-300 cursor-pointer hover:text-white">
            <input type="checkbox" :checked="a.checked" @change="actualizarAccesos(index, $event.target.checked)" class="rounded bg-gray-800 border-gray-600 text-white focus:ring-gray-500">
            <span>{{ $t(a.labelKey) }}</span>
          </label>
        </div>
      </div>
      
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  servicios: Array,
  ocupacion: String,
  tiposArena: Array,
  accesos: Array,
  show: Boolean
})

const emit = defineEmits(['toggle', 'update:ocupacion', 'update:tiposArena', 'update:accesos'])

// contador tipos de arena 
const contadorArena = computed(() => {
  return props.tiposArena?.filter(t => t.checked).length || 0
})

// toggle arena límite 2
const toggleArena = (index, checked) => {
  if (checked && contadorArena.value >= 2) return
  
  const nuevosTipos = [...props.tiposArena]
  nuevosTipos[index].checked = checked
  emit('update:tiposArena', nuevosTipos)
}

// actualizar accesos
const actualizarAccesos = (index, checked) => {
  const nuevosAccesos = [...props.accesos]
  nuevosAccesos[index].checked = checked
  emit('update:accesos', nuevosAccesos)
}
</script>