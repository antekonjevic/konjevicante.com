import type { Localized, Project, Screenshot } from '../types'

function shot(name: string, alt: Localized): Screenshot {
  return { src: `/projects/clean-blackjack/${name}.jpg`, width: 600, height: 1304, alt }
}

export default {
  slug: "clean-blackjack",
  name: "Clean Blackjack",
  status: "completed",
  stage: "on_github",
  repo: "blackjack-ios",
  updated: "2026-11-20",
  released: "2026-11-20",
  tech: "Swift",
  stack: ["Swift", "SwiftUI", "GitHub Actions"],
  tagline: {
    en: "Casino-rules blackjack for iPhone, with no ads, purchases, account or network.",
    hr: "Blackjack za iPhone po kasinskim pravilima, bez reklama, kupnji, računa i mreže.",
  },
  summary: {
    en: "Blackjack for iPhone the way it's dealt in a real casino, with no ads, no purchases, no account and no network.",
    hr: "Blackjack za iPhone kakav se dijeli u pravom kasinu, bez reklama, kupnji, računa i mreže.",
  },
  description: {
    en: [
      "Most blackjack apps are built around coins to buy and ads to watch. Clean Blackjack is just the game, dealt the way a real casino deals it: an 8-deck shoe reshuffled at the cut card, a dealer who stands on all 17s, and the rules printed on the felt.",
      "Every round is kept on the device, with totals, bets and results per hand and a win rate. Sound and haptics are there but off by default. All game logic lives in a Swift package with full test coverage enforced in CI, and the App Store screenshots come from a UI test that plays rounds until it has captured a hand, a split and a blackjack.",
    ],
    hr: [
      "Većina blackjack aplikacija vrti se oko kupnje žetona i gledanja reklama. Clean Blackjack je samo igra, podijeljena kao u pravom kasinu: šu od 8 špilova koji se miješa kod rezne karte, djelitelj koji staje na svih 17 i pravila otisnuta na stolu.",
      "Svaka runda čuva se na uređaju, sa zbrojem, ulogom i ishodom po ruci te postotkom pobjeda. Zvuk i haptika postoje, ali su prema zadanim postavkama isključeni. Sva logika igre nalazi se u Swift paketu s potpunom pokrivenošću testovima koju provjerava CI, a snimke zaslona za App Store izrađuje UI test koji igra runde dok ne snimi ruku, dijeljenje i blackjack.",
    ],
  },
  points: {
    en: [
      "An 8-deck shoe reshuffled at the cut card; the dealer stands on all 17s and blackjack pays 3:2",
      "Doubling on any first two cards except split aces, and splitting up to four hands",
      "Round history on the device with win rate, exportable as JSON",
      "Game logic in its own Swift package; CI fails unless every line, branch and function is covered",
    ],
    hr: [
      "Šu od 8 špilova koji se miješa kod rezne karte; djelitelj staje na svih 17, a blackjack se isplaćuje 3:2",
      "Udvostručenje na bilo koje prve dvije karte osim podijeljenih asova i dijeljenje do četiri ruke",
      "Povijest rundi na uređaju s postotkom pobjeda, uz izvoz u JSON",
      "Logika igre u zasebnom Swift paketu; CI ne prolazi ako svaka linija, grana i funkcija nije pokrivena testovima",
    ],
  },
  screenshots: [
    shot("01-table", {
      en: "The betting table with chips from $1 to $10,000 and the shoe showing cards remaining",
      hr: "Stol za klađenje sa žetonima od 1 do 10.000 dolara i šuom koji pokazuje preostale karte",
    }),
    shot("02-hand", {
      en: "A hand in play, with Hit, Stand, Double and Split",
      hr: "Ruka u igri, s opcijama Hit, Stand, Double i Split",
    }),
    shot("04-split", {
      en: "A split hand, with the active hand highlighted",
      hr: "Podijeljena ruka, s istaknutom aktivnom rukom",
    }),
    shot("05-win", {
      en: "The result of a split: both hands win",
      hr: "Ishod dijeljenja: obje ruke pobjeđuju",
    }),
    shot("07-history", {
      en: "History: rounds played, wins, losses and pushes, win rate and every hand",
      hr: "Povijest: odigrane runde, pobjede, porazi i neriješeno, postotak pobjeda i svaka ruka",
    }),
    shot("08-settings", {
      en: "Settings: bankroll reset, sound, haptics and history export",
      hr: "Postavke: vraćanje početnog iznosa, zvuk, haptika i izvoz povijesti",
    }),
  ],
} satisfies Project
