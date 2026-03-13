<template>
  <aside class="w-80 bg-white border-r flex flex-col shadow-inner h-full">
    <div class="p-4 space-y-4 border-b bg-gray-50 overflow-y-auto max-h-[60vh]">
      
      <input v-model="filtro" type="text" :placeholder="$t('details.searchPlaceholder')" 
             class="w-full p-2 border rounded shadow-sm outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
      
     

      <div class="space-y-2">
        <p class="text-[10px] font-bold text-black-400 uppercase tracking-tighter">{{ $t('stats.services') }}</p>
        <div class="grid grid-cols-2 gap-2 text-[11px]">
          <label v-for="(val, serv) in filtrosServicios" :key="serv" class="flex items-center gap-2 cursor-pointer hover:text-blue-600">
            <input type="checkbox" v-model="filtrosServicios[serv]" class="rounded text-blue-600" />
            {{ $t(`labels.${serv === 'Aparcamien' ? 'Aparcamiento' : serv}`) }}
          </label>
        </div>
      </div>


       <div class="space-y-2">
        <p class="text-[10px] font-bold text-black-400 uppercase tracking-tighter">{{ $t('stats.occupancy') }}</p>
        <select v-model="gradoOcupacion" class="w-full p-2 text-xs border rounded bg-white outline-none focus:border-blue-500">
          <option value="">{{ $t('details.allOccupancy') }}</option>
          <option value="Bajo">{{ $t('labels.Bajo') }}</option>
          <option value="Medio">{{ $t('labels.Medio') }}</option>
          <option value="Alto">{{ $t('labels.Alto') }}</option>
        </select>
      </div>

      <div class="space-y-2">
        <p class="text-[10px] font-bold text-black-400 uppercase tracking-tighter">{{ $t('stats.sand') }}</p>
        <div class="grid grid-cols-2 gap-2 text-[11px]">
          <label v-for="(val, arena) in tipoArena" :key="arena" class="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" v-model="tipoArena[arena]" class="rounded text-orange-500" />
            {{ $t(`labels.${arena}`) }}
          </label>
        </div>
      </div>

      <div class="space-y-2">
        <p class="text-[10px] font-bold text-black-400 uppercase tracking-tighter">{{ $t('stats.access') }}</p>
        <div class="flex flex-wrap gap-3 text-[11px]">
          <label v-for="(val, acceso) in formaAcceso" :key="acceso" class="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" v-model="formaAcceso[acceso]" class="rounded text-green-600" />
            {{ $t(`labels.${acceso}`) }}
          </label>
        </div>
      </div>
    </div>
    
    <ul class="flex-1 overflow-y-auto">
      <li v-for="p in playasFiltradas" :key="p.properties.OBJECTID"
          @click="$emit('seleccionar', p)"
          :class="['p-4 cursor-pointer border-b transition', 
                    modelValue === p.properties.Nombre ? 'bg-blue-600 text-white' : 'hover:bg-gray-100']">
        <p class="font-bold text-sm">{{ p.properties.Nombre }}</p>
        <p class="text-[10px] opacity-60" :class="modelValue === p.properties.Nombre ? 'text-blue-100' : 'text-gray-500'">
          {{ p.properties.Término_M }}
        </p>
      </li>
      <li v-if="playasFiltradas.length === 0" class="p-8 text-center text-gray-400 text-sm italic">
        {{ $t('details.noResults') }}
      </li>
    </ul>
  </aside>
</template>

<script setup>
import { usePlayas } from '../composables/usePlayas';
 
defineProps(['modelValue']);
defineEmits(['seleccionar']);

const { 
  filtro, 
  filtrosServicios, 
  gradoOcupacion,
  tipoArena,
  formaAcceso,
  playasFiltradas
} = usePlayas();
</script>