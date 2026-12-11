import type { Localized, Project, Screenshot } from '../types'

// Screenshots of the live game (English), its 320 × 180 screen at 3×, taken on 2026-12-10 (the tales from the autopilot, ?auto=1).
function shot(name: string, alt: Localized): Screenshot {
  return { src: `/projects/price-iz-davnine/${name}.png`, width: 960, height: 540, pixelated: true, alt }
}

export default {
  slug: "price-iz-davnine",
  name: "Priče iz davnine",
  status: "development",
  stage: "live",
  repo: null,
  updated: "2026-12-09",
  live: {
    url: "https://tales-from-long-ago.konjevicante.com/",
    label: { en: "Play in the browser", hr: "Igraj u pregledniku" },
  },
  released: "2026-11-27",
  tech: "TypeScript",
  stack: ["TypeScript", "Phaser", "Vite", "Tiled", "Python"],
  tagline: {
    en: "An exploration game after Priče iz davnine; all eight tales play in the browser, in an alpha version.",
    hr: "Istraživačka igra prema Pričama iz davnine. Svih osam priča može se igrati u pregledniku, zasad u alfa verziji.",
  },
  summary: {
    en: "A tile-based exploration game built on Ivana Brlić-Mažuranić's Priče iz davnine (1916, public domain), played in Croatian, in the book's own words, or in English. All eight tales play from start to end in an alpha version, free in the browser.",
    hr: "Istraživačka igra na pločicama temeljena na Pričama iz davnine Ivane Brlić-Mažuranić (1916., javno dobro), na hrvatskom, riječima iz knjige, ili na engleskom. U alfa verziji svih osam priča igra se od početka do kraja, besplatno u pregledniku.",
  },
  description: {
    en: [
      "Priče iz davnine (Croatian Tales of Long Ago) is a 1916 collection of fairy tales by Ivana Brlić-Mažuranić, built on Slavic mythology. The game turns each of its eight tales into a chapter you walk through, talking to the characters and following the story, with the dialogue taken from the book itself or in English. All eight now play from the title card to the end, in the book's order, from How Potjeh Sought the Truth to Jagor. It's an alpha: the seventh tale, The Sun as Best Man, and Neva Nevičica, is on its finished art, while the other seven run on rough maps and stand-in art until they've been reviewed.",
      "It plays like a small handheld console: a 320 × 180 screen with a D-pad and A and B buttons, worked by touch on a phone or with the keyboard, and it can be added to a phone's home screen. Along the way there's a quest log for what to do next, and the book itself, which follows how far you've played. The engine names no tale: a chapter is a package of Tiled maps, a story and a script, checked by validators for the data, the script, the story and the quotes from the book, and an autopilot plays every chapter to the end in the real engine as part of the tests.",
    ],
    hr: [
      "Priče iz davnine zbirka su bajki Ivane Brlić-Mažuranić iz 1916., izgrađenih na slavenskoj mitologiji. Igra svaku od osam priča pretvara u poglavlje kroz koje se hoda, razgovara s likovima i prati priču, s dijalozima preuzetima iz same knjige ili na engleskom. Sada se svih osam priča igra od naslovnog zaslona do kraja, redom kao u knjizi, od Kako je Potjeh tražio istinu do Jagora. Ovo je alfa verzija: sedma priča, Sunce djever i Neva Nevičica, ima gotovu grafiku, a ostalih sedam zasad se igra na grubim mapama s privremenom grafikom, dok ne prođu pregled.",
      "Igra se kao na maloj ručnoj konzoli: zaslon od 320 × 180 piksela s križnom tipkom i tipkama A i B, dodirom na mobitelu ili tipkovnicom, a može se dodati i na početni zaslon mobitela. Usput tu je popis zadataka za ono što slijedi i sama knjiga, koja prati dokle ste stigli. Pogon igre ne poznaje nijednu priču: poglavlje je paket Tiled mapa, priče i skripte, a provjeravaju ga validatori podataka, skripte, priče i citata iz knjige. U sklopu testova autopilot u stvarnom pogonu odigra svako poglavlje do kraja.",
    ],
  },
  points: {
    en: [
      "All eight tales play from start to end, free online, in an alpha version",
      "The seventh tale is on its finished art; the other seven play on rough maps and stand-in art for now",
      "A handheld console in the browser: a 320 × 180 screen, touch buttons on a phone, the keyboard on a computer",
      "A quest log, and the book itself, which follows how far you've played",
      "Switch between Croatian and English at any moment",
      "The engine is kept separate from content: each chapter is a package and every map is a Tiled file",
      "Tests include data, script and story validators and a headless playthrough of every tale",
    ],
    hr: [
      "Svih osam priča igra se od početka do kraja, besplatno online, u alfa verziji",
      "Sedma priča ima gotovu grafiku, a ostalih sedam zasad se igra na grubim mapama s privremenom grafikom",
      "Ručna konzola u pregledniku: zaslon od 320 × 180 piksela, tipke na dodir na mobitelu, tipkovnica na računalu",
      "Popis zadataka i sama knjiga, koja prati dokle ste stigli",
      "Prebacivanje između hrvatskog i engleskog u bilo kojem trenutku",
      "Pogon igre odvojen je od sadržaja: svako poglavlje je zaseban paket, a svaka mapa Tiled datoteka",
      "Testovi uključuju provjere podataka, skripte i priče te automatsko prolaženje svake priče",
    ],
  },
  screenshots: [
    shot("1-title", {
      en: "The title screen: Priče iz davnine, after Ivana Brlić-Mažuranić, with a choice of Croatian or English",
      hr: "Naslovni zaslon: Priče iz davnine, prema Ivani Brlić-Mažuranić, s odabirom hrvatskog ili engleskog",
    }),
    shot("2-tales", {
      en: "The tales: all eight of the book's tales, in its order",
      hr: "Popis priča: svih osam priča iz knjige, redom kao u knjizi",
    }),
    shot("3-palace", {
      en: "Tale 1: Svarožić's palace in the clouds opens for Grandfather Vjest and Potjeh",
      hr: "Prva priča: Svarožićev dvor u oblacima otvara se djedu Vjestu i Potjehu",
    }),
    shot("4-regoc", {
      en: "Tale 3: Regoč and Kosjenka with the shepherd children",
      hr: "Treća priča: Regoč i Kosjenka s malim pastirima",
    }),
    shot("5-mill", {
      en: "Tale 7: Mokoš comes to Neva Nevičica at the mill in winter: \"Good day to you … and grind me this bag of grain.\"",
      hr: "Sedma priča: Mokoš dolazi Nevi Nevičici zimi na mlin",
    }),
    shot("6-jagor", {
      en: "Tale 8: the old man with a sheaf of wheat stops Jagor before the hut",
      hr: "Osma priča: starac sa snopom pšenice zaustavlja Jagora pred kolibom",
    }),
  ],
} satisfies Project
