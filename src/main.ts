import { createApp } from 'vue'
import { createRouter, createWebHistory, RouterView } from 'vue-router'
import App from './App.vue'
import { defaultContactEmail } from './data/apps'
import { assetDepreciationLedgerPolicies } from './data/assetDepreciationLedgerPolicy'
import { bendAllowanceCalcPolicies } from './data/bendAllowanceCalcPolicy'
import { bikeTirePressureCalcPolicies } from './data/bikeTirePressureCalcPolicy'
import { compute24Policies } from './data/compute24Policy'
import { containerLoadCalcPolicies } from './data/containerLoadCalcPolicy'
import { containerLoadPlannerPolicies } from './data/containerLoadPlannerPolicy'
import { danceFormationPlannerPolicies } from './data/danceFormationPlannerPolicy'
import { dailyWorkLogbookPolicies } from './data/dailyWorkLogbookPolicy'
import { ductFlowCalcPolicies } from './data/ductFlowCalcPolicy'
import { palletStackCalcPolicies } from './data/palletStackCalcPolicy'
import { pinyinToneClinicPolicies } from './data/pinyinToneClinicPolicy'
import { riggingLoadCalcPolicies } from './data/riggingLoadCalcPolicy'
import { screenCheckerPolicies } from './data/screenCheckerPolicy'
import { siteChangeLedgerPolicies } from './data/siteChangeLedgerPolicy'
import { siteDailyLogPolicies } from './data/siteDailyLogPolicy'
import { tradeQuoteCalcPolicies } from './data/tradeQuoteCalcPolicy'
import { taekwondoScorePadPolicies } from './data/taekwondoScorePadPolicy'
import { travelExpenseLedgerPolicies } from './data/travelExpenseLedgerPolicy'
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

router.addRoute({
  path: '/compute24/:locale?',
  alias: [
    '/compute24.html/:locale?',
    '/compute24.html/:locale?/index.html',
    '/compute24/:locale?/index.html',
    '/app_privacy/compute24.html/:locale?',
    '/app_privacy/compute24.html/:locale?/index.html',
    '/app_privacy/compute24/:locale?',
    '/app_privacy/compute24/:locale?/index.html',
  ],
  component: () => import('./HomePowerCostPolicy.vue'),
  props: {
    appSlug: 'compute24',
    policies: compute24Policies,
    contactEmail: 'duhao1008@126.com',
  },
})

router.addRoute({
  path: '/palletStackCalc/:locale?',
  alias: [
    '/palletStackCalc.html/:locale?',
    '/palletStackCalc.html/:locale?/index.html',
    '/palletStackCalc/:locale?/index.html',
    '/app_privacy/palletStackCalc.html/:locale?',
    '/app_privacy/palletStackCalc.html/:locale?/index.html',
    '/app_privacy/palletStackCalc/:locale?',
    '/app_privacy/palletStackCalc/:locale?/index.html',
  ],
  component: () => import('./HomePowerCostPolicy.vue'),
  props: {
    appSlug: 'palletStackCalc',
    policies: palletStackCalcPolicies,
    contactEmail: 'duhao1008@126.com',
  },
})

router.addRoute({
  path: '/containerLoadCalc/:locale?',
  alias: [
    '/containerLoadCalc.html/:locale?',
    '/containerLoadCalc.html/:locale?/index.html',
    '/containerLoadCalc/:locale?/index.html',
    '/app_privacy/containerLoadCalc.html/:locale?',
    '/app_privacy/containerLoadCalc.html/:locale?/index.html',
    '/app_privacy/containerLoadCalc/:locale?',
    '/app_privacy/containerLoadCalc/:locale?/index.html',
  ],
  sensitive: true,
  component: () => import('./HomePowerCostPolicy.vue'),
  props: {
    appSlug: 'containerLoadCalc',
    policies: containerLoadCalcPolicies,
    contactEmail: 'duhao1008@126.com',
  },
})

router.addRoute({
  path: '/containerLoadPlanner/:locale?',
  alias: [
    '/containerLoadPlanner.html/:locale?',
    '/containerLoadPlanner.html/:locale?/index.html',
    '/containerLoadPlanner/:locale?/index.html',
    '/app_privacy/containerLoadPlanner.html/:locale?',
    '/app_privacy/containerLoadPlanner.html/:locale?/index.html',
    '/app_privacy/containerLoadPlanner/:locale?',
    '/app_privacy/containerLoadPlanner/:locale?/index.html',
  ],
  component: () => import('./HomePowerCostPolicy.vue'),
  props: {
    appSlug: 'containerLoadPlanner',
    policies: containerLoadPlannerPolicies,
    contactEmail: 'duhao1008@126.com',
    simplifiedChineseLocalePattern: /^zh-(?:hans(?:-|$)|(?:cn|sg|my)$)/,
  },
})

