<script setup lang="ts">
import { contact } from "~/data/portfolio";

const { t } = useI18n();
const localePath = useLocalePath();
</script>

<template>
  <footer class="border-t border-dashed border-line">
    <div class="page-wrap flex flex-wrap justify-between gap-4 py-8 font-mono text-[13px] text-dim">
      <span>© {{ new Date().getFullYear() }} Marco Hilliges</span>
      <nav class="flex flex-wrap gap-6">
        <a :href="contact.github" target="_blank" rel="noopener" class="hover:text-acc">github</a>
        <a :href="contact.linkedin" target="_blank" rel="noopener" class="hover:text-acc">linkedin</a>
        <NuxtLink :to="localePath('/imprint')" class="hover:text-acc">{{ t("common.imprint").toLowerCase() }}</NuxtLink>
        <NuxtLink :to="localePath('/data-protection')" class="hover:text-acc">{{ t("common.data-protection").toLowerCase() }}</NuxtLink>
      </nav>
    </div>
  </footer>
</template>
