import { createApp } from 'vue'
import { createRouter, createWebHistory, RouterView } from 'vue-router'
import App from './App.vue'
import './styles.css'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/:pathMatch(.*)*',
      component: App,
    },
  ],
})

router.addRoute({
  path: '/homePowerCost/:locale?',
  alias: [
    '/homePowerCost.html/:locale?',
    '/app_privacy/homePowerCost.html/:locale?',
    '/app_privacy/homePowerCost/:locale?',
  ],
  sensitive: true,
  component: () => import('./HomePowerCostPolicy.vue'),
})

createApp(RouterView).use(router).mount('#app')
