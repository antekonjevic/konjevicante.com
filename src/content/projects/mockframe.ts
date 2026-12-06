import type { Project } from '../types'

export default {
  slug: "mockframe",
  name: "MockFrame",
  status: "completed",
  stage: "app_store",
  repo: "mockframe-ios",
  updated: "2026-12-01",
  live: {
    url: "https://apps.apple.com/app/mockframe/id6758908103",
    label: { en: "View on the App Store", hr: "Pogledaj na App Storeu" },
  },
  released: "2026-01-31",
  tech: "Swift",
  stack: ["Swift", "SwiftUI"],
  tagline: {
    en: "An iPhone app that patches a screenshot with a region copied pixel for pixel from another.",
    hr: "iPhone aplikacija koja popravlja snimku zaslona područjem kopiranim piksel po piksel iz druge snimke.",
  },
  summary: {
    en: "An iPhone app that fixes a screenshot with part of another one, copying a selected region pixel for pixel.",
    hr: "iPhone aplikacija koja popravlja snimku zaslona dijelom druge snimke, kopirajući odabrano područje piksel po piksel.",
  },
  description: {
    en: [
      "MockFrame is for the screenshot that's almost right: a status bar showing the wrong time, a notification in the way, or content that looked better in another take. Pick a base and an overlay of the same size, draw a rectangle on the overlay, and MockFrame copies exactly those pixels onto the base.",
      "Nothing is resampled. The selection snaps to whole pixels, rotated photos are turned upright before copying, and the result is saved as a lossless PNG at full size with the original colour profile. The image logic is a separate Swift package, and CI fails unless every line, branch and function in it is covered by tests.",
    ],
    hr: [
      "MockFrame je za snimku zaslona koja je gotovo dobra: statusna traka s krivim vremenom, obavijest koja smeta ili sadržaj koji je bolje izgledao na drugoj snimci. Odaberete osnovnu snimku i preklopnu snimku iste veličine, nacrtate pravokutnik na preklopnoj, a MockFrame točno te piksele kopira na osnovnu.",
      "Ništa se ne preuzorkuje. Odabir se poravnava na cijele piksele, okrenute fotografije prije kopiranja se uspravljaju, a rezultat se sprema kao PNG bez gubitaka, u punoj veličini i s izvornim profilom boja. Logika obrade slike je zaseban Swift paket, a CI ne prolazi ako svaka linija, grana i funkcija u njemu nije pokrivena testovima.",
    ],
  },
  points: {
    en: [
      "Copies a region from one screenshot onto another of the same size, with no scaling, blending or smoothing",
      "Saves a lossless PNG at full size and keeps the colour profile",
      "Zoom up to 10× to check details; the selection is shown in exact pixels",
      "Image logic in its own Swift package, tested separately from the UI, with a coverage check",
      "Works offline and only sees the screenshots you pick",
    ],
    hr: [
      "Kopira područje s jedne snimke na drugu iste veličine, bez skaliranja, miješanja ili zaglađivanja",
      "Sprema PNG bez gubitaka u punoj veličini i zadržava profil boja",
      "Zumiranje do 10× za provjeru detalja; odabir se prikazuje u točnim pikselima",
      "Logika obrade slike u zasebnom Swift paketu, testirana odvojeno od sučelja, uz provjeru pokrivenosti",
      "Radi bez mreže i vidi samo odabrane snimke",
    ],
  },
  screenshots: [
    {
      src: "/projects/mockframe/1-base.jpg",
      width: 600,
      height: 1304,
      alt: { en: "The editor with the base screenshot loaded", hr: "Uređivač s učitanom osnovnom snimkom" },
    },
    {
      src: "/projects/mockframe/2-overlay.jpg",
      width: 600,
      height: 1304,
      alt: { en: "The editor with both the base and the overlay loaded", hr: "Uređivač s učitanom osnovnom i preklopnom snimkom" },
    },
    {
      src: "/projects/mockframe/3-region.jpg",
      width: 600,
      height: 1304,
      alt: {
        en: "Selecting a region on the overlay, with its position and size in pixels",
        hr: "Odabir područja na preklopnoj snimci, s položajem i veličinom u pikselima",
      },
    },
    {
      src: "/projects/mockframe/4-preview.jpg",
      width: 600,
      height: 1304,
      alt: { en: "Preview of the finished screenshot", hr: "Pregled gotove snimke zaslona" },
    },
  ],
} satisfies Project
