import { createRouter, createWebHistory } from 'vue-router'

import Home from './pages/Home.vue'
import Playas from './pages/Playas.vue'
import Mapa from './pages/Mapa.vue'
import Estadisticas from './pages/Estadisticas.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/playas', component: Playas },
  { path: '/playas/:playa', component: Playas },
  { path: '/mapa_playas', component: Mapa },
  { path: '/mapa_playas/:playa', component: Mapa },
  { path: '/estadisticas', component: Estadisticas },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router