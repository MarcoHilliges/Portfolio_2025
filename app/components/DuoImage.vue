<script setup lang="ts">
/**
 * Bild im Terminal-Look: grün eingefärbt mit Scanlines,
 * beim Darüberfahren (in einer Elternkomponente mit `group`) im Original.
 */
defineProps<{
  src: string;
  alt: string;
  eager?: boolean;
}>();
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
  </div>
</template>
