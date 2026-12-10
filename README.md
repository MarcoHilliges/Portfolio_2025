# Portfolio Marco Hilliges

Persönliche Portfolio-Seite im Terminal-Look – Software-Entwicklung zwischen Hardware und Web.

## Stack

- [Nuxt 4](https://nuxt.com) mit statischer Generierung (`nuxt generate`)
- Tailwind CSS
- `@nuxtjs/i18n` – Deutsch unter `/`, Englisch unter `/en`
- [three.js](https://threejs.org) für die 3D-Explosionsansicht in der Fallstudie
- Schriften lokal eingebunden (Inter, JetBrains Mono via Fontsource) – keine Anfragen an Google

## Inhalte pflegen

- Werdegang, Fallstudien-Schritte, Projekte, Archiv und Stack: `app/data/portfolio.ts`
- Kurze Oberflächentexte (Navigation, Hero, Meta-Tags): `i18n/locales/{de,en}/portfolio.json`
- Bilder: Originale liegen in `assets-src/images`, eingebunden werden verkleinerte WebP-Dateien aus `app/assets/images`
- 3D-Modell: `app/components/ExplodedDevice.vue` – das symbolische Gerät wird dort aus Grundformen gebaut

## Entwicklung

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm generate   # statische Seite in .output/public
pnpm preview
```

Empfohlene VS-Code-Erweiterung: `lokalise.i18n-ally`
