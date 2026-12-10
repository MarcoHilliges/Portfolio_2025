<script setup lang="ts">
import { archive, projects } from "~/data/portfolio";

const { t } = useI18n();
const l = useL();
</script>

<template>
  <section id="projekte" class="page-wrap section">
    <p class="cmd">$ ls -l projekte/</p>
    <div class="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))]">
      <article v-for="project in projects" :key="project.name" class="card group flex flex-col overflow-hidden p-0">
        <DuoImage v-if="project.image" :src="project.image" :alt="`Screenshot ${project.name}`" class="aspect-[16/10] border-b border-line" />
        <div
          v-else
          class="flex aspect-[16/10] items-center justify-center border-b border-dashed border-line font-mono text-[13px] text-dim"
          aria-hidden="true"
        >
          &gt; preview pending<span class="cursor text-warn">_</span>
        </div>
        <div class="flex flex-1 flex-col p-6">
          <p
            class="mb-3.5 font-mono text-xs"
            :class="project.status === 'live' ? 'text-acc' : 'text-warn'"
          >
            {{ project.status === "live" ? "●" : "◐" }} {{ t(`portfolio.projects.${project.status}`) }}
          </p>
          <h3 class="mb-2 text-xl font-semibold text-bright">{{ project.name }}</h3>
          <p class="mb-4 flex-1 text-[15px] text-soft">{{ l(project.text) }}</p>
          <p class="font-mono text-[13px] text-dim">{{ project.tags }}</p>
          <p v-if="project.demo || project.code" class="mt-2 flex gap-5 font-mono text-[13px]">
            <a v-if="project.demo" :href="project.demo" target="_blank" rel="noopener" class="link text-ink">{{ t("portfolio.projects.demo") }} ↗</a>
            <a v-if="project.code" :href="project.code" target="_blank" rel="noopener" class="link text-ink">{{ t("portfolio.projects.code") }} ↗</a>
          </p>
        </div>
      </article>
    </div>

    <p class="cmd mb-5 mt-14">$ ls {{ t("portfolio.projects.archive") }}</p>
    <ul class="grid gap-4 [grid-template-columns:repeat(auto-fill,minmax(min(100%,180px),1fr))]">
      <li v-for="item in archive" :key="item.name" class="group overflow-hidden rounded-lg border border-line bg-panel">
        <DuoImage :src="item.image" :alt="`Screenshot ${item.name}`" class="aspect-[3/2] border-b border-line" />
        <div class="p-4">
          <h3 class="font-semibold text-bright">{{ item.name }}</h3>
          <p class="mb-2 text-sm text-soft">{{ l(item.text) }}</p>
          <p class="flex gap-4 font-mono text-xs">
            <a v-if="item.demo" :href="item.demo" target="_blank" rel="noopener" class="link text-ink">{{ t("portfolio.projects.demo") }} ↗</a>
            <a v-if="item.code" :href="item.code" target="_blank" rel="noopener" class="link text-ink">{{ t("portfolio.projects.code") }} ↗</a>
          </p>
        </div>
      </li>
    </ul>
  </section>
</template>
