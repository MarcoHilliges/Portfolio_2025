import imgZeiterfassung from "~/assets/images/zeiterfassung.webp";
import imgElPolloLoco from "~/assets/images/el-pollo-loco.webp";
import imgPokedex from "~/assets/images/pokedex.webp";
import imgJoin from "~/assets/images/join.webp";
import imgRingOfFire from "~/assets/images/ring-of-fire.webp";
import imgCrm from "~/assets/images/crm.webp";

export type Localized = { de: string; en: string };

export const contact = {
  email: "marco.hilliges@gmx.de",
  github: "https://github.com/MarcoHilliges",
  linkedin: "https://www.linkedin.com/in/marco-hilliges",
};

export const experience: {
  period: Localized;
  title: Localized;
  text: Localized;
}[] = [
  {
    period: { de: "seit 04/2026", en: "since 04/2026" },
    title: { de: "IoT Cloud Developer bei Lucksmith e.K.", en: "IoT Cloud Developer at Lucksmith e.K." },
    text: {
      de: "Hier habe ich einen Prototyp komplett selbst entwickelt: erst mit Kleinbauteilen auf dem Tisch, dann das Gehäuse in Fusion 360, die Software samt Treibern für den Milk-V Duo S und am Ende die Platinen in KiCad und EasyEDA. Zurzeit überarbeite ich eine Anwendung mit Vue und PHP.",
      en: "I built a prototype entirely on my own: first with small components on the desk, then the enclosure in Fusion 360, the software and drivers for the Milk-V Duo S, and finally the circuit boards in KiCad and EasyEDA. Right now I'm reworking an app built with Vue and PHP.",
    },
  },
  {
    period: { de: "11/2022 bis 09/2025", en: "11/2022 to 09/2025" },
    title: { de: "Software-Entwickler bei Sellerpoint GmbH", en: "Software Developer at Sellerpoint GmbH" },
    text: {
      de: "Angefangen habe ich mit Komponenten in Nuxt 2 und 3. Mit der Zeit habe ich immer mehr vom Frontend übernommen und am Ende die komplette Neuentwicklung in Nuxt 3 geleitet, als Monorepo mit GraphQL und Mock-Server.",
      en: "I started out building components in Nuxt 2 and 3. Over time I took on more and more of the frontend, and in the end I led the complete rebuild in Nuxt 3 as a monorepo with GraphQL and a mock server.",
    },
  },
  {
    period: { de: "05/2022 bis 08/2022", en: "05/2022 to 08/2022" },
    title: { de: "Weiterbildung bei der Developer Akademie", en: "Frontend training at Developer Akademie" },
    text: {
      de: "Vier Monate Vollzeit, jede Menge Praxisprojekte und regelmäßige Code-Reviews von erfahrenen Entwicklern.",
      en: "Four months full-time, lots of hands-on projects and regular code reviews from experienced developers.",
    },
  },
  {
    period: { de: "2005 bis 2022", en: "2005 to 2022" },
    title: { de: "Mechatronik, Kfz-Technik und Diagnose", en: "Mechatronics, cars and diagnostics" },
    text: {
      de: "Ausbildung zum Mechatroniker, dann zum Kfz-Mechatroniker (mit 1,0 und als Kammersieger) und die Meisterprüfung in Kfz-Technik. Danach ein Jahr als Lehrer und vier Jahre als Diagnosespezialist für Elektrik und Elektronik an Lkw.",
      en: "Trained as a mechatronics technician, then as an automotive mechatronics technician (top grade and best in my chamber), and passed the master craftsman exam in automotive engineering. After that a year as a teacher and four years as a diagnostics specialist for truck electrics and electronics.",
    },
  },
];

