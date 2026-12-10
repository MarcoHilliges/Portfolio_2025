<script setup lang="ts">
import juggerPlaying from "~/assets/images/jugger-playing.webp";
import juggerProfile from "~/assets/images/jugger-profile.webp";

const { t } = useI18n();
</script>

<template>
  <section id="hobbys" class="page-wrap section">
    <p class="cmd">$ cat hobbys.txt</p>
    <div class="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
      <div>
        <h2 class="mb-4 text-[26px] font-semibold leading-tight text-bright sm:text-[32px]">{{ t("portfolio.hobbies.title") }}</h2>
        <p class="mb-4 max-w-[520px] text-[17px] text-soft">{{ t("portfolio.hobbies.jugger") }}</p>
        <p class="max-w-[520px] text-[17px] text-soft">{{ t("portfolio.hobbies.more") }}</p>
      </div>
      <div class="grid grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] items-end gap-4">
        <figure class="group overflow-hidden rounded-xl border border-line">
          <DuoImage :src="juggerProfile" :alt="t('portfolio.hobbies.altProfile')" class="aspect-[3/4]" />
        </figure>
        <figure class="group overflow-hidden rounded-xl border border-line">
          <DuoImage :src="juggerPlaying" :alt="t('portfolio.hobbies.altPlaying')" class="aspect-[4/3]" />
        </figure>
      </div>
    </div>
  </section>
</template>
