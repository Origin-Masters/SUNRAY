import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import SunPath from '../views/SunPath.vue'
import SunEnergy from '../views/SunEnergy.vue'

const routes = [
    { path: '/', name: 'Home', component: Home },
    { path: '/sunpath', name: 'SunPath', component: SunPath },
    { path: '/sunenergy', name: 'SunEnergy', component: SunEnergy },
]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

export default router
