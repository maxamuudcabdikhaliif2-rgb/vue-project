import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../view/HomeView.vue'
import UserDetails from '../view/users.vue'

const routes = [
    {
        path: '/',
        component: HomeView
    },
    {
        path: '/user/:id',
        component: UserDetails
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router