export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  modules: [
    "@nuxt/eslint",
    "@nuxtjs/robots",
    "@nuxtjs/i18n",
    "@nuxtjs/tailwindcss",
  ],

  css: [
    "@fontsource-variable/inter",
    "@fontsource-variable/jetbrains-mono",
    "~/assets/css/main.css",
  ],

  app: {
    head: {
      htmlAttrs: { lang: "de" },
      meta: [
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "theme-color", content: "#0B0F14" },
      ],
      link: [
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
        { rel: "icon", type: "image/x-icon", href: "/favicon.ico", sizes: "48x48" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      ],
    },
  },

  i18n: {
    vueI18n: "./i18n.config.ts",
    defaultLocale: "de",
    strategy: "prefix_except_default",
    locales: [
      { code: "de", language: "de-DE", name: "Deutsch" },
      { code: "en", language: "en-US", name: "English" },
    ],
    detectBrowserLanguage: false,
  },

  runtimeConfig: {
    public: {
      // Öffentliche Adresse der Seite, z. B. für das Vorschaubild beim Teilen.
      // Lässt sich beim Bauen mit NUXT_PUBLIC_SITE_URL überschreiben.
      siteUrl: "https://marcos-tech.de",
    },
  },

  tailwindcss: {
    cssPath: false,
  },
});
