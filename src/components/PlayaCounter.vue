<template>
  <div class="p-3 border-t border-gray-800 text-center">
    <span class="text-xs text-gray-500 uppercase tracking-wider">{{ $t('counter.label', { count, total }) }}</span>
  </div>
</template>

<script setup>
defineProps({ count: Number, total: Number })
</script>