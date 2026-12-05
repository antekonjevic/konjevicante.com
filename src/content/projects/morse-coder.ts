import type { Project } from '../types'

export default {
  slug: "morse-coder",
  name: "Morse Coder",
  status: "completed",
  stage: "on_github",
  version: "1.0.0",
  repo: "browser-morse-coder",
  updated: "2026-12-05",
  live: {
    url: "https://antekonjevic.github.io/browser-morse-coder/",
    label: { en: "Open in the browser", hr: "Otvori u pregledniku" },
  },
  released: "2026-12-05",
  tech: "JavaScript",
  stack: ["Vue 3", "Vite", "Web Audio", "Vitest", "GitHub Actions"],
  tagline: {
    en: "A visual Morse keyer: tap out code and watch each letter light up its path through the Morse tree.",
    hr: "Vizualni Morseov ključ: tipkate kod, a put svakog slova svijetli kroz Morseovo stablo.",
  },
  summary: {
    en: "A visual Morse code keyer and decoder: tap out Morse on one key and watch each letter's path light up through the Morse tree.",
    hr: "Vizualni ključ i dekoder Morseovog koda: tipka se na jednoj tipki, a put svakog slova svijetli kroz Morseovo stablo.",
  },
  description: {
    en: [
      "Morse Coder is a practice key for Morse code. Hold Space or the on-screen key, and as you key each dot and dash, its path through the Morse tree lights up, so you can see where a letter is heading before you finish it. The design is modelled on a brass-and-LED pocket card.",
      "Timing follows the standard ratios: the speed in words per minute sets the length of a dot, and every threshold for dashes, letter gaps and word gaps comes from it. It's a Vue 3 app with the keying logic in composables, the tree drawn in SVG from the codes themselves, and unit tests with Vitest.",
    ],
    hr: [
      "Morse Coder je tipka za vježbanje Morseovog koda. Držite razmaknicu ili tipku na zaslonu, a dok tipkate točke i crte, njihov put kroz Morseovo stablo svijetli, pa se vidi kamo slovo vodi prije nego što ga završite. Dizajn je inspiriran džepnom karticom od mjedi s LED lampicama.",
      "Vrijeme slijedi standardne omjere: brzina u riječima u minuti određuje duljinu točke, a iz nje proizlaze svi pragovi za crte, razmake između slova i razmake između riječi. Riječ je o Vue 3 aplikaciji s logikom tipkanja u composableima, stablom nacrtanim u SVG-u iz samih kodova i unit testovima u Vitestu.",
    ],
  },
  points: {
    en: [
      "A short press is a dot and a long press a dash; pauses of 3 and 7 dot-lengths end letters and words",
      "A speed setting in words per minute sets every timing threshold",
      "A 600 Hz sidetone through Web Audio while the key is down",
      "SVG tree, unit tests with Vitest, and a static build deployed to GitHub Pages by GitHub Actions",
    ],
    hr: [
      "Kratki pritisak je točka, a dugi crta; stanke od 3 i 7 duljina točke završavaju slova i riječi",
      "Brzina u riječima u minuti određuje sve vremenske pragove",
      "Ton od 600 Hz preko Web Audija dok je tipka pritisnuta",
      "SVG stablo, unit testovi s Vitestom i statički build koji GitHub Actions objavljuje na GitHub Pages",
    ],
  },
  screenshots: [
    {
      src: "/projects/morse-coder/keyer.jpg",
      width: 1600,
      height: 1066,
      alt: {
        en: "Morse Coder: the Morse tree on the left, and the message, the key and the speed setting on the right",
        hr: "Morse Coder: Morseovo stablo lijevo, a poruka, tipka i postavka brzine desno",
      },
    },
  ],
} satisfies Project
