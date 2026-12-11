import type { Localized, Project, Screenshot } from '../types'

/** Toolbox's screenshots are 1600 × 1000, taken from the live site in both themes. */
function shot(name: string, alt: Localized): Screenshot {
  return {
    src: `/projects/toolbox/${name}-light.jpg`,
    srcDark: `/projects/toolbox/${name}-dark.jpg`,
    width: 1600,
    height: 1000,
    alt,
  }
}

export default {
  slug: "toolbox",
  name: "Toolbox",
  status: "completed",
  stage: "on_github",
  repo: "browser-toolbox",
  updated: "2026-12-10",
  live: {
    url: "https://toolbox.konjevicante.com",
    label: { en: "Open in the browser", hr: "Otvori u pregledniku" },
  },
  released: "2026-12-10",
  tech: "JavaScript",
  stack: ["React", "React Router", "Mantine", "Vite", "Vitest", "Playwright", "GitHub Actions"],
  tagline: {
    en: "562 small single-purpose tools, from encoders and formatters to calculators, that run entirely in the browser.",
    hr: "562 mala alata s jednom namjenom, od enkodera i formatera do kalkulatora, koji rade u cijelosti u pregledniku.",
  },
  summary: {
    en: "Hundreds of small single-purpose tools (encoders, formatters, generators, calculators and more) that run entirely in the browser, so nothing you type, paste or drop into them leaves your device.",
    hr: "Stotine malih alata s jednom namjenom (enkoderi, formateri, generatori, kalkulatori i drugo) koji rade u cijelosti u pregledniku, pa ništa što upišete, zalijepite ili ispustite u njih ne napušta vaš uređaj.",
  },
  description: {
    en: [
      "The usual sites for decoding a JWT, formatting JSON or checking a color's contrast send what you paste to a server, show ads around it, and do one job each. Toolbox puts 562 of these tools in one place, in 18 categories from encoding and text to finance, audio and device tests. Each tool has its own page with an example you can load, and Ctrl+K search finds any of them by name, keyword or alias.",
      "Nothing you enter leaves the device. A Content Security Policy on every page blocks requests to other sites, and the browser tests fail if a page makes one. There are no accounts, cookies or analytics. A switch at the bottom of every page downloads the whole site, about 4 MB, so it works offline; until it's switched on, nothing is stored.",
      "It's a React app on React Router and Mantine, built with Vite. Every tool is a folder with its metadata, its logic and examples, and the tests are generated from those folders: every example is checked in unit tests and again through the real page in Playwright, along with an accessibility check in both themes and a check that the page fits a 320 px screen. The build fails if a tool's code is over 50 KB gzipped, and each page is prerendered to static HTML and deployed to GitHub Pages by GitHub Actions.",
    ],
    hr: [
      "Uobičajene stranice za dekodiranje JWT-a, formatiranje JSON-a ili provjeru kontrasta boja šalju ono što zalijepite na poslužitelj, okružuju to oglasima i svaka radi samo jedan posao. Toolbox okuplja 562 takva alata na jednom mjestu, u 18 kategorija, od kodiranja i teksta do financija, zvuka i testova uređaja. Svaki alat ima vlastitu stranicu s primjerom koji se može učitati, a pretraga na Ctrl+K pronalazi bilo koji po nazivu, ključnoj riječi ili drugom imenu.",
      "Ništa što unesete ne napušta uređaj. Content Security Policy na svakoj stranici blokira zahtjeve prema drugim stranicama, a testovi u pregledniku padaju ako ih stranica pošalje. Nema računa, kolačića ni analitike. Prekidač na dnu svake stranice preuzima cijelu stranicu, oko 4 MB, pa radi i bez mreže; dok se ne uključi, ništa se ne sprema.",
      "Riječ je o React aplikaciji na React Routeru i Mantineu, izgrađenoj Viteom. Svaki alat je mapa sa svojim metapodacima, logikom i primjerima, a testovi se generiraju iz tih mapa: svaki primjer provjerava se u unit testovima i ponovno kroz pravu stranicu u Playwrightu, uz provjeru pristupačnosti u obje teme i provjeru da stranica stane na ekran širok 320 px. Build pada ako kod nekog alata prijeđe 50 KB gzipano, a svaka stranica unaprijed se generira kao statični HTML i objavljuje na GitHub Pages preko GitHub Actionsa.",
    ],
  },
  points: {
    en: [
      "562 tools in 18 categories, each on its own page with an example to load",
      "Runs entirely in the browser; a Content Security Policy blocks requests to other sites and the tests fail on any",
      "Works offline once switched on: the whole site is about 4 MB",
      "Ctrl+K search ranked by title, keywords and aliases, plus a sidebar filter",
      "Every example tested in Playwright, with an accessibility check in light and dark and a 50 KB size limit per tool",
    ],
    hr: [
      "562 alata u 18 kategorija, svaki na vlastitoj stranici s primjerom koji se može učitati",
      "Radi u cijelosti u pregledniku; Content Security Policy blokira zahtjeve prema drugim stranicama, a testovi padaju na bilo koji",
      "Radi bez mreže kad se uključi: cijela stranica ima oko 4 MB",
      "Pretraga na Ctrl+K rangirana po nazivu, ključnim riječima i drugim imenima, uz filtar u bočnoj traci",
      "Svaki primjer testiran u Playwrightu, uz provjeru pristupačnosti u svijetloj i tamnoj temi i ograničenje od 50 KB po alatu",
    ],
  },
  screenshots: [
    shot("1-home", {
      en: "The home page: every category in the sidebar with its tool count, and cards with example tools for each category",
      hr: "Početna stranica: sve kategorije u bočnoj traci s brojem alata i kartice s primjerima alata za svaku kategoriju",
    }),
    shot("2-tool", {
      en: "The JSON formatter with its example loaded: compact JSON in, indented JSON out",
      hr: "JSON formatter s učitanim primjerom: zbijeni JSON na ulazu, uvučeni JSON na izlazu",
    }),
    shot("3-search", {
      en: "Searching for \"hash\": the best matches first, each with a one-line description",
      hr: "Pretraga za \"hash\": najbolji rezultati prvi, svaki s opisom u jednom retku",
    }),
    shot("4-visual", {
      en: "The contrast checker: the ratio, the WCAG levels it passes, the nearest passing text color and a preview",
      hr: "Provjera kontrasta: omjer, WCAG razine koje zadovoljava, najbliža boja teksta koja prolazi i pregled",
    }),
  ],
} satisfies Project
