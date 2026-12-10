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
    period: { de: "04/2026 – heute", en: "04/2026 – today" },
    title: { de: "IoT Cloud Developer · Lucksmith e.K.", en: "IoT Cloud Developer · Lucksmith e.K." },
    text: {
      de: "Prototyp von der Idee bis zur Platine: Aufbau mit Kleinbauteilen, Gehäuse in Fusion 360, Software und Treiber für den Milk-V Duo S, Leiterplatten in KiCad und EasyEDA. Aktuell Überarbeitung einer Anwendung mit Vue und PHP.",
      en: "A prototype from idea to circuit board: breadboard build with small components, enclosure in Fusion 360, software and drivers for the Milk-V Duo S, PCBs in KiCad and EasyEDA. Currently reworking an application built with Vue and PHP.",
    },
  },
  {
    period: { de: "11/2022 – 09/2025", en: "11/2022 – 09/2025" },
    title: { de: "Software-Entwickler · Sellerpoint GmbH", en: "Software Developer · Sellerpoint GmbH" },
    text: {
      de: "Nuxt-Komponenten in Nuxt 2 und 3, danach Verantwortung für große Teile des Frontends. Leitung der Neuentwicklung in Nuxt 3 als Monorepo mit GraphQL und Mock-Server.",
      en: "Nuxt components in Nuxt 2 and 3, then responsibility for large parts of the frontend. Led the rebuild in Nuxt 3 as a monorepo with GraphQL and a mock server.",
    },
  },
  {
    period: { de: "05/2022 – 08/2022", en: "05/2022 – 08/2022" },
    title: { de: "Frontend-Weiterbildung · Developer Akademie", en: "Frontend training · Developer Akademie" },
    text: {
      de: "Vollzeit, viele Praxisprojekte, regelmäßige Code-Reviews durch erfahrene Entwickler.",
      en: "Full-time, many hands-on projects, regular code reviews by experienced developers.",
    },
  },
  {
    period: { de: "2005 – 2022", en: "2005 – 2022" },
    title: { de: "Mechatronik, Kfz-Technik & Diagnose", en: "Mechatronics, automotive & diagnostics" },
    text: {
      de: "Mechatroniker, Kfz-Mechatroniker (Note 1,0, Kammersieger), Meister Kfz-Technik, Lehrer, Diagnosespezialist für Lkw-Elektrik und -Elektronik.",
      en: "Mechatronics technician, automotive mechatronics technician (top grade, chamber winner), master craftsman in automotive engineering, teacher, diagnostics specialist for truck electrics and electronics.",
    },
  },
];

export const caseSteps: { key: "parts" | "case" | "mod" | "pcb"; label: Localized; title: Localized; text: Localized; tags: string }[] = [
  {
    key: "parts",
    label: { de: "prototyp", en: "prototype" },
    title: { de: "Von der Idee zum ersten Aufbau", en: "From idea to first build" },
    text: {
      de: "Am Anfang steht eine grobe Idee. Mit Kleinbauteilen entsteht der erste funktionierende Aufbau – hier zeigt sich, ob das Konzept trägt.",
      en: "It starts with a rough idea. Small components turn it into a first working build – this is where the concept proves itself.",
    },
    tags: "",
  },
  {
    key: "case",
    label: { de: "gehäuse", en: "enclosure" },
    title: { de: "Konstruiert in Fusion 360", en: "Designed in Fusion 360" },
    text: {
      de: "Das Gehäuse wird um die Elektronik herum konstruiert: Deckel und Boden, Befestigungen und Öffnungen für Anschlüsse.",
      en: "The enclosure is designed around the electronics: lid and base, mounting points and openings for connectors.",
    },
    tags: "fusion 360",
  },
  {
    key: "mod",
    label: { de: "software", en: "software" },
    title: { de: "Software bis hinunter zum Treiber", en: "Software down to the driver" },
    text: {
      de: "Das Rechenmodul ist das Herz des Geräts. Programmiert habe ich die Software inklusive eigener Treiber für den Milk-V Duo S.",
      en: "The compute module is the heart of the device. I wrote the software including custom drivers for the Milk-V Duo S.",
    },
    tags: "c++ · milk-v duo s",
  },
  {
    key: "pcb",
    label: { de: "platine", en: "pcb" },
    title: { de: "Die eigene Leiterplatte", en: "A custom circuit board" },
    text: {
      de: "Zum Schluss wird aus dem Steckaufbau eine Platine: Schaltplan und Layout entstehen in KiCad und EasyEDA.",
      en: "Finally the breadboard becomes a PCB: schematic and layout are done in KiCad and EasyEDA.",
    },
    tags: "kicad · easyeda",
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
      de: "Arbeitszeit-Tracker als Web-App. Die Daten bleiben lokal auf dem Gerät.",
      en: "Working-time tracker as a web app. Data stays on the device.",
    },
    tags: "vue · typescript",
    image: imgZeiterfassung,
    demo: "https://zeiterfassung.marcos-tech.de/",
    code: "https://github.com/MarcoHilliges/zeiterfassung",
  },
  {
    name: "Smart Home System",
    status: "wip",
    text: {
      de: "Eigene Sensoren mit Mikrocontrollern und eine Oberfläche, die Messwerte zeigt und Geräte steuert.",
      en: "Custom microcontroller sensors and a dashboard that shows readings and controls devices.",
    },
    tags: "c++ · node.js · esp32",
  },
  {
    name: "CAN-Bus-Monitor",
    status: "wip",
    text: {
      de: "Ein ESP32 liest Fahrzeugdaten an der OBD-Buchse und zeigt sie auf einem kleinen Display.",
      en: "An ESP32 reads vehicle data at the OBD port and shows it on a small display.",
    },
    tags: "c++ · esp32 · can",
  },
];

export const archive: { name: string; text: Localized; image: string; demo?: string; code: string }[] = [
  {
    name: "El Pollo Loco",
    text: { de: "Jump-and-Run-Spiel", en: "Jump and run game" },
    image: imgElPolloLoco,
    demo: "https://elpolloloco.marcos-tech.de/",
    code: "https://github.com/MarcoHilliges/PolloLoco",
  },
  {
    name: "Pokedex",
    text: { de: "Daten aus einer REST-API", en: "Data from a REST API" },
    image: imgPokedex,
    demo: "https://pokedex.marcos-tech.de/",
    code: "https://github.com/MarcoHilliges/Pokedex",
  },
  {
    name: "Join",
    text: { de: "Kanban-Board, Teamprojekt", en: "Kanban board, team project" },
    image: imgJoin,
    demo: "https://join.marcos-tech.de/",
    code: "https://github.com/normanrahmel/Join-Kanban-board",
  },
  {
    name: "Ring of Fire",
    text: { de: "Online-Kartenspiel für Freunde", en: "Online card game for friends" },
    image: imgRingOfFire,
    demo: "https://ring-of-fire-2153a.web.app/",
    code: "https://github.com/MarcoHilliges/Ring-of-Fire",
  },
  {
    name: "Simple CRM",
    text: { de: "Kundenverwaltung, Angular + Firebase", en: "Customer management, Angular + Firebase" },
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
