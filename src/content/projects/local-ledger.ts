import type { Localized, Project, Screenshot } from '../types'

/** Local Ledger's screenshots are 1600 × 1000, taken from the live alpha on 2026-12-13 with made-up sample data. */
function shot(name: string, alt: Localized): Screenshot {
  return { src: `/projects/local-ledger/${name}.jpg`, width: 1600, height: 1000, alt }
}

export default {
  slug: "local-ledger",
  name: "Local Ledger",
  status: "development",
  stage: "live",
  repo: "browser-local-ledger",
  updated: "2026-12-13",
  live: {
    url: "https://antekonjevic.github.io/browser-local-ledger/",
    label: { en: "Open in the browser", hr: "Otvori u pregledniku" },
  },
  released: "2026-12-13",
  tech: "JavaScript",
  stack: ["Vue 3", "Vite", "Tailwind CSS", "IndexedDB", "Workbox", "Vitest", "GitHub Actions"],
  tagline: {
    en: "A simple income and expense tracker that keeps everything in your browser and works offline; an alpha for now.",
    hr: "Jednostavna evidencija prihoda i troškova koja sve čuva u pregledniku i radi bez mreže. Zasad u alfa verziji.",
  },
  summary: {
    en: "A small app for keeping track of income and expenses. It runs in the browser, installs like an app and works offline, and nothing you enter ever leaves the device. It's released as an alpha and still in development.",
    hr: "Mala aplikacija za praćenje prihoda i troškova. Radi u pregledniku, instalira se kao aplikacija i radi bez mreže, a ništa što unesete ne odlazi s uređaja. Objavljena je kao alfa verzija i još je u razvoju.",
  },
  description: {
    en: [
      "Local Ledger is for anyone who wants a simple record of where their money goes, without connecting a bank or handing their data to a service. You add income and expenses with a date, an amount and a short description, pick a date range, and see the totals: income, expenses, the balance and the average spent per day. The list groups by day, month or year, with subtotals for each group.",
      "There's no account and no server. Everything is stored in IndexedDB in your browser, and the app installs as a PWA that works with no network after the first visit. The trade-off is stated up front: the data lives in one browser on one device, so export to JSON or CSV is the backup. Import checks the whole file first, then asks before it replaces anything, and the replace happens in a single transaction.",
      "It's a Vue 3 app built with Vite and Tailwind, with a small hand-written data layer over idb that owns all validation. A Content Security Policy blocks every request to another site, and when a new version is deployed it installs in the background and waits for you to reload, so a half-filled form is never lost. GitHub Actions runs the tests and the build on every push and publishes to GitHub Pages.",
    ],
    hr: [
      "Local Ledger je za sve koji žele jednostavno pratiti kamo im odlazi novac, bez povezivanja s bankom i bez predavanja podataka nekoj usluzi. Prihode i troškove unosite s datumom, iznosom i kratkim opisom, odaberete razdoblje i vidite zbrojeve: prihode, troškove, saldo i prosječnu dnevnu potrošnju. Popis se može grupirati po danu, mjesecu ili godini, s međuzbrojem za svaku grupu.",
      "Nema računa ni poslužitelja. Sve se sprema u IndexedDB u pregledniku, a aplikacija se instalira kao PWA i nakon prvog posjeta radi i bez mreže. Cijena toga jasno je navedena: podaci postoje samo u jednom pregledniku na jednom uređaju, pa je izvoz u JSON ili CSV jedina sigurnosna kopija. Uvoz najprije provjeri cijelu datoteku, zatim traži potvrdu prije nego što išta zamijeni, a zamjena se izvršava u jednoj transakciji.",
      "Aplikacija je napisana u Vueu 3, s Viteom i Tailwindom, a sva se provjera podataka obavlja u malom, ručno napisanom sloju nad bibliotekom idb. Content Security Policy blokira svaki zahtjev prema drugim stranicama. Nova verzija instalira se u pozadini i čeka da sami osvježite stranicu, pa se napola ispunjen obrazac nikad ne izgubi. GitHub Actions pokreće testove i build na svaki push i objavljuje aplikaciju na GitHub Pages.",
    ],
  },
  points: {
    en: [
      "No account and no server: everything stays in IndexedDB on the device",
      "Installs as a PWA and works offline after the first visit",
      "Totals for any date range, grouped by day, month or year with subtotals",
      "Export to JSON or CSV; import validates the whole file before it replaces anything",
      "Updates install in the background and wait for you to reload",
    ],
    hr: [
      "Bez računa i poslužitelja: sve ostaje u IndexedDB-u na uređaju",
      "Instalira se kao PWA i nakon prvog posjeta radi bez mreže",
      "Zbrojevi za bilo koje razdoblje, grupirani po danu, mjesecu ili godini, s međuzbrojevima",
      "Izvoz u JSON ili CSV; uvoz provjeri cijelu datoteku prije nego što išta zamijeni",
      "Nove verzije instaliraju se u pozadini i čekaju da sami osvježite stranicu",
    ],
  },
  screenshots: [
    shot("1-overview", {
      en: "The current month: income, expenses, the average per day and the balance, above the transactions grouped by day",
      hr: "Tekući mjesec: prihodi, troškovi, prosjek po danu i saldo, iznad transakcija grupiranih po danu",
    }),
    shot("2-add", {
      en: "Adding an expense: date, type, amount and a short description",
      hr: "Unos troška: datum, vrsta, iznos i kratak opis",
    }),
    shot("3-month", {
      en: "Three months grouped by month, with income, expense and net subtotals for each",
      hr: "Tri mjeseca grupirana po mjesecu, s međuzbrojem prihoda, troškova i razlike za svaki",
    }),
  ],
} satisfies Project
