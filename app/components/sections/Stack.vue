<script setup lang="ts">
import { stack } from "~/data/portfolio";
</script>

<template>
  <section id="stack" class="page-wrap section">
    <p class="cmd">$ cat stack.json</p>
    <pre class="overflow-x-auto rounded-xl border border-line bg-panel p-6 font-mono text-[15px] leading-loose text-soft sm:p-7"><code>{<template v-for="(group, index) in stack" :key="group.key">
  <span class="text-acc">"{{ group.key }}"</span>: [{{ group.items.map((item) => `"${item}"`).join(", ") }}]{{ index < stack.length - 1 ? "," : "" }}</template>
}</code></pre>
  </section>
</template>
