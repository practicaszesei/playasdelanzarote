<template>
  <div class="relative w-full h-full overflow-hidden rounded-xl">
    <!-- carrusel -->
    <div 
      class="absolute inset-0 transition-opacity duration-700"
      v-for="(img, index) in imagenesRender" 
      :key="index"
      :style="{ opacity: index === actual ? 1 : 0 }"
    >
      <img :src="img.url" :alt="img.titulo" class="w-full h-full object-cover">
      <div class="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent"></div>
      <div class="absolute bottom-0 left-0 right-0 p-6 text-white">
        <h3 class="text-2xl font-bold mb-2">{{ img.titulo }}</h3>
        <p class="text-gray-300">{{ img.descripcion }}</p>
      </div>
    </div>

    <!-- flechas control carrusel -->
    <button 
      @click="anterior" 
      class="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 flex items-center justify-center text-white transition z-10"
    >
      <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
      </svg>
    </button>
    
    <button 
      @click="siguiente" 
      class="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 flex items-center justify-center text-white transition z-10"
    >
      <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    </button>

    <!-- puntos abajo carrusel -->
    <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
      <button 
        v-for="(_, index) in imagenesRender" 
        :key="index"
        @click="irA(index)"
        :class="[
          'w-2 h-2 rounded-full transition-all',
          index === actual ? 'w-6 bg-white' : 'bg-white/50 hover:bg-white/80'
        ]"
      ></button>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps({
  imagenes: {
    type: Array,
    default: () => []
  },
  autoplay: {
    type: Boolean,
    default: true
  },
  intervalo: {
    type: Number,
    default: 5000
  }
})

const { t } = useI18n()

const defaultSlides = computed(() => ([
  {
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    titulo: t('carousel.slides.famaraTitle'),
    descripcion: t('carousel.slides.famaraDesc')
  },
  {
    url: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80',
    titulo: t('carousel.slides.blancaTitle'),
    descripcion: t('carousel.slides.blancaDesc')
  },
  {
    url: 'https://images.unsplash.com/photo-1520942702018-0862200e6873?auto=format&fit=crop&w=1200&q=80',
    titulo: t('carousel.slides.caletonTitle'),
    descripcion: t('carousel.slides.caletonDesc')
  },
  {
    url: 'https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?auto=format&fit=crop&w=1200&q=80',
    titulo: t('carousel.slides.papagayoTitle'),
    descripcion: t('carousel.slides.papagayoDesc')
  }
]))

const imagenesRender = computed(() => props.imagenes?.length ? props.imagenes : defaultSlides.value)
const total = computed(() => imagenesRender.value.length)

const actual = ref(0)
let timer = null

const siguiente = () => {
  actual.value = (actual.value + 1) % total.value
}

const anterior = () => {
  actual.value = (actual.value - 1 + total.value) % total.value
}

const irA = (index) => {
  actual.value = index
}

onMounted(() => {
  if (props.autoplay) {
    timer = setInterval(siguiente, props.intervalo)
  }
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})
</script>