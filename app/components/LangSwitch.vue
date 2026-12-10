<script setup lang="ts">
const { t, locale } = useI18n();
const switchLocalePath = useSwitchLocalePath();

const next = computed(() => (locale.value === "de" ? "en" : "de"));

watch(
  locale,
  (value) => {
    useHead({ htmlAttrs: { lang: value } });
  },
  { immediate: true },
);
</script>

<template>
  <NuxtLink
    :to="switchLocalePath(next)"
    class="inline-flex h-11 items-center rounded-lg border border-line bg-panel px-3 font-mono text-[13px] transition-colors hover:border-dim"
    :aria-label="t('portfolio.langLabel')"
  >
    --lang=<span class="text-acc">{{ locale }}</span>
  </NuxtLink>
</template>
