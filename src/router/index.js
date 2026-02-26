import { createRouter, createWebHistory } from 'vue-router';
import PlayaView from '@/views/playas/PlayaView.vue';
import MainPage from '@/views/MainPage.vue';
import Map from '@/views/Map.vue';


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