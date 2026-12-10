<script setup lang="ts">
const { t } = useI18n();
const localePath = useLocalePath();
const route = useRoute();

const links = computed(() => [
  { hash: "#erfahrung", text: t("portfolio.nav.experience") },
  { hash: "#fallstudie", text: t("portfolio.nav.case") },
  { hash: "#projekte", text: t("portfolio.nav.projects") },
  { hash: "#stack", text: t("portfolio.nav.stack") },
  { hash: "#hobbys", text: t("portfolio.nav.hobbies") },
  { hash: "#kontakt", text: t("portfolio.nav.contact") },
]);

// Mobiles Menü: schließt beim Navigieren und mit Escape
const open = ref(false);
watch(() => route.fullPath, () => (open.value = false));
const onKey = (event: KeyboardEvent) => {
  if (event.key === "Escape") open.value = false;
};
onMounted(() => window.addEventListener("keydown", onKey));
onBeforeUnmount(() => window.removeEventListener("keydown", onKey));
</script>

<template>
  <header class="relative z-30 border-b border-line bg-bg/95 backdrop-blur md:sticky md:top-0">
    <div class="page-wrap flex items-center justify-between gap-4 py-4 font-mono text-sm">
      <NuxtLink :to="localePath('/')" class="font-bold text-acc">~/marco-hilliges</NuxtLink>

      <nav class="hidden gap-x-5 text-dim md:flex" :aria-label="t('portfolio.menu.label')">
        <NuxtLink
          v-for="link in links"
          :key="link.hash"
          :to="{ path: localePath('/'), hash: link.hash }"
          class="transition-colors hover:text-acc"
        >
          {{ link.text }}
        </NuxtLink>
      </nav>

      <div class="flex items-center gap-2">
        <LangSwitch />
        <button
          type="button"
          class="inline-flex h-11 items-center rounded-lg border border-line bg-panel px-3 font-mono text-[13px] transition-colors hover:border-dim md:hidden"
          :aria-expanded="open"
          aria-controls="mobile-menu"
          @click="open = !open"
        >
          $ {{ open ? "close" : "menu" }}
        </button>
      </div>
    </div>

    <nav
      v-show="open"
      id="mobile-menu"
      class="border-t border-dashed border-line md:hidden"
      :aria-label="t('portfolio.menu.label')"
    >
      <ul class="page-wrap flex flex-col py-2 font-mono text-[15px]">
        <li v-for="link in links" :key="link.hash">
          <NuxtLink
            :to="{ path: localePath('/'), hash: link.hash }"
            class="flex h-11 items-center text-dim transition-colors hover:text-acc"
            @click="open = false"
          >
            <span class="mr-2 text-acc">&gt;</span>{{ link.text }}
          </NuxtLink>
        </li>
      </ul>
    </nav>
  </header>
</template>