router.addRoute({
  path: '/riggingLoadCalc/:locale?',
  alias: [
    '/riggingLoadCalc.html/:locale?',
    '/riggingLoadCalc.html/:locale?/index.html',
    '/riggingLoadCalc/:locale?/index.html',
    '/app_privacy/riggingLoadCalc.html/:locale?',
    '/app_privacy/riggingLoadCalc.html/:locale?/index.html',
    '/app_privacy/riggingLoadCalc/:locale?',
    '/app_privacy/riggingLoadCalc/:locale?/index.html',
  ],
  component: () => import('./HomePowerCostPolicy.vue'),
  props: {
    appSlug: 'riggingLoadCalc',
    policies: riggingLoadCalcPolicies,
    contactEmail: defaultContactEmail,
    simplifiedChineseLocalePattern: /^zh-(?:hans(?:-|$)|(?:cn|sg|my)$)/,
  },
})

router.addRoute({
  path: '/screenChecker/:locale?',
  alias: [
    '/screenChecker.html/:locale?',
    '/screenChecker.html/:locale?/index.html',
    '/screenChecker/:locale?/index.html',
    '/app_privacy/screenChecker.html/:locale?',
    '/app_privacy/screenChecker.html/:locale?/index.html',
    '/app_privacy/screenChecker/:locale?',
    '/app_privacy/screenChecker/:locale?/index.html',
  ],
  sensitive: true,
  component: () => import('./HomePowerCostPolicy.vue'),
  props: {
    appSlug: 'screenChecker',
    policies: screenCheckerPolicies,
    contactEmail: defaultContactEmail,
    simplifiedChineseLocalePattern: /^zh-(?:hans(?:-|$)|(?:cn|sg|my)$)/,
  },
})

router.addRoute({
  path: '/bendAllowanceCalc/:locale?',
  alias: [
    '/bendAllowanceCalc.html/:locale?',
    '/bendAllowanceCalc.html/:locale?/index.html',
    '/bendAllowanceCalc/:locale?/index.html',
    '/app_privacy/bendAllowanceCalc.html/:locale?',
    '/app_privacy/bendAllowanceCalc.html/:locale?/index.html',
    '/app_privacy/bendAllowanceCalc/:locale?',
    '/app_privacy/bendAllowanceCalc/:locale?/index.html',
  ],
  sensitive: true,
  component: () => import('./HomePowerCostPolicy.vue'),
  props: {
    appSlug: 'bendAllowanceCalc',
    policies: bendAllowanceCalcPolicies,
    contactEmail: defaultContactEmail,
    simplifiedChineseLocalePattern: /^zh-(?:hans(?:-|$)|(?:cn|sg|my)$)/,
  },
})

router.addRoute({
  path: '/bikeTirePressureCalc/:locale?',
  alias: [
    '/bikeTirePressureCalc.html/:locale?',
    '/bikeTirePressureCalc.html/:locale?/index.html',
    '/bikeTirePressureCalc/:locale?/index.html',
    '/app_privacy/bikeTirePressureCalc.html/:locale?',
    '/app_privacy/bikeTirePressureCalc.html/:locale?/index.html',
    '/app_privacy/bikeTirePressureCalc/:locale?',
    '/app_privacy/bikeTirePressureCalc/:locale?/index.html',
  ],
  sensitive: true,
  component: () => import('./HomePowerCostPolicy.vue'),
  props: {
    appSlug: 'bikeTirePressureCalc',
    policies: bikeTirePressureCalcPolicies,
    contactEmail: defaultContactEmail,
    simplifiedChineseLocalePattern: /^zh-(?:hans(?:-|$)|(?:cn|sg|my)$)/,
  },
})

router.addRoute({
  path: '/travelExpenseLedger/:locale?',
  alias: [
    '/travelExpenseLedger.html/:locale?',
    '/travelExpenseLedger.html/:locale?/index.html',
    '/travelExpenseLedger/:locale?/index.html',
    '/app_privacy/travelExpenseLedger.html/:locale?',
    '/app_privacy/travelExpenseLedger.html/:locale?/index.html',
    '/app_privacy/travelExpenseLedger/:locale?',
    '/app_privacy/travelExpenseLedger/:locale?/index.html',
  ],
  sensitive: true,
  component: () => import('./HomePowerCostPolicy.vue'),
  props: {
    appSlug: 'travelExpenseLedger',
    policies: travelExpenseLedgerPolicies,
    contactEmail: defaultContactEmail,
    simplifiedChineseLocalePattern: /^zh-(?:hans(?:-|$)|(?:cn|sg|my)$)/,
  },
})

router.addRoute({
  path: '/taekwondoScorePad/:locale?',
  alias: [
    '/taekwondoScorePad.html/:locale?',
    '/taekwondoScorePad.html/:locale?/index.html',
    '/taekwondoScorePad/:locale?/index.html',
    '/app_privacy/taekwondoScorePad.html/:locale?',
    '/app_privacy/taekwondoScorePad.html/:locale?/index.html',
    '/app_privacy/taekwondoScorePad/:locale?',
    '/app_privacy/taekwondoScorePad/:locale?/index.html',
  ],
  sensitive: true,
  component: () => import('./HomePowerCostPolicy.vue'),
  props: {
    appSlug: 'taekwondoScorePad',
    policies: taekwondoScorePadPolicies,
    contactEmail: defaultContactEmail,
    simplifiedChineseLocalePattern: /^zh-(?:hans(?:-|$)|(?:cn|sg|my)$)/,
  },
})

