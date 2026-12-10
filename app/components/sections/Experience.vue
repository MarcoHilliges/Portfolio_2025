<script setup lang="ts">
import { experience } from "~/data/portfolio";

const l = useL();
</script>

<template>
  <section id="erfahrung" class="page-wrap section">
    <p class="cmd">$ cat erfahrung.log</p>
    <ol class="flex flex-col gap-8">
      <li v-for="item in experience" :key="item.period.de" class="flex flex-wrap gap-x-8 gap-y-2">
        <p class="shrink-0 basis-[190px] font-mono text-sm text-acc">{{ l(item.period) }}</p>
        <div class="min-w-0 flex-1 basis-[420px]">
          <h2 class="mb-1.5 text-xl font-semibold text-bright">{{ l(item.title) }}</h2>
          <p class="text-soft">{{ l(item.text) }}</p>
        </div>
      </li>
    </ol>
  </section>
</template>
