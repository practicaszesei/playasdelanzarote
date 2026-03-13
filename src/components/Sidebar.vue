<template>
  <aside class="w-96 bg-gray-900/80 backdrop-blur-md border-r border-gray-800 flex flex-col overflow-hidden shadow-2xl h-full relative">
    <!-- X sidebar -->
    <button @click="$emit('close')" class="absolute top-3 right-3 p-1 rounded-full bg-transparent hover:bg-red-500/20 transition z-10">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-red-400 hover:text-red-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
      </svg>
    </button>
    <div class="flex-1 overflow-y-auto pt-2"><slot></slot></div>
  </aside>
</template>

<script setup>
defineEmits(['close'])
</script>