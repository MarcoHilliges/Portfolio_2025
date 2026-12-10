<script setup lang="ts">
const { t } = useI18n();

useSeoMeta({
  title: () => t("portfolio.metaTitle"),
  description: () => t("portfolio.metaDescription"),
  ogTitle: () => t("portfolio.metaTitle"),
  ogDescription: () => t("portfolio.metaDescription"),
  ogType: "website",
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
