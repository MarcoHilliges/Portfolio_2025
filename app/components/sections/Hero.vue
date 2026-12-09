<script setup lang="ts">
const { t } = useI18n();
const localePath = useLocalePath();
</script>

<template>
  <section id="start" class="page-wrap pb-20 pt-20 sm:pb-24 sm:pt-28">
    <p class="mb-6 font-mono text-[15px] text-dim">
      <span class="text-acc">marco@hilliges</span>:~$ whoami
    </p>
    <h1 class="font-mono text-[clamp(40px,8vw,72px)] font-extrabold leading-[1.05] tracking-tight text-bright">
      Marco Hilliges<span class="cursor text-acc" aria-hidden="true">_</span>
    </h1>
    <p class="mt-6 max-w-[720px] text-lg text-soft sm:text-[21px] sm:leading-relaxed">
      {{ t("portfolio.hero.lead") }}
    </p>
    <div class="mt-10 flex flex-wrap gap-3">
      <NuxtLink :to="{ path: localePath('/'), hash: '#projekte' }" class="btn-primary">{{ t("portfolio.hero.projects") }}</NuxtLink>
      <NuxtLink :to="{ path: localePath('/'), hash: '#kontakt' }" class="btn-ghost">{{ t("portfolio.hero.contact") }}</NuxtLink>
    </div>
  </section>
</template>
