<script setup lang="ts">
import { computed, onBeforeUnmount, watch } from 'vue'
import { useRoute } from 'vue-router'
import { homePowerCostPolicies, type Policy } from './data/homePowerCostPolicy'

const route = useRoute()
const props = withDefaults(defineProps<{
  appSlug?: string
  policies?: Record<string, Policy>
  contactEmail?: string
  simplifiedChineseLocalePattern?: RegExp
}>(), {
  appSlug: 'homePowerCost',
  policies: () => homePowerCostPolicies,
  contactEmail: 'yxcit0806@126.com',
})
const languages = computed(() => Object.keys(props.policies))
const simplifiedChinese = ['zh-hans', 'zh-cn', 'zh-sg']

const locale = computed(() => {
  const requested = typeof route.params.locale === 'string' ? route.params.locale.toLowerCase() : ''
  const isSimplifiedChinese = props.simplifiedChineseLocalePattern?.test(requested) ?? simplifiedChinese.includes(requested)
  const canonical = isSimplifiedChinese ? 'zh' : requested
  return languages.value.find((language) => language === canonical) ?? 'en'
})

const policy = computed(() => props.policies[locale.value])
const originalLang = document.documentElement.lang
watch(policy, ({ lang }) => { document.documentElement.lang = lang }, { immediate: true })
onBeforeUnmount(() => { document.documentElement.lang = originalLang })
</script>

<template>
  <main class="shell">
    <article class="panel" :lang="policy.lang">
      <nav class="lang-nav" :aria-label="policy.navigationLabel">
        <a
          v-for="language in languages"
          :key="language"
          :href="`/${props.appSlug}/${language}`"
          :hreflang="props.policies[language].lang"
          :class="{ active: language === locale }"
          :aria-current="language === locale ? 'page' : undefined"
        >{{ policy.languageNames[language] }}</a>
      </nav>

      <h1>{{ policy.title }}</h1>
      <p>{{ policy.scope }}</p>

      <template v-for="section in policy.sections" :key="section.heading">
        <h2>{{ section.heading }}</h2>
        <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
      </template>
      <p v-if="props.contactEmail || policy.websiteLabel"><a v-if="props.contactEmail" :href="`mailto:${props.contactEmail}`">{{ props.contactEmail }}</a><template v-if="policy.websiteLabel">{{ props.contactEmail ? ' · ' : '' }}<a href="https://yxcit.cn">{{ policy.websiteLabel }}</a></template></p>
    </article>
  </main>
</template>
