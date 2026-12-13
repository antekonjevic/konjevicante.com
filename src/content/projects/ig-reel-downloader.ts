import type { Project } from '../types'

export default {
  slug: "ig-reel-downloader",
  name: "IG Reel Downloader",
  status: "completed",
  stage: "on_github",
  version: "1.0.0",
  repo: "ce-ig-reel-downloader",
  updated: "2026-11-20",
  released: "2026-11-20",
  tech: "JavaScript",
  stack: ["JavaScript", "Chrome extension (MV3)"],
  tagline: {
    en: "A minimal Chrome extension that downloads the Instagram video you're watching.",
    hr: "Minimalno Chrome proširenje koje preuzima Instagram video koji upravo gledate.",
  },
  summary: {
    en: "A minimal Chrome extension that downloads the Instagram video you're watching.",
    hr: "Minimalno Chrome proširenje koje preuzima Instagram video koji upravo gledate.",
  },
  description: {
    en: [
      "Click the toolbar icon, or press Alt+Shift+D, and the Instagram video you're watching is saved to your Downloads folder. That's the whole extension.",
      "It reads the post's shortcode from the page, decodes it into Instagram's numeric media id and asks Instagram's own web API for the highest-resolution version, using the session you're already logged in with. It does nothing until you click, needs only three permissions and is small enough to read in a few minutes. It isn't on the Chrome Web Store and won't be: you install it from source.",
    ],
    hr: [
      "Kliknite ikonu na alatnoj traci ili pritisnite Alt+Shift+D i Instagram video koji gledate sprema se u mapu Preuzimanja. To je cijelo proširenje.",
      "Iz stranice čita kratki kod objave, pretvara ga u Instagramov brojčani ID medija i od Instagramovog web API-ja traži verziju najveće rezolucije, koristeći sesiju u kojoj ste već prijavljeni. Ne radi ništa dok ne kliknete, treba samo tri dozvole i dovoljno je malo da se pročita za nekoliko minuta. Nije u Chrome Web Storeu i neće biti: instalira se iz izvornog koda.",
    ],
  },
  points: {
    en: [
      "One click or Alt+Shift+D saves the video as <username>_<shortcode>.mp4",
      "Decodes the post's shortcode into Instagram's media id and asks Instagram's own web API for the highest-resolution video",
      "Runs only when you click; permissions are limited to activeTab, scripting and downloads",
      "Under 200 lines of code with no build step or dependencies, small enough to read before you install it",
      "Not on the Chrome Web Store; installed from source",
    ],
    hr: [
      "Jedan klik ili Alt+Shift+D sprema video kao <username>_<shortcode>.mp4",
      "Pretvara kratki kod objave u Instagramov ID medija i od Instagramovog web API-ja traži video najveće rezolucije",
      "Pokreće se samo na klik; dozvole su ograničene na activeTab, scripting i downloads",
      "Manje od 200 linija koda, bez koraka izgradnje i bez ovisnosti, pa ga se može pročitati prije instalacije",
      "Nije u Chrome Web Storeu; instalira se iz izvornog koda",
    ],
  },
  cover: {
    src: "/projects/ig-reel-downloader/cover-light.jpg",
    srcDark: "/projects/ig-reel-downloader/cover-dark.jpg",
    width: 1600,
    height: 1000,
    alt: {
      en: "The extension's icon: a white download arrow on a purple tile",
      hr: "Ikona proširenja: bijela strelica za preuzimanje na ljubičastoj podlozi",
    },
  },
} satisfies Project
