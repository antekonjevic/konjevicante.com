import type { Localized, Project, Screenshot } from '../types'

/** Bring Your Own Menu's screenshots are 1600 × 1000, taken from the live alpha: the demo menus and the editor on 2026-12-13, the export screen on 2026-12-22. */
function shot(name: string, alt: Localized): Screenshot {
  return { src: `/projects/bring-your-own-menu/${name}.jpg`, width: 1600, height: 1000, alt }
}

export default {
  slug: "bring-your-own-menu",
  name: "Bring Your Own Menu",
  status: "development",
  stage: "live",
  repo: "bring-your-own-menu",
  updated: "2026-12-22",
  live: {
    url: "https://bring-your-own-menu.konjevicante.com/",
    label: { en: "Try the editor and demos", hr: "Isprobaj editor i primjere" },
  },
  released: "2026-12-13",
  tech: "TypeScript",
  stack: ["Vue 3", "TypeScript", "Vite", "Zod", "Vitest", "Playwright", "GitHub Actions"],
  tagline: {
    en: "A free QR menu website for a bar or restaurant, built in a browser editor and hosted wherever the owner likes; an alpha for now.",
    hr: "Besplatna QR stranica s jelovnikom za kafić ili restoran, složena u editoru u pregledniku i postavljena gdje god vlasnik želi. Zasad u alfa verziji.",
  },
  summary: {
    en: "A free QR menu website for one bar or restaurant. The owner builds the menu in a browser editor and exports it as a finished website to upload to any web hosting: no service in between, no monthly fee, and the content, the hosting and the domain stay theirs. It's released as an alpha and still in development.",
    hr: "Besplatna QR stranica s jelovnikom za jedan kafić ili restoran. Vlasnik složi jelovnik u editoru u pregledniku i izveze ga kao gotovu web-stranicu koju postavi na bilo koji hosting: bez posrednika i mjesečne pretplate, a sadržaj, hosting i domena ostaju njegovi. Objavljeno je kao alfa verzija i još je u razvoju.",
  },
  description: {
    en: [
      "QR menu services usually charge every month, keep the venue's content on their platform and add tracking to a page guests only want to read. Bring Your Own Menu takes the opposite approach. The owner fills in the venue, sections and items in a browser editor (or imports a spreadsheet), picks a look, and watches a live phone preview. The editor exports one file, menu-site.zip, which is the finished website: plain pages, photos and fonts, with nothing to install and nothing to run. The owner uploads it to any web hosting, at the top of a domain or in a folder, and nothing changes for guests until a new export is uploaded. The same file is also the backup: it opens in the editor again, on any device.",
      "Guests get a fast, plain page in their own language: pre-rendered static HTML with no framework, lazy-loaded photos, no cookies and no tracking, and it works with JavaScript off. A menu can have several languages, each on its own page, several prices per item, the 14 EU allergens, and sold-out and temporarily-closed states, so the printed QR code always lands on a real page.",
      "The guest menu, the editor's preview and the export all render the same Vue components, so the preview can't drift from what gets published; the export pre-renders the static HTML in the owner's browser. The menu format is a Zod schema with a generated JSON Schema, and the project comes with three demo venues, unit tests, Playwright tests with visual snapshots, and guides for setup, hosting, publishing, QR codes and extending.",
    ],
    hr: [
      "Usluge za QR jelovnike obično se plaćaju svaki mjesec, sadržaj lokala drže na svojoj platformi i ubacuju praćenje na stranicu koju gosti samo žele pročitati. Bring Your Own Menu radi suprotno. Vlasnik u editoru u pregledniku upiše podatke o lokalu, kategorije i stavke (ili uveze tablicu), odabere izgled i odmah vidi kako jelovnik izgleda na mobitelu. Editor izvozi jednu datoteku, menu-site.zip, a to je gotova web-stranica: obične stranice, slike i fontovi, bez ičega što treba instalirati ili pokretati. Vlasnik je postavi na bilo koji hosting, na vlastitu domenu ili u mapu postojeće stranice, a gosti ne vide promjene dok ne postavi novi izvoz. Ista je datoteka i sigurnosna kopija: može se ponovno otvoriti u editoru, na bilo kojem uređaju.",
      "Gosti dobivaju brzu, jednostavnu stranicu na svom jeziku: unaprijed generirani statični HTML bez frameworka, slike koje se učitavaju po potrebi, bez kolačića i praćenja, a radi i s isključenim JavaScriptom. Jelovnik može imati više jezika, svaki na svojoj stranici, više cijena po stavci, 14 EU alergena te oznake za rasprodane stavke i privremeno zatvaranje, tako da isprintani QR kod uvijek vodi na stvarnu stranicu.",
      "Jelovnik za goste, pregled u editoru i izvoz koriste iste Vue komponente, pa se pregled ne može razići s onim što se objavi; statični HTML generira se pri izvozu, u vlasnikovu pregledniku. Format jelovnika opisan je Zod shemom iz koje se generira JSON Schema, a uz projekt dolaze tri primjera lokala, unit testovi, Playwright testovi s vizualnim snimkama i upute za postavljanje, hosting, objavu, QR kodove i proširenja.",
    ],
  },
  points: {
    en: [
      "No service in between, no database, no account and no monthly fee: the export is a finished website the owner hosts anywhere",
      "Browser editor with a live phone preview, spreadsheet import and QR code download",
      "Three layouts and four ready-made styles, with the venue's own logo, colors and fonts",
      "Several languages, several prices per item, the 14 EU allergens, sold-out and temporarily-closed states",
      "Guests get pre-rendered static HTML that works with JavaScript off, with no cookies or tracking",
    ],
    hr: [
      "Bez posrednika, baze, računa i mjesečne pretplate: izvoz je gotova web-stranica koju vlasnik postavlja gdje želi",
      "Editor u pregledniku s pregledom na mobitelu, uvozom iz tablice i preuzimanjem QR koda",
      "Tri rasporeda i četiri gotova stila, uz vlastiti logotip, boje i fontove lokala",
      "Više jezika, više cijena po stavci, 14 EU alergena, rasprodane stavke i privremeno zatvaranje",
      "Gosti dobivaju unaprijed generirani statični HTML koji radi i bez JavaScripta, bez kolačića i praćenja",
    ],
  },
  screenshots: [
    shot("1-demos", {
      en: "The three demo menus on a phone: a craft beer bar in the list layout, a konoba in rows with small photos, and a bistro in cards with large photos",
      hr: "Tri primjera jelovnika na mobitelu: craft pivnica s popisom, konoba s redovima i malim slikama te bistro s karticama i velikim slikama",
    }),
    shot("2-editor", {
      en: "The editor's sections and items for the demo konoba, with the live phone preview on the right",
      hr: "Kategorije i stavke primjera konobe u editoru, s pregledom na mobitelu desno",
    }),
    shot("3-style", {
      en: "Picking a style: four presets and three layouts, applied to the preview as you choose",
      hr: "Odabir izgleda: četiri gotova stila i tri rasporeda, koji se odmah vide u pregledu",
    }),
    shot("4-qr", {
      en: "Export & QR: the menu's address, the export of menu-site.zip as a finished website, and the QR code for that address",
      hr: "Izvoz i QR: adresa jelovnika, izvoz datoteke menu-site.zip kao gotove web-stranice i QR kod za tu adresu",
    }),
  ],
} satisfies Project
