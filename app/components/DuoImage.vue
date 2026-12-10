<script setup lang="ts">
/**
 * Bild im Terminal-Look: grün eingefärbt, mit Scanlines und flimmerndem Rauschen.
 * Beim Darüberfahren (in einer Elternkomponente mit `group`) im Original.
 */
const props = defineProps<{
  src: string;
  alt: string;
  eager?: boolean;
}>();

// Feste Pseudo-Zufallswerte je Bild, damit nicht alle Bilder gleichzeitig flackern
// (aus dem Bildpfad abgeleitet, also auf Server und Client gleich).
const seed = computed(() => [...props.src].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) % 9973, 7));
const spikeStyle = computed(() => ({
  animationDuration: `${14 + (seed.value % 9)}s`,
  animationDelay: `-${seed.value % 13}s`,
  backgroundPositionX: `${seed.value % 60}%`,
}));
const noiseStyle = computed(() => ({
  animationDelay: `-${(seed.value % 17) / 10}s, -${seed.value % 9}s`,
  animationDuration: `${0.45 + (seed.value % 4) / 10}s, ${6 + (seed.value % 5)}s`,
}));
</script>

<template>
  <div class="relative overflow-hidden bg-bg">
    <img
      :src="src"
      :alt="alt"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
      class="block h-full w-full object-cover contrast-125 grayscale transition duration-500 group-hover:contrast-100 group-hover:grayscale-0"
    >
    <div class="pointer-events-none absolute inset-0 bg-acc mix-blend-multiply transition-opacity duration-500 group-hover:opacity-0" />
    <div class="scanlines pointer-events-none absolute inset-0 transition-opacity duration-500 group-hover:opacity-0" />
    <div class="noise pointer-events-none absolute -inset-1/2 transition-opacity duration-500 group-hover:!opacity-0" :style="noiseStyle" aria-hidden="true" />
    <div class="spikes pointer-events-none absolute inset-0 group-hover:!opacity-0" :style="spikeStyle" aria-hidden="true" />
  </div>
</template>
