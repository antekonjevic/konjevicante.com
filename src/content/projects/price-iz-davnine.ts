import type { Localized, Project, Screenshot } from '../types'

// Screenshots of the live game (English), its 320 × 180 screen at 3×.
function shot(name: string, alt: Localized): Screenshot {
  return { src: `/projects/price-iz-davnine/${name}.png`, width: 960, height: 540, pixelated: true, alt }
}

export default {
  slug: "price-iz-davnine",
  name: "Priče iz davnine",
  status: "development",
  stage: "live",
  repo: null,
  updated: null,
  live: {
    url: "https://tales-from-long-ago.konjevicante.com/",
    label: { en: "Play in the browser", hr: "Igraj u pregledniku" },
  },
  released: "2026-11-27",
  tech: "TypeScript",
  stack: ["TypeScript", "Phaser", "Vite", "Tiled", "Python"],
  tagline: {
    en: "An exploration game after Priče iz davnine; the first tale is free to play in the browser.",
    hr: "Istraživačka igra prema Pričama iz davnine; prva priča besplatno se igra u pregledniku.",
  },
  summary: {
    en: "A tile-based exploration game built on Ivana Brlić-Mažuranić's Priče iz davnine (1916, public domain), played in Croatian, in the book's own words, or in English. The first tale is out, free to play in the browser.",
    hr: "Istraživačka igra na pločicama temeljena na Pričama iz davnine Ivane Brlić-Mažuranić (1916., javno dobro), na hrvatskom, riječima iz knjige, ili na engleskom. Prva priča je objavljena i besplatno se igra u pregledniku.",
  },
  description: {
    en: [
      "Priče iz davnine (Croatian Tales of Long Ago) is a 1916 collection of fairy tales by Ivana Brlić-Mažuranić, built on Slavic mythology. The game turns each of its eight tales into a chapter you walk through, talking to the characters and following the story, with the dialogue taken from the book itself or in English. The first one released is the seventh tale, The Sun as Best Man, and Neva Nevičica, playable from the mill to the wedding.",
      "It plays like a small handheld console: a 320 × 180 screen with a D-pad and A and B buttons, worked by touch on a phone or with the keyboard, and it can be added to a phone's home screen. Along the way there's a quest log for what to do next, and the book itself, which follows how far you've played. The engine names no tale: a chapter is a package of Tiled maps, a story and a script, checked by validators for the data, the script, the story and the quotes from the book, and an autopilot plays the whole chapter in the real engine as part of the tests.",
    ],
    hr: [
      "Priče iz davnine zbirka su bajki Ivane Brlić-Mažuranić iz 1916., izgrađenih na slavenskoj mitologiji. Igra svaku od osam priča pretvara u poglavlje kroz koje se hoda, razgovara s likovima i prati priču, s dijalozima preuzetima iz same knjige ili na engleskom. Prva objavljena je sedma priča, Sunce djever i Neva Nevičica, koja se igra od mlina do svadbe.",
      "Igra se kao na maloj ručnoj konzoli: zaslon od 320 × 180 piksela s križnom tipkom i tipkama A i B, dodirom na mobitelu ili tipkovnicom, a može se dodati i na početni zaslon mobitela. Usput tu je popis zadataka za ono što slijedi i sama knjiga, koja prati dokle ste stigli. Pogon igre ne poznaje nijednu priču: poglavlje je paket Tiled mapa, priče i skripte, a provjeravaju ga validatori podataka, skripte, priče i citata iz knjige. U sklopu testova autopilot u stvarnom pogonu odigra cijelo poglavlje.",
    ],
  },
  points: {
    en: [
      "The seventh tale plays from start to end and is free to play online; the other seven are specified and their 46 maps are roughed out",
      "A handheld console in the browser: a 320 × 180 screen, touch buttons on a phone, the keyboard on a computer",
      "A quest log, and the book itself, which follows how far you've played",
      "Switch between Croatian and English at any moment",
      "The engine is kept separate from content: each chapter is a package and every map is a Tiled file",
      "Tests include data, script and story validators and a headless playthrough of the whole chapter",
    ],
    hr: [
      "Sedma priča igra se od početka do kraja i besplatno je dostupna online; ostalih sedam je specificirano, a njihovih 46 mapa grubo je izrađeno",
      "Ručna konzola u pregledniku: zaslon od 320 × 180 piksela, tipke na dodir na mobitelu, tipkovnica na računalu",
      "Popis zadataka i sama knjiga, koja prati dokle ste stigli",
      "Prebacivanje između hrvatskog i engleskog u bilo kojem trenutku",
      "Pogon igre odvojen je od sadržaja: svako poglavlje je zaseban paket, a svaka mapa Tiled datoteka",
      "Testovi uključuju provjere podataka, skripte i priče te automatsko prolaženje cijelog poglavlja",
    ],
  },
  screenshots: [
    shot("1-title", {
      en: "The title screen: Priče iz davnine, after Ivana Brlić-Mažuranić, with a choice of Croatian or English",
      hr: "Naslovni zaslon: Priče iz davnine, prema Ivani Brlić-Mažuranić, s odabirom hrvatskog ili engleskog",
    }),
    shot("2-mill-winter", {
      en: "Neva Nevičica outside the mill in winter, by the icy stream",
      hr: "Neva Nevičica pred mlinom zimi, uz ledeni potok",
    }),
    shot("3-mill-summer", {
      en: "The mill in summer, its wheel turning in the stream",
      hr: "Mlin ljeti, s kotačem koji se okreće u potoku",
    }),
    shot("4-palace", {
      en: "The meadow before the emperor's palace, with the crowd and the horses",
      hr: "Livada pred carevim dvorom, s okupljenim narodom i konjima",
    }),
    shot("5-oleh-ban", {
      en: "Oleh Ban on horseback before the palace: \"Here are your keys, bright daughter of the emperor…\"",
      hr: "Oleh Ban na konju pred dvorom: „Evo ključevi, svijetla carevno…”",
    }),
    shot("6-the-sun", {
      en: "The Sun speaks: \"Here she is, the little bride whose wedding I, the Sun, am going to.\"",
      hr: "Sunce govori: „Evo, to je ona nevjestica, kojoj idem Sunce u svatove.”",
    }),
    shot("7-wedding", {
      en: "The wedding in the banovina, at the end of the tale",
      hr: "Svadba u banovini, na kraju priče",
    }),
  ],
} satisfies Project
