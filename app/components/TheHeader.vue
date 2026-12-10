<script setup lang="ts">
const { t } = useI18n();
const localePath = useLocalePath();

const links = computed(() => [
  { hash: "#erfahrung", text: t("portfolio.nav.experience") },
  { hash: "#fallstudie", text: t("portfolio.nav.case") },
  { hash: "#projekte", text: t("portfolio.nav.projects") },
  { hash: "#stack", text: t("portfolio.nav.stack") },
  { hash: "#hobbys", text: t("portfolio.nav.hobbies") },
  { hash: "#kontakt", text: t("portfolio.nav.contact") },
]);
</script>

<template>
  <header class="relative z-30 border-b md:sticky md:top-0 border-line bg-bg/90 backdrop-blur">
    <div class="page-wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4 font-mono text-sm">
      <NuxtLink :to="localePath('/')" class="font-bold text-acc">~/marco-hilliges</NuxtLink>
      <nav class="order-3 flex w-full flex-wrap gap-x-5 gap-y-1 text-dim md:order-none md:w-auto">
        <NuxtLink
          v-for="link in links"
          :key="link.hash"
          :to="{ path: localePath('/'), hash: link.hash }"
          class="transition-colors hover:text-acc"
        >
          {{ link.text }}
        </NuxtLink>
      </nav>
      <LangSwitch />
    </div>
  </header>
</template>
