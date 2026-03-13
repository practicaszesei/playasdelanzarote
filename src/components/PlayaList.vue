<template>
  <ul class="flex-1 overflow-y-auto">
    <li 
      v-for="p in playas" 
      :key="p.OBJECTID || p.Nombre"
      :class="[
        'px-4 py-3 cursor-pointer transition-all duration-150 border-b border-gray-800/50',
        selectedId === p.OBJECTID ? 'bg-gray-800 border-l-4 border-white' : 'hover:bg-gray-800/50 hover:border-l-4 hover:border-gray-600'
      ]"
      @click="$emit('select', p)"
    >
      <PlayaCard :playa="p" />
    </li>
    
    <li v-if="!playas.length" class="px-4 py-12 text-center">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 mx-auto mb-3 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
        <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      <p class="uppercase text-xs tracking-wider text-gray-500">{{ $t('list.empty') }}</p>
      <p class="text-xs mt-1 text-gray-700">"{{ searchText }}"</p>
    </li>
  </ul>
</template>

<script setup>
import PlayaCard from './PlayaCard.vue'

defineProps({
  playas: Array,
  selectedId: [Number, String],
  searchText: String
})
defineEmits(['select'])
</script>