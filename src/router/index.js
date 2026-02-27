import { createRouter, createWebHistory } from 'vue-router';
import PlayaView from '@/views/playas/PlayaView.vue';
import MainPage from '@/views/MainPage.vue';
import Map from '@/views/Map.vue';
import EstadisticasView from '@/views/EstadisticasView.vue';


const routes = [
    {
        path: '/',
        name: 'MainPage',
        component: MainPage,
    },
    {
        path: '/map',
        name: 'Map',
        component: Map,
    },
    {
        path: '/estadisticas',
        name: 'Estadisticas',
        component: EstadisticasView,
    },
    {
        path: '/playas/:playa?',
        name: 'PlayaView',
        component: PlayaView,
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;