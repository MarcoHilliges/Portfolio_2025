<script setup lang="ts">
import profileImg from "~/assets/images/profile.webp";

const { t } = useI18n();
const localePath = useLocalePath();
</script>

<template>
  <section id="start" class="page-wrap grid items-center gap-12 pb-20 pt-16 sm:pb-24 sm:pt-24 md:grid-cols-[minmax(0,1fr)_auto]">
    <div>
      <p class="mb-6 font-mono text-[15px] text-dim">
        <span class="text-acc">marco@hilliges</span>:~$ whoami
      </p>
      <h1 class="font-mono text-[clamp(40px,8vw,72px)] font-extrabold leading-[1.05] tracking-tight text-bright">
        Marco Hilliges<span class="cursor text-acc" aria-hidden="true">_</span>
      </h1>
      <p class="mt-6 max-w-[680px] text-lg text-soft sm:text-[21px] sm:leading-relaxed">
        {{ t("portfolio.hero.lead") }}
      </p>
      <div class="mt-10 flex flex-wrap gap-3">
        <NuxtLink :to="{ path: localePath('/'), hash: '#projekte' }" class="btn-primary">{{ t("portfolio.hero.projects") }}</NuxtLink>
        <NuxtLink :to="{ path: localePath('/'), hash: '#kontakt' }" class="btn-ghost">{{ t("portfolio.hero.contact") }}</NuxtLink>
      </div>
    </div>

    <figure class="group order-first w-[200px] overflow-hidden rounded-xl border border-line bg-panel sm:w-[240px] md:order-none md:w-[280px]">
      <figcaption class="flex items-center gap-1.5 border-b border-line px-3 py-2 font-mono text-xs text-dim">
        <span class="h-2.5 w-2.5 rounded-full bg-line" />
        <span class="h-2.5 w-2.5 rounded-full bg-line" />
        <span class="h-2.5 w-2.5 rounded-full bg-line" />
        <span class="ml-2">profile.png</span>
      </figcaption>
      <DuoImage :src="profileImg" :alt="t('portfolio.hero.photoAlt')" eager class="aspect-square" />
    </figure>
  </section>
</template>