export const caseSteps: { key: "parts" | "case" | "mod" | "pcb"; label: Localized; title: Localized; text: Localized; tags: string }[] = [
  {
    key: "parts",
    label: { de: "prototyp", en: "prototype" },
    title: { de: "Erst mal ausprobieren", en: "Try it out first" },
    text: {
      de: "Am Anfang steht eine grobe Idee. Mit ein paar Kleinbauteilen baue ich einen ersten Aufbau und sehe schnell, ob das Konzept funktioniert.",
      en: "It all starts with a rough idea. A handful of small components make up a first build, and I quickly see whether the concept works.",
    },
    tags: "",
  },
  {
    key: "case",
    label: { de: "gehäuse", en: "enclosure" },
    title: { de: "Ein Gehäuse drumherum", en: "A case around it" },
    text: {
      de: "In Fusion 360 konstruiere ich das Gehäuse passend zur Elektronik, mit Deckel, Boden, Befestigungen und Öffnungen für die Anschlüsse.",
      en: "In Fusion 360 I design the enclosure to fit the electronics, with a lid, a base, mounting points and openings for the connectors.",
    },
    tags: "fusion 360",
  },
  {
    key: "mod",
    label: { de: "software", en: "software" },
    title: { de: "Software bis runter zum Treiber", en: "Software all the way down to the driver" },
    text: {
      de: "Das Rechenmodul ist das Herz des Geräts. Die Software dafür habe ich selbst geschrieben, inklusive eigener Treiber für den Milk-V Duo S.",
      en: "The compute module is the heart of the device. I wrote the software for it myself, including my own drivers for the Milk-V Duo S.",
    },
    tags: "c++, milk-v duo s",
  },
  {
    key: "pcb",
    label: { de: "platine", en: "pcb" },
    title: { de: "Die eigene Platine", en: "My own circuit board" },
    text: {
      de: "Zum Schluss wird aus dem Steckaufbau eine richtige Platine. Schaltplan und Layout mache ich in KiCad und EasyEDA.",
      en: "Finally the breadboard turns into a real circuit board. I do the schematic and layout in KiCad and EasyEDA.",
    },
    tags: "kicad, easyeda",
  },
];

export const projects: {
  name: string;
  status: "live" | "wip";
  text: Localized;
  tags: string;
  image?: string;
  demo?: string;
  code?: string;
}[] = [
  {
    name: "Zeiterfassung",
    status: "live",
    text: {
      de: "Eine kleine Web-App, mit der ich meine Arbeitszeit erfasse. Die Daten verlassen dabei nie das Gerät.",
      en: "A small web app for tracking my working hours. The data never leaves the device.",
    },
    tags: "vue, typescript",
    image: imgZeiterfassung,
    demo: "https://zeiterfassung.marcos-tech.de/",
    code: "https://github.com/MarcoHilliges/zeiterfassung",
  },
  {
    name: "Smart Home System",
    status: "wip",
    text: {
      de: "Selbstgebaute Sensoren mit Mikrocontrollern und ein Dashboard, auf dem ich alle Werte sehe und Geräte steuern kann.",
      en: "Homemade microcontroller sensors and a dashboard where I can see every reading and control my devices.",
    },
    tags: "c++, node.js, esp32",
  },
  {
    name: "CAN-Bus-Monitor",
    status: "wip",
    text: {
      de: "Ein ESP32 an der OBD-Buchse liest Fahrzeugdaten aus und zeigt sie auf einem kleinen Display an.",
      en: "An ESP32 plugged into the OBD port reads vehicle data and shows it on a small display.",
    },
    tags: "c++, esp32, can",
  },
];

export const archive: { name: string; text: Localized; image: string; demo?: string; code: string }[] = [
  {
    name: "El Pollo Loco",
    text: { de: "Ein kleines Jump and Run", en: "A little jump and run game" },
    image: imgElPolloLoco,
    demo: "https://elpolloloco.marcos-tech.de/",
    code: "https://github.com/MarcoHilliges/PolloLoco",
  },
  {
    name: "Pokedex",
    text: { de: "Holt seine Daten aus einer REST-API", en: "Pulls its data from a REST API" },
    image: imgPokedex,
    demo: "https://pokedex.marcos-tech.de/",
    code: "https://github.com/MarcoHilliges/Pokedex",
  },
  {
    name: "Join",
    text: { de: "Kanban-Board, im Team gebaut", en: "Kanban board, built as a team" },
    image: imgJoin,
    demo: "https://join.marcos-tech.de/",
    code: "https://github.com/normanrahmel/Join-Kanban-board",
  },
  {
    name: "Ring of Fire",
    text: { de: "Kartenspiel für einen Abend mit Freunden", en: "A card game for a night with friends" },
    image: imgRingOfFire,
    demo: "https://ring-of-fire-2153a.web.app/",
    code: "https://github.com/MarcoHilliges/Ring-of-Fire",
  },
  {
    name: "Simple CRM",
    text: { de: "Kundenverwaltung mit Angular und Firebase", en: "Customer management with Angular and Firebase" },
    image: imgCrm,
    demo: "https://simple-crm-ade31.web.app/",
    code: "https://github.com/MarcoHilliges/simple-crm",
  },
];

export const stack: { key: string; items: string[] }[] = [
  { key: "embedded", items: ["C++", "Milk-V Duo S", "ESP32", "Arduino", "Raspberry Pi"] },
  { key: "hardware", items: ["KiCad", "EasyEDA", "Fusion 360"] },
  { key: "frontend", items: ["Vue", "Nuxt", "TypeScript", "Tailwind", "GraphQL"] },
  { key: "backend", items: ["PHP", "Node.js", "Docker", "MySQL"] },
  { key: "tools", items: ["Git", "GitHub", "Figma", "Scrum"] },
];
