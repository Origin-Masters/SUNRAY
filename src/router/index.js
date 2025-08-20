import { createRouter, createWebHistory } from 'vue-router';
import App from '../App.vue';
import SunPath from "../views/SunPath.vue";
import SunEnergy from "../views/SunEnergy.vue";

const routes = [
    {
        path: '/',
        name: 'App',
        component: App,
    },
    {
        path: '/sun-path',
        name: 'SunPath',
        component: SunPath,
    },
    {
        path: '/sun-energy',
        name: 'SunEnergy',
        component: SunEnergy,
    },
];

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
});

export default router;