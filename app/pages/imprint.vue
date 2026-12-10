<script setup lang="ts">
const { t } = useI18n();
const localePath = useLocalePath();

useSeoMeta({
  title: () => `${t("common.imprint")} | Marco Hilliges`,
  robots: "noindex",
});
</script>

<template>
  <section class="page-wrap py-16">
    <NuxtLink :to="localePath('/')" class="mb-10 inline-block font-mono text-sm text-dim hover:text-acc">{{ t("common.back") }}</NuxtLink>
    <h1 class="mb-8 font-mono text-4xl font-extrabold text-bright">{{ t("common.imprint") }}</h1>
    <p class="leading-loose text-soft">
      Marco Hilliges<br>
      Clara-Zetkin-Ring 55<br>
      15232 Frankfurt (Oder)<br>
      <br>
      {{ t("common.phone") }}: +49 174 1847047<br>
      E-Mail: <a href="mailto:marco.hilliges@gmx.de" class="link">marco.hilliges@gmx.de</a>
    </p>
  </section>
</template>