router.addRoute({
  path: '/ductFlowCalc/:locale?',
  alias: [
    '/ductFlowCalc.html/:locale?',
    '/ductFlowCalc.html/:locale?/index.html',
    '/ductFlowCalc/:locale?/index.html',
    '/app_privacy/ductFlowCalc.html/:locale?',
    '/app_privacy/ductFlowCalc.html/:locale?/index.html',
    '/app_privacy/ductFlowCalc/:locale?',
    '/app_privacy/ductFlowCalc/:locale?/index.html',
  ],
  sensitive: true,
  component: () => import('./HomePowerCostPolicy.vue'),
  props: {
    appSlug: 'ductFlowCalc',
    policies: ductFlowCalcPolicies,
    contactEmail: defaultContactEmail,
    simplifiedChineseLocalePattern: /^zh-(?:hans(?:-|$)|(?:cn|sg|my)$)/,
  },
})

router.addRoute({
  path: '/pinyinToneClinic/:locale?',
  alias: [
    '/pinyinToneClinic.html/:locale?',
    '/pinyinToneClinic.html/:locale?/index.html',
    '/pinyinToneClinic/:locale?/index.html',
    '/app_privacy/pinyinToneClinic.html/:locale?',
    '/app_privacy/pinyinToneClinic.html/:locale?/index.html',
    '/app_privacy/pinyinToneClinic/:locale?',
    '/app_privacy/pinyinToneClinic/:locale?/index.html',
  ],
  sensitive: true,
  component: () => import('./HomePowerCostPolicy.vue'),
  props: {
    appSlug: 'pinyinToneClinic',
    policies: pinyinToneClinicPolicies,
    contactEmail: defaultContactEmail,
    simplifiedChineseLocalePattern: /^zh-(?:hans(?:-[a-z0-9]+)*|cn|sg|my)$/,
  },
})

router.addRoute({
  path: '/dailyWorkLogbook/:locale?/:rest(.*)*',
  alias: [
    '/dailyWorkLogbook.html/:locale?/:rest(.*)*',
    '/app_privacy/dailyWorkLogbook/:locale?/:rest(.*)*',
    '/app_privacy/dailyWorkLogbook.html/:locale?/:rest(.*)*',
  ],
  sensitive: true,
  component: () => import('./HomePowerCostPolicy.vue'),
  props: {
    appSlug: 'dailyWorkLogbook',
    policies: dailyWorkLogbookPolicies,
    contactEmail: defaultContactEmail,
    simplifiedChineseLocalePattern: /^zh-(?:hans(?:-[a-z0-9]+)*|cn|sg|my)$/,
  },
})

router.addRoute({
  path: '/assetDepreciationLedger/:locale?/:rest(.*)*',
  alias: [
    '/assetDepreciationLedger.html/:locale?/:rest(.*)*',
    '/app_privacy/assetDepreciationLedger/:locale?/:rest(.*)*',
    '/app_privacy/assetDepreciationLedger.html/:locale?/:rest(.*)*',
  ],
  sensitive: true,
  component: () => import('./HomePowerCostPolicy.vue'),
  props: {
    appSlug: 'assetDepreciationLedger',
    policies: assetDepreciationLedgerPolicies,
    contactEmail: defaultContactEmail,
    simplifiedChineseLocalePattern: /^zh-(?:hans(?:-[a-z0-9]+)*|cn|sg|my)$/,
  },
})

router.addRoute({
  path: '/siteDailyLog/:locale?/:rest(.*)*',
  alias: [
    '/siteDailyLog.html/:locale?/:rest(.*)*',
    '/app_privacy/siteDailyLog/:locale?/:rest(.*)*',
    '/app_privacy/siteDailyLog.html/:locale?/:rest(.*)*',
  ],
  sensitive: true,
  component: () => import('./HomePowerCostPolicy.vue'),
  props: {
    appSlug: 'siteDailyLog',
    policies: siteDailyLogPolicies,
    contactEmail: defaultContactEmail,
    simplifiedChineseLocalePattern: /^zh-(?:hans(?:-[a-z0-9]+)*|cn|sg|my)$/,
  },
})

router.addRoute({
  path: '/siteChangeLedger/:locale?/:rest(.*)*',
  alias: [
    '/siteChangeLedger.html/:locale?/:rest(.*)*',
    '/app_privacy/siteChangeLedger/:locale?/:rest(.*)*',
    '/app_privacy/siteChangeLedger.html/:locale?/:rest(.*)*',
  ],
  sensitive: true,
  component: () => import('./HomePowerCostPolicy.vue'),
  props: {
    appSlug: 'siteChangeLedger',
    policies: siteChangeLedgerPolicies,
    contactEmail: '',
    simplifiedChineseLocalePattern: /^zh-(?:hans(?:-[a-z0-9]+)*|cn|sg|my)$/,
  },
})

createApp(RouterView).use(router).mount('#app')
