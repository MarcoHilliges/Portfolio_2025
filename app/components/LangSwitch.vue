<script setup lang="ts">
const { t, locale, setLocale } = useI18n();
const switchLocalePath = useSwitchLocalePath();

const next = computed(() => (locale.value === "de" ? "en" : "de"));

watch(
  locale,
  (value) => {
    useHead({ htmlAttrs: { lang: value } });
  },
  { immediate: true },
);

async function switchTo() {
  await setLocale(next.value);
  await navigateTo(switchLocalePath(next.value));
}
</script>

<template>
  <button
    type="button"
    class="h-11 rounded-lg border border-line bg-panel px-3 font-mono text-[13px] transition-colors hover:border-dim"
    :aria-label="t('portfolio.langLabel')"
    @click="switchTo"
  >
    --lang=<span class="text-acc">{{ locale }}</span>
  </button>
</template>
