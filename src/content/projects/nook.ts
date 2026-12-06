import type { Project } from '../types'

export default {
  slug: "nook",
  name: "Nook",
  status: "completed",
  stage: "on_github",
  version: "0.1.0",
  repo: "ce-new-tab-home-page",
  updated: "2026-11-27",
  released: "2026-11-27",
  tech: "JavaScript",
  stack: ["JavaScript", "Chrome extension (MV3)"],
  tagline: {
    en: "A private Chrome home tab: websites side by side in resizable panes, with markdown notes.",
    hr: "Privatna početna kartica za Chrome: web stranice u panelima jedna do druge, uz markdown bilješke.",
  },
  summary: {
    en: "A private home tab for Chrome: websites side by side in resizable panes, with markdown notes next to them.",
    hr: "Privatna početna kartica za Chrome: web stranice jedna do druge u panelima promjenjive veličine, s markdown bilješkama pokraj njih.",
  },
  description: {
    en: [
      "Nook replaces Chrome's new tab page with a workspace: the sites you keep coming back to, open side by side in panes you can size like a phone, a tablet or a desktop, with markdown notes beside them. It's handy for checking a layout at several widths at once, or for keeping documentation open next to your notes.",
      "It's built to ask for as little as possible. It installs with no access to any website, stores everything in the browser, stays in sync across open Nook tabs and exports to a single JSON file. Sites that refuse to be embedded only load once you switch that on, and Chrome asks you to confirm. It's plain JavaScript with no build step and no dependencies, including its own markdown renderer.",
    ],
    hr: [
      "Nook zamjenjuje Chromeovu stranicu nove kartice radnim prostorom: stranice kojima se stalno vraćate otvorene su jedna do druge u panelima koje možete postaviti na širinu mobitela, tableta ili desktopa, a pokraj njih su markdown bilješke. Korisno je za provjeru izgleda stranice na više širina odjednom ili za dokumentaciju otvorenu uz bilješke.",
      "Napravljen je tako da traži što manje. Instalira se bez pristupa ijednoj web stranici, sve sprema u pregledniku, usklađuje se između otvorenih Nook kartica i izvozi u jednu JSON datoteku. Stranice koje odbijaju ugradnju učitavaju se tek kad to uključite, uz Chromeovu potvrdu. Napisan je u čistom JavaScriptu, bez koraka izgradnje i bez ovisnosti, s vlastitim markdown rendererom.",
    ],
  },
  points: {
    en: [
      "Pane widths from presets (phone, tablet, laptop, desktop) or by dragging; every open Nook tab shows the same layout",
      "Markdown notes with task lists and [[note title]] links between notes",
      "Installs with no access to any website; showing sites that block embedding is opt-in",
      "No account, no server, no tracking; export and import everything as one JSON file",
      "Plain JavaScript with no build step and no dependencies, so the code in the repository is exactly the code that runs",
    ],
    hr: [
      "Širina panela prema predlošcima (mobitel, tablet, laptop, desktop) ili povlačenjem; sve otvorene Nook kartice prikazuju isti raspored",
      "Markdown bilješke s popisima zadataka i [[naslov bilješke]] poveznicama između bilješki",
      "Instalira se bez pristupa ijednoj web stranici; prikaz stranica koje blokiraju ugradnju uključuje se po želji",
      "Bez računa, poslužitelja i praćenja; sve se izvozi i uvozi kao jedna JSON datoteka",
      "Čisti JavaScript bez koraka izgradnje i bez ovisnosti, pa se izvršava točno onaj kod koji je u repozitoriju",
    ],
  },
  screenshots: [
    {
      src: "/projects/nook/panes.jpg",
      width: 1600,
      height: 1163,
      alt: {
        en: "Nook with two status pages side by side at phone width and a markdown note next to them",
        hr: "Nook s dvije statusne stranice jednom do druge u širini mobitela i markdown bilješkom pokraj njih",
      },
    },
  ],
} satisfies Project
