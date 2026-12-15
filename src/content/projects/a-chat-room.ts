import type { Localized, Project, Screenshot } from '../types'

/** A Chat Room's screenshots are its App Store screenshots (from the iOS repo's docs/app-store-screenshots), scaled to 600 × 1305. */
function shot(name: string, alt: Localized): Screenshot {
  return { src: `/projects/a-chat-room/${name}.jpg`, width: 600, height: 1305, alt }
}

export default {
  slug: "a-chat-room",
  name: "A Chat Room",
  status: "development",
  stage: "app_coming_soon",
  repo: null,
  updated: "2026-12-14",
  live: {
    url: "https://achatroom.interesting-projects.com",
    label: { en: "Website", hr: "Web stranica" },
  },
  released: "2026-11-28",
  tech: "Swift",
  stack: ["Swift", "SwiftUI", "CryptoKit", "Go", "WebSocket", "Python", "Eleventy"],
  tagline: {
    en: "Meet once, talk in a room, and then it's gone: a private iPhone messenger for people who have met in person.",
    hr: "Upoznate se, razgovarate u sobi i sve nestane: privatna iPhone aplikacija za dopisivanje s ljudima koje ste upoznali uživo.",
  },
  summary: {
    en: "A private iPhone messenger for two people who have met in person. They pair by scanning each other's QR codes; a room lasts until one of them leaves or an hour passes, and then every message is gone from both phones and from the server. The protocol, the relay and the service that handles reports are open source, and the app is coming to the App Store.",
    hr: "Privatna iPhone aplikacija za dopisivanje dvoje ljudi koji su se upoznali uživo. Povezuju se skeniranjem QR kodova, a soba traje dok je jedno od njih ne napusti ili najviše sat vremena. Nakon toga sve poruke nestaju s oba mobitela i s poslužitelja. Protokol, relay i servis za prijave su otvorenog koda, a aplikacija uskoro stiže na App Store.",
  },
  description: {
    en: [
      "Most messengers keep everything: every contact, every message, often a copy on someone else's server. A Chat Room is built to keep nothing. There's no account, phone number or username, and no way to look anyone up. The only way to add someone is to meet them and scan each other's QR codes.",
      "After that, either of you can ask the other to meet. The room stays open until one of you leaves, or for an hour at most. Then every message is gone, from both phones and from the server, which only ever passed along encrypted data it couldn't read.",
      "What the app leaves out is the point: no groups, photos, backups, second devices, read receipts or analytics, because each of them would mean keeping something. What it adds is control: a Face ID lock, a panic wipe that erases everything, and a way to forget, block or report a contact.",
      "The project has four parts. The protocol, the relay and the service that handles reports are open source, so anyone can read how a room works and what happens to a report, run their own relay, or rebuild a release and check that it matches. The iPhone app is closed source and will be a paid app on the App Store. Nobody outside the project has reviewed the protocol or audited the code yet.",
    ],
    hr: [
      "Većina aplikacija za dopisivanje čuva sve: kontakte, poruke, često i kopiju na tuđem poslužitelju. A Chat Room napravljen je tako da ne čuva ništa. Nema računa, broja mobitela ni korisničkog imena, a nikoga nije moguće pronaći pretragom. Nekoga možete dodati samo tako da se nađete uživo i skenirate QR kodove jedno drugome.",
      "Nakon toga bilo tko od vas može pozvati drugoga u sobu. Soba ostaje otvorena dok je jedno od vas ne napusti, a najdulje sat vremena. Tada sve poruke nestaju, s oba mobitela i s poslužitelja, koji je ionako samo prosljeđivao šifrirane podatke koje ne može pročitati.",
      "Aplikacija namjerno nema grupa, fotografija, sigurnosnih kopija, drugih uređaja, potvrda čitanja ni analitike, jer bi svaka od tih stvari značila da se nešto čuva. Ono što ima služi tome da vi imate kontrolu: zaključavanje Face ID-jem, brzo brisanje svega i mogućnost da kontakt zaboravite, blokirate ili prijavite.",
      "Projekt se sastoji od četiri dijela. Protokol, relay i servis za prijave su otvorenog koda, pa svatko može provjeriti kako soba radi i što se događa s prijavom, pokrenuti vlastiti relay ili sam izgraditi izdanje i provjeriti podudara li se s objavljenim. iPhone aplikacija je zatvorenog koda i bit će dostupna na App Storeu uz plaćanje. Protokol zasad nitko izvan projekta nije pregledao, a ni kod nije prošao vanjsku reviziju.",
    ],
  },
  points: {
    en: [
      "Every room gets fresh keys from a Noise handshake (KKpsk2), so a key stolen later can't open an earlier room",
      "No accounts and no directory: phones find each other through routing codes that change every hour",
      "Pairing codes change every two minutes, are hidden from screenshots and are confirmed by comparing four emoji",
      "A written protocol, ACR1, with a threat model and test vectors that independent Python and Go implementations reproduce",
      "The relay keeps everything in memory, logs no addresses, is fuzzed nightly and ships as a reproducible build",
    ],
    hr: [
      "Svaka soba dobiva nove ključeve iz Noise rukovanja (KKpsk2), pa ključ ukraden kasnije ne otvara ranije sobe",
      "Bez računa i imenika: mobiteli se pronalaze preko kodova za usmjeravanje koji se mijenjaju svakih sat vremena",
      "Kodovi za povezivanje mijenjaju se svake dvije minute, skriveni su od snimki zaslona i potvrđuju se usporedbom četiri emojija",
      "Pisani protokol ACR1 s modelom prijetnji i testnim vektorima koje reproduciraju neovisne implementacije u Pythonu i Go-u",
      "Relay sve drži u memoriji, ne bilježi adrese, svake noći prolazi fuzz testiranje i objavljuje se kao ponovljiv build",
    ],
  },
  parts: [
    {
      name: { en: "iPhone app", hr: "iPhone aplikacija" },
      summary: {
        en: "What people use: pairing, rooms, contacts, the Face ID lock and the panic wipe. The encryption is its own Swift package on CryptoKit. It will be sold on the App Store.",
        hr: "Ono što ljudi koriste: povezivanje, sobe, kontakti, zaključavanje Face ID-jem i brzo brisanje. Šifriranje je u zasebnom Swift paketu na CryptoKitu. Prodavat će se na App Storeu.",
      },
      repo: null,
      stack: ["Swift", "SwiftUI", "CryptoKit"],
    },
    {
      name: { en: "Relay and protocol", hr: "Relay i protokol" },
      summary: {
        en: "The ACR1 protocol with its threat model, test vectors and reference implementations in Python and Go, and the relay: a Go server that forwards encrypted messages, keeps everything in memory and is released as 1.0.1.",
        hr: "Protokol ACR1 s modelom prijetnji, testnim vektorima i referentnim implementacijama u Pythonu i Go-u te relay: poslužitelj u Go-u koji prosljeđuje šifrirane poruke, sve drži u memoriji i objavljen je kao verzija 1.0.1.",
      },
      repo: "achatroom-server",
      license: "AGPL-3.0, spec CC BY 4.0",
      stack: ["Go", "WebSocket", "Docker", "Python"],
    },
    {
      name: { en: "Website", hr: "Web stranica" },
      summary: {
        en: "How a room works, what the server sees and keeps, the security assessment, and the privacy policy and terms. Static pages with no cookies or analytics.",
        hr: "Kako soba radi, što poslužitelj vidi i čuva, procjena sigurnosti te politika privatnosti i uvjeti korištenja. Statične stranice bez kolačića i analitike.",
      },
      repo: "achatroom-website",
      stack: ["Eleventy", "Nunjucks", "GitHub Pages"],
    },
    {
      name: { en: "Safety service", hr: "Servis za prijave" },
      summary: {
        en: "Receives reports, stores them sealed so that only the moderator can open them, and deletes them after 90 days. It also serves a signed ban list. The moderator's tools for reading reports and signing the list run on their own machine, and the keys never go to a server. Released as 1.0.0.",
        hr: "Prima prijave, sprema ih zapečaćene tako da ih može otvoriti samo moderator i briše ih nakon 90 dana. Uz to poslužuje potpisani popis zabrana. Moderatorovi alati za čitanje prijava i potpisivanje popisa rade na njegovom vlastitom računalu, a ključevi nikad ne idu na poslužitelj. Objavljen je kao verzija 1.0.0.",
      },
      repo: "achatroom-safety",
      license: "AGPL-3.0",
      stack: ["Go", "Docker"],
    },
  ],
  cover: {
    src: "/projects/a-chat-room/cover.jpg",
    width: 1600,
    height: 1000,
    alt: {
      en: "Three screens of A Chat Room: comparing emoji to pair, a conversation in a room, and the room closed",
      hr: "Tri zaslona aplikacije A Chat Room: usporedba emojija pri povezivanju, razgovor u sobi i zatvorena soba",
    },
  },
  screenshots: [
    shot("1-pair", {
      en: "Meeting in person, once: both people compare four emoji to confirm the pairing",
      hr: "Jednom se nađete uživo: oboje usporedite četiri emojija i tako potvrdite povezivanje",
    }),
    shot("2-contacts", {
      en: "Contacts: only people you've met, with an open room and a request to meet that ended",
      hr: "Kontakti: samo ljudi koje ste upoznali, s otvorenom sobom i pozivom u sobu koji je istekao",
    }),
    shot("3-meet", {
      en: "Asking to meet: the other person has five minutes to join",
      hr: "Poziv u sobu: druga osoba ima pet minuta da se pridruži",
    }),
    shot("4-room", {
      en: "A room: end-to-end encrypted, open until one of you leaves or for an hour at most",
      hr: "Soba: šifrirana s kraja na kraj, otvorena dok je netko ne napusti, a najdulje sat vremena",
    }),
    shot("5-leave", {
      en: "Either of you can end the room with one tap",
      hr: "Bilo tko od vas može zatvoriti sobu jednim dodirom",
    }),
    shot("6-room-closed", {
      en: "Room closed: every message is gone from both phones and from the server",
      hr: "Soba je zatvorena: sve poruke nestale su s oba mobitela i s poslužitelja",
    }),
    shot("7-settings", {
      en: "Settings: Face ID lock, notifications, panic wipe, and links to the legal pages and the source code",
      hr: "Postavke: zaključavanje Face ID-jem, obavijesti, brzo brisanje te poveznice na pravne stranice i izvorni kod",
    }),
  ],
} satisfies Project
