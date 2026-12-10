<script setup lang="ts">
const { t, locale } = useI18n();
const localePath = useLocalePath();

useSeoMeta({
  title: () => `${t("common.data-protection")} | Marco Hilliges`,
  robots: "noindex",
});
</script>

<template>
  <section class="legal page-wrap py-16">
    <NuxtLink :to="localePath('/')" class="mb-10 inline-block font-mono text-sm text-dim hover:text-acc">{{ t("common.back") }}</NuxtLink>

    <h1>Datenschutzerklärung</h1>
    <p v-if="locale === 'en'" class="font-mono text-sm">This privacy policy is only available in German.</p>

    <p>
      Diese Seite ist ein persönliches Portfolio. Ich halte die Datenverarbeitung so gering wie möglich: Es gibt keine
      Cookies, kein Tracking, keine Analyse-Tools, keine Werbung und kein Kontaktformular. Schriften, Bilder und die
      3D-Ansicht werden direkt von meinem Server geladen, nicht von Diensten Dritter.
    </p>

    <h2>1. Verantwortlicher</h2>
    <p>
      Marco Hilliges<br>
      Clara-Zetkin-Ring 55<br>
      15232 Frankfurt (Oder)<br>
      E-Mail: <a href="mailto:marco.hilliges@gmx.de">marco.hilliges@gmx.de</a>
    </p>

    <h2>2. Hosting und Server-Logdateien</h2>
    <p>
      Die Seite liegt auf einem Server der Hetzner Online GmbH, Industriestr. 25, 91710 Gunzenhausen, Deutschland. Mit
      Hetzner besteht ein Vertrag zur Auftragsverarbeitung nach Art. 28 DSGVO.
    </p>
    <p>Bei jedem Aufruf speichert der Webserver automatisch folgende Angaben in Logdateien:</p>
    <ul>
      <li>IP-Adresse des aufrufenden Geräts</li>
      <li>Datum und Uhrzeit des Zugriffs</li>
      <li>aufgerufene Seite oder Datei</li>
      <li>übertragene Datenmenge und HTTP-Statuscode</li>
      <li>die Seite, von der aus der Aufruf erfolgte (Referrer)</li>
      <li>Browser und Betriebssystem (User-Agent)</li>
    </ul>
    <p>
      Diese Daten brauche ich, um die Seite auszuliefern, technische Fehler zu finden und den Server vor Missbrauch zu
      schützen. Rechtsgrundlage ist mein berechtigtes Interesse nach Art. 6 Abs. 1 lit. f DSGVO. Die Logdateien werden
      nach spätestens 14 Tagen gelöscht, es sei denn, ein Eintrag muss zur Aufklärung eines konkreten Sicherheitsvorfalls
      länger aufbewahrt werden. Eine Zusammenführung mit anderen Daten findet nicht statt.
    </p>

    <h2>3. Kontakt per E-Mail</h2>
    <p>
      Wenn du mir eine E-Mail schreibst, verarbeite ich deine Adresse und den Inhalt der Nachricht, um dir zu antworten.
      Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit es um ein mögliches Vertragsverhältnis geht, ansonsten mein
      berechtigtes Interesse an der Beantwortung nach Art. 6 Abs. 1 lit. f DSGVO. Ich lösche die Nachricht, sobald die
      Anfrage erledigt ist und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.
    </p>

    <h2>4. Links zu anderen Seiten</h2>
    <p>
      Die Seite verlinkt auf GitHub, LinkedIn und auf Demos meiner Projekte. Diese Inhalte werden erst geladen, wenn du
      einen Link anklickst. Ab dann gelten die Datenschutzbestimmungen der jeweiligen Anbieter.
    </p>

    <h2>5. Verschlüsselung</h2>
    <p>
      Die Verbindung zur Seite ist per TLS verschlüsselt. Du erkennst das an „https://“ in der Adresszeile.
    </p>

    <h2>6. Deine Rechte</h2>
    <p>Du hast jederzeit das Recht auf</p>
    <ul>
      <li>Auskunft über deine gespeicherten Daten (Art. 15 DSGVO),</li>
      <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO),</li>
      <li>Löschung (Art. 17 DSGVO),</li>
      <li>Einschränkung der Verarbeitung (Art. 18 DSGVO),</li>
      <li>Datenübertragbarkeit (Art. 20 DSGVO) und</li>
      <li>Widerspruch gegen Verarbeitungen, die auf meinem berechtigten Interesse beruhen (Art. 21 DSGVO).</li>
    </ul>
    <p>Schreib mir dazu einfach eine E-Mail.</p>
    <p>
      Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77 DSGVO). Für mich zuständig ist:
    </p>
    <p>
      Die Landesbeauftragte für den Datenschutz und für das Recht auf Akteneinsicht Brandenburg<br>
      Stahnsdorfer Damm 77<br>
      14532 Kleinmachnow<br>
      <a href="https://www.lda.brandenburg.de" target="_blank" rel="noopener">www.lda.brandenburg.de</a>
    </p>

    <h2>7. Änderungen</h2>
    <p>
      Wenn sich an der Seite etwas ändert, das den Datenschutz betrifft, passe ich diese Erklärung an.
    </p>
    <p class="font-mono text-sm">Stand: Dezember 2026</p>
  </section>
</template>

<style scoped>
.legal :deep(h1) { @apply mb-8 font-mono text-4xl font-extrabold text-bright; }
.legal :deep(h2) { @apply mb-3 mt-10 text-2xl font-semibold text-bright; }
.legal :deep(p), .legal :deep(li) { @apply mb-3 max-w-[760px] text-soft; }
.legal :deep(ul) { @apply mb-4 list-disc pl-6; }
.legal :deep(a) { @apply underline decoration-line underline-offset-4 hover:text-acc; overflow-wrap: anywhere; }
</style>
