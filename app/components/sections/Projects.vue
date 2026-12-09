<script setup lang="ts">
import { archive, projects } from "~/data/portfolio";

const { t } = useI18n();
const l = useL();
</script>

<template>
  <section id="projekte" class="page-wrap section">
    <p class="cmd">$ ls -l projekte/</p>
    <div class="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))]">
      <article v-for="project in projects" :key="project.name" class="card flex flex-col">
        <p
          class="mb-3.5 font-mono text-xs"
          :class="project.status === 'live' ? 'text-acc' : 'text-warn'"
        >
          {{ project.status === "live" ? "●" : "◐" }} {{ t(`portfolio.projects.${project.status}`) }}
        </p>
        <h3 class="mb-2 text-xl font-semibold text-bright">{{ project.name }}</h3>
        <p class="mb-4 flex-1 text-[15px] text-soft">{{ l(project.text) }}</p>
        <p class="font-mono text-[13px] text-dim">
          {{ project.tags }}
          <template v-if="project.demo">
            · <a :href="project.demo" target="_blank" rel="noopener" class="link text-ink">{{ t("portfolio.projects.demo") }} ↗</a>
          </template>
          <template v-if="project.code">
            · <a :href="project.code" target="_blank" rel="noopener" class="link text-ink">{{ t("portfolio.projects.code") }} ↗</a>
          </template>
        </p>
      </article>
    </div>
    <p class="mt-6 font-mono text-[13px] text-dim">
      {{ t("portfolio.projects.archive") }}
      <template v-for="item in archive" :key="item.name">
        <a :href="item.url" target="_blank" rel="noopener" class="link ml-3 inline-block">{{ item.name }}</a>
      </template>
    </p>
  </section>
</template>
