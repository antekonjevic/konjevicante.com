import type { Localized, Project, Screenshot } from '../types'

/** My Wishlist's screenshots are 1600 × 1000, taken from the live app in both themes on 2026-12-24 with made-up items. */
function shot(name: string, alt: Localized): Screenshot {
  return {
    src: `/projects/my-wishlist/${name}-light.jpg`,
    srcDark: `/projects/my-wishlist/${name}-dark.jpg`,
    width: 1600,
    height: 1000,
    alt,
  }
}

export default {
  slug: "my-wishlist",
  name: "My Wishlist",
  status: "development",
  stage: "live",
  version: "0.1.0",
  repo: "browser-my-wishlist",
  updated: "2026-12-24",
  live: {
    url: "https://my-wishlist.konjevicante.com/",
    label: { en: "Open in the browser", hr: "Otvori u pregledniku" },
  },
  released: "2026-12-24",
  tech: "JavaScript",
  stack: ["Vue 3", "Vite", "Node.js", "Vitest", "Docker", "GitHub Actions"],
  tagline: {
    en: "A simple wishlist that lives in your browser and fills in the name and price from a shop's link.",
    hr: "Jednostavna lista želja u pregledniku koja naziv i cijenu sama preuzme s poveznice na proizvod.",
  },
  summary: {
    en: "A simple wishlist that lives in your browser. Write down what you'd like, with a link, a price and a note, and tick things off when you get them. Paste a shop's link and the name and price fill in for you. There's no account, and the list stays on your device.",
    hr: "Jednostavna lista želja koja živi u pregledniku. Zapišite što želite, uz poveznicu, cijenu i bilješku, i označite kad to nabavite. Zalijepite poveznicu iz trgovine, a naziv i cijena upisat će se sami. Račun nije potreban, a lista ostaje na vašem uređaju.",
  },
  description: {
    en: [
      "My Wishlist is one list, kept simple. An item needs only a name; a link, a price, a note and a priority are optional. The list adds up what you still want, sorts by date, priority, price or name, and moves the things you got out of the way while keeping them on record.",
      "The list is saved in the browser's storage and never leaves it. The trade-off is that it stays in one browser on one device: it doesn't sync, and clearing the site's data deletes it. A JSON export is the backup and the way to move to another browser. Import checks the whole file and asks before it replaces anything.",
      "A web page can't read another site's pages, so filling in from a link goes through a small lookup service: a Node.js server with no dependencies. The app sends it the link only when you press the button, and the service returns the name, price and currency, and keeps no record of the link. Because it fetches addresses that strangers send, it refuses anything that isn't on the public internet, checks every redirect the same way, and limits size, time and the number of lookups per visitor. Not every shop can be read: some, such as Amazon and LEGO, turn automated readers away, and then you type the details in yourself.",
    ],
    hr: [
      "My Wishlist je jedna lista, bez kompliciranja. Za novu stavku dovoljan je naziv, a po želji možete dodati poveznicu, cijenu, bilješku i prioritet. Aplikacija zbraja koliko stoji sve što još želite, a listu možete poredati po datumu, prioritetu, cijeni ili nazivu. Ono što ste nabavili miče se s popisa želja, ali ostaje zabilježeno.",
      "Lista se sprema u pregledniku i ne šalje se nikamo. Zato i postoji samo u jednom pregledniku na jednom uređaju: nema sinkronizacije, a brisanjem podataka stranice briše se i lista. Sigurnosna kopija je izvoz u JSON, kojim se lista može i preseliti u drugi preglednik. Pri uvozu se prvo provjeri cijela datoteka, a postojeća se lista zamijeni tek kad to potvrdite.",
      "Web-stranica ne može sama čitati tuđe stranice, pa podatke o proizvodu dohvaća mali pomoćni servis, Node.js poslužitelj bez ijedne vanjske biblioteke. Aplikacija mu šalje poveznicu tek kad pritisnete gumb, a on vraća naziv, cijenu i valutu i poveznicu nigdje ne bilježi. Kako otvara adrese koje mu šalju nepoznati ljudi, odbija sve što nije na javnom internetu, jednako provjerava i svako preusmjeravanje te ograničava veličinu stranice, trajanje i broj upita po posjetitelju. Ne može pročitati svaku trgovinu: neke, primjerice Amazon i LEGO, ne puštaju automatske čitače, pa podatke tada upisujete sami.",
    ],
  },
  points: {
    en: [
      "No account and no tracking: the list stays in the browser's storage",
      "Name and price filled in from a shop's link, only when you ask",
      "The total of everything you still want, and sorting by date, priority, price or name",
      "JSON export and import; import checks the whole file before it replaces anything",
      "A lookup service with no dependencies that reaches only public addresses and keeps no record of links",
      "Can be self-hosted as a static site, with or without the lookup service",
    ],
    hr: [
      "Bez računa i praćenja: lista ostaje u pregledniku",
      "Naziv i cijena preuzimaju se s poveznice na proizvod, i to samo kad to zatražite",
      "Ukupna cijena svega što još želite i redoslijed po datumu, prioritetu, cijeni ili nazivu",
      "Izvoz i uvoz u JSON-u; prije zamjene liste provjerava se cijela datoteka",
      "Pomoćni servis bez vanjskih biblioteka koji otvara samo javne adrese i ne bilježi poveznice",
      "Možete je postaviti i na vlastiti hosting kao statičnu stranicu, s pomoćnim servisom ili bez njega",
    ],
  },
  screenshots: [
    shot("1-list", {
      en: "The list: items with prices, links and notes, one of them ticked off, and the total of what is still wanted",
      hr: "Lista: stavke s cijenama, poveznicama i bilješkama, jedna već označena kao nabavljena, i ukupna cijena preostalih želja",
    }),
    shot("2-add", {
      en: "Adding an item: the name and price of a bookcase, filled in from its link",
      hr: "Dodavanje stavke: naziv i cijena police za knjige preuzeti s poveznice",
    }),
  ],
} satisfies Project
