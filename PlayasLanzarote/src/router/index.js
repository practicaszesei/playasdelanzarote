import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/playas'
  },

 

  {
    path: '/playas',
    name: 'Principal',
    component: () => import('../Playas.vue') //principal
  },

  {
    path: '/mapa-completo',
    name: 'Mapa',
    component: () => import('../VistaMapa.vue') // mapa solo
  },
  {
    path: '/playas/:playa',
    name: 'Detalle',
    component: () => import('../Playas.vue')
  },

   {
    path: '/estadisticas',
    name: 'Estadisticas',
    component: () => import('../VistaEstadisticas.vue') 
}
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router