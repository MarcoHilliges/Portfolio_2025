<script setup lang="ts">
import { caseSteps } from "~/data/portfolio";

const { t } = useI18n();
const l = useL();

const story = ref<HTMLElement | null>(null);
const stepEls = ref<HTMLElement[]>([]);
const active = ref(-1);
const progress = ref(0);

const labels = computed(() => ({
  lid: t("portfolio.case.labels.lid"),
  base: t("portfolio.case.labels.base"),
  pcb: t("portfolio.case.labels.pcb"),
  mod: t("portfolio.case.labels.mod"),
  parts: t("portfolio.case.labels.parts"),
}));

function update() {
  if (!story.value) return;
  const box = story.value.getBoundingClientRect();
  const span = Math.max(1, box.height - window.innerHeight);
  progress.value = Math.min(1, Math.max(0, -box.top / span));
  let current = -1;
  stepEls.value.forEach((el, index) => {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.62) current = index;
  });
  active.value = current;
}

onMounted(() => {
  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", update);
  window.removeEventListener("resize", update);
});
</script>

<template>
  <section id="fallstudie" class="section">
    <div class="page-wrap">
      <p class="cmd">$ cat fallstudie/iot-geraet.md</p>
      <h2 class="max-w-[880px] font-mono text-[clamp(30px,4.6vw,48px)] font-extrabold leading-[1.1] text-bright">
        {{ t("portfolio.case.title") }}
      </h2>
      <p class="mt-5 max-w-[680px] text-lg text-soft">{{ t("portfolio.case.lead") }}</p>
      <p class="mt-5 inline-block rounded-lg border border-line px-3 py-1.5 font-mono text-[13px] text-dim">
        {{ t("portfolio.case.note") }}
      </p>
    </div>

    <div ref="story" class="page-wrap grid grid-cols-1 gap-x-12 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
      <div
        class="sticky top-0 z-10 h-[52svh] border-b border-dashed border-line bg-bg md:top-[77px] md:h-[calc(100svh-77px)] md:border-none md:bg-transparent"
      >
        <ClientOnly>
          <LazyExplodedDevice
          :progress="progress"
          :active="active >= 0 ? caseSteps[active]!.key : null"
          :labels="labels"
          :label="t('portfolio.case.canvasLabel')"
          />
        </ClientOnly>
        <div class="absolute inset-x-0 bottom-6 flex justify-center gap-2" aria-hidden="true">
          <i
            v-for="(step, index) in caseSteps"
            :key="step.key"
            class="h-[3px] w-8 rounded-sm transition-colors"
            :class="index <= active ? 'bg-acc' : 'bg-line'"
          />
        </div>
      </div>

      <div class="pb-[24svh] pt-[2svh] md:pb-[30vh] md:pt-[20vh]">
        <article
          v-for="(step, index) in caseSteps"
          :key="step.key"
          ref="stepEls"
          class="flex min-h-[48svh] flex-col justify-center transition-opacity duration-500 md:min-h-[78vh]"
          :class="index === active ? 'opacity-100' : 'opacity-35'"
        >
          <p class="mb-2.5 font-mono text-sm text-acc">0{{ index + 1 }} / {{ l(step.label) }}</p>
          <h3 class="mb-3 text-[26px] font-semibold leading-tight text-bright md:text-[32px]">{{ l(step.title) }}</h3>
          <p class="max-w-[460px] text-[17px] text-soft">{{ l(step.text) }}</p>
          <p v-if="step.tags" class="mt-4 font-mono text-[13px] text-dim">{{ step.tags }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
