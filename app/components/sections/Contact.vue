<script setup lang="ts">
import { contact } from "~/data/portfolio";

const { t } = useI18n();
</script>

<template>
  <section id="kontakt" class="page-wrap section pb-20">
    <p class="cmd">$ mail --to</p>
    <p class="mb-3 text-soft">{{ t("portfolio.contact.lead") }}</p>
    <a
      :href="`mailto:${contact.email}`"
      class="break-all font-mono text-[clamp(24px,5vw,44px)] font-bold text-bright transition-colors hover:text-acc"
    >
      {{ contact.email }}
    </a>
  </section>
</template>
