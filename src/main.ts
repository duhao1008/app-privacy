import { createApp } from 'vue'
import { createRouter, createWebHistory, RouterView } from 'vue-router'
import App from './App.vue'
import { danceFormationPlannerPolicies } from './data/danceFormationPlannerPolicy'
import { tradeQuoteCalcPolicies } from './data/tradeQuoteCalcPolicy'
import { wifiMgrToolPolicies } from './data/wifiMgrToolPolicy'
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

router.addRoute({
  path: '/tradeQuoteCalc/:locale?',
  alias: [
    '/tradeQuoteCalc.html/:locale?',
    '/app_privacy/tradeQuoteCalc.html/:locale?',
    '/app_privacy/tradeQuoteCalc/:locale?',
  ],
  sensitive: true,
  component: () => import('./HomePowerCostPolicy.vue'),
  props: { appSlug: 'tradeQuoteCalc', policies: tradeQuoteCalcPolicies },
})

router.addRoute({
  path: '/danceFormationPlanner/:locale?',
  alias: [
    '/danceFormationPlanner.html/:locale?',
    '/app_privacy/danceFormationPlanner.html/:locale?',
    '/app_privacy/danceFormationPlanner/:locale?',
  ],
  sensitive: true,
  component: () => import('./HomePowerCostPolicy.vue'),
  props: {
    appSlug: 'danceFormationPlanner',
    policies: danceFormationPlannerPolicies,
    contactEmail: 'duhao1008@126.com',
  },
})

router.addRoute({
  path: '/wifiMgrTool/:locale?',
  alias: [
    '/wifiMgrTool.html/:locale?',
    '/app_privacy/wifiMgrTool.html/:locale?',
    '/app_privacy/wifiMgrTool/:locale?',
    '/app_privacy/wifiMgrTool/:locale?/index.html',
  ],
  sensitive: true,
  component: () => import('./HomePowerCostPolicy.vue'),
  props: { appSlug: 'wifiMgrTool', policies: wifiMgrToolPolicies },
})

createApp(RouterView).use(router).mount('#app')
