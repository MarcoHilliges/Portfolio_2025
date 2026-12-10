<script setup lang="ts">
const { t, locale } = useI18n();
const { siteUrl } = useRuntimeConfig().public;
const localePath = useLocalePath();

useSeoMeta({
  title: () => t("portfolio.metaTitle"),
  description: () => t("portfolio.metaDescription"),
  ogTitle: () => t("portfolio.metaTitle"),
  ogDescription: () => t("portfolio.metaDescription"),
  ogType: "website",
  ogUrl: () => `${siteUrl}${localePath("/")}`,
  ogImage: `${siteUrl}/og-image.png`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: () => t("portfolio.metaTitle"),
  ogLocale: () => (locale.value === "de" ? "de_DE" : "en_US"),
  twitterCard: "summary_large_image",
});
</script>

<template>
  <div>
    <SectionsHero />
    <SectionsExperience />
    <SectionsCaseStudy />
    <SectionsProjects />
    <SectionsStack />
    <SectionsHobbies />
    <SectionsContact />
  </div>
</template>
