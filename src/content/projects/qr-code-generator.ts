import type { Project } from '../types'

export default {
  slug: "qr-code-generator",
  name: "QR Code Generator",
  status: "completed",
  stage: "on_github",
  repo: "browser-qr-code-generator",
  updated: "2026-12-06",
  live: {
    url: "https://antekonjevic.github.io/browser-qr-code-generator/",
    label: { en: "Open in the browser", hr: "Otvori u pregledniku" },
  },
  released: "2026-12-06",
  tech: "JavaScript",
  stack: ["Vue 3", "Vite", "qr-code-styling", "jsPDF", "Playwright", "GitHub Actions"],
  tagline: {
    en: "A styled QR code generator that runs entirely in the browser: no server, no account, no expiring codes.",
    hr: "Generator stiliziranih QR kodova koji radi u cijelosti u pregledniku: bez poslužitelja, računa i kodova koji istječu.",
  },
  summary: {
    en: "A free QR code generator with colors, shapes and logos that runs entirely in the browser, so nothing you type or upload leaves your device.",
    hr: "Besplatni generator QR kodova s bojama, oblicima i logotipima koji radi u cijelosti u pregledniku, pa ništa što upišete ili učitate ne napušta vaš uređaj.",
  },
  description: {
    en: [
      "Most QR code sites hide the download behind an account, put a tracking redirect in the code, and let it expire when you stop paying. QR Code Generator does the whole job in the browser: the content is encoded straight into the image, so the codes never expire, and nothing you type or upload is sent anywhere. The test suite fails if the page makes a single request to another origin.",
      "It covers the usual content types, from URLs and Wi-Fi to vCards, calendar events and crypto addresses, with gradients, custom eye colors, a choice of body and eye shapes, and a built-in or uploaded logo. Codes download as PNG, SVG, PDF, JPG or WEBP, and designs can be saved in the browser or exported as JSON. It's a Vue 3 app on qr-code-styling, built with Vite and deployed to GitHub Pages by GitHub Actions.",
      "Every push runs an end-to-end test in headless Chrome that downloads a code for each content type, template, shape and logo preset, then decodes every image with two independent QR readers and checks it matches the input exactly.",
    ],
    hr: [
      "Većina stranica za QR kodove skriva preuzimanje iza računa, u kod ugrađuje preusmjeravanje radi praćenja i gasi ga kad prestanete plaćati. QR Code Generator cijeli posao obavlja u pregledniku: sadržaj se zapisuje izravno u sliku, pa kodovi nikad ne istječu, a ništa što upišete ili učitate ne šalje se nikamo. Testovi padaju ako stranica pošalje i jedan zahtjev prema drugoj domeni.",
      "Pokriva uobičajene vrste sadržaja, od URL-ova i Wi-Fija do vCard kontakata, kalendarskih događaja i kripto adresa, uz gradijente, prilagođene boje očiju, izbor oblika tijela i očiju te ugrađeni ili učitani logotip. Kodovi se preuzimaju kao PNG, SVG, PDF, JPG ili WEBP, a dizajni se mogu spremiti u pregledniku ili izvesti kao JSON. Riječ je o Vue 3 aplikaciji na qr-code-stylingu, izgrađenoj Viteom i objavljenoj na GitHub Pages preko GitHub Actionsa.",
      "Svaki push pokreće end-to-end test u headless Chromeu koji preuzme kod za svaku vrstu sadržaja, predložak, oblik i logotip, zatim svaku sliku dekodira dvama neovisnim QR čitačima i provjerava da točno odgovara unosu.",
    ],
  },
  points: {
    en: [
      "Runs entirely in the browser; the tests fail on any network request to another origin",
      "14 content types, including vCard, MeCard, Wi-Fi, calendar events and crypto addresses",
      "Gradients, eye colors, 6 body shapes, 7 eye frames, 6 eye balls, and built-in or uploaded logos",
      "Downloads as PNG, SVG, PDF, JPG or WEBP; designs saved in the browser or exported as JSON",
      "Every downloaded code is verified by two independent QR readers in headless Chrome",
    ],
    hr: [
      "Radi u cijelosti u pregledniku; testovi padaju na bilo koji mrežni zahtjev prema drugoj domeni",
      "14 vrsta sadržaja, uključujući vCard, MeCard, Wi-Fi, kalendarske događaje i kripto adrese",
      "Gradijenti, boje očiju, 6 oblika tijela, 7 okvira očiju, 6 zjenica te ugrađeni ili učitani logotipi",
      "Preuzimanje kao PNG, SVG, PDF, JPG ili WEBP; dizajni spremljeni u pregledniku ili izvezeni kao JSON",
      "Svaki preuzeti kod provjeravaju dva neovisna QR čitača u headless Chromeu",
    ],
  },
  screenshots: [
    {
      src: "/projects/qr-code-generator/generator.jpg",
      width: 1600,
      height: 1146,
      alt: {
        en: "QR Code Generator: the content and customization panels on the left, and the styled QR preview with download settings on the right",
        hr: "QR Code Generator: ploče za sadržaj i prilagodbu lijevo, a pregled stiliziranog QR koda s postavkama preuzimanja desno",
      },
    },
  ],
} satisfies Project
