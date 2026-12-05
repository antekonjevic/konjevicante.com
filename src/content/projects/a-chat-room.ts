import type { Project } from '../types'

export default {
  slug: "a-chat-room",
  name: "A Chat Room",
  status: "development",
  stage: "private",
  repo: null,
  updated: null,
  released: "2026-11-28",
  tech: "Swift",
  stack: ["Swift", "CryptoKit", "Go", "Python", "WebSocket"],
  tagline: {
    en: "A private iPhone messenger for two people who have met in person; every room is gone within an hour.",
    hr: "Privatna iPhone aplikacija za dopisivanje dvoje ljudi koji su se upoznali uživo; svaka soba nestaje unutar sat vremena.",
  },
  summary: {
    en: "An iPhone messenger for two people who have met in person. They pair by scanning each other's QR codes, and a room lasts until one of them leaves or an hour passes. After that, nothing remains anywhere.",
    hr: "iPhone aplikacija za dopisivanje između dvoje ljudi koji su se upoznali uživo. Povezuju se skeniranjem QR kodova, a soba traje dok je jedno od njih ne napusti ili dok ne prođe sat vremena. Nakon toga nigdje ništa ne ostaje.",
  },
  description: {
    en: [
      "A Chat Room is for a conversation that shouldn't outlive the moment. Two people who have met in person open the app, scan each other's QR codes and get a private room. The room ends when either of them leaves or after an hour, and the server never holds anything it could read.",
      "Most of the work so far is the part that has to be right before any UI: ACR1, a written protocol built on the Noise KKpsk2 pattern, with a threat model and test vectors for every step. Two independent implementations, in Python and Go, reproduce those vectors, and the Swift package and the relay have to reproduce them too. The groundwork also covers the privacy policy, terms of use, the App Store listing and a backlog for every milestone.",
    ],
    hr: [
      "A Chat Room služi za razgovor koji ne treba nadživjeti trenutak. Dvoje ljudi koji su se upoznali uživo otvore aplikaciju, skeniraju QR kodove jedno drugome i dobiju privatnu sobu. Soba nestaje kad je jedno od njih napusti ili nakon sat vremena, a poslužitelj ni u jednom trenutku nema ništa što bi mogao pročitati.",
      "Većina dosadašnjeg rada odnosi se na dio koji mora biti ispravan prije ikakvog sučelja: ACR1, pisani protokol temeljen na Noise uzorku KKpsk2, s modelom prijetnji i testnim vektorima za svaki korak. Dvije neovisne implementacije, u Pythonu i Go-u, reproduciraju te vektore, a moraju ih reproducirati i Swift paket i relay. Pripremljeni su i politika privatnosti, uvjeti korištenja, opis za App Store i backlog za svaku etapu.",
    ],
  },
  points: {
    en: [
      "ACR1 protocol specification with a threat model and test vectors for every derivation, handshake, message and frame",
      "Two independent reference implementations, in Python and Go, both checked against the official third-party Noise test vector",
      "A Go WebSocket relay that only forwards ciphertext and keeps everything in RAM",
      "RoomCrypto, a Swift package that implements the protocol on CryptoKit with no third-party dependencies",
      "A separate safety service that stores reports sealed and deletes them after 90 days",
    ],
    hr: [
      "Specifikacija protokola ACR1 s modelom prijetnji i testnim vektorima za svaku derivaciju, rukovanje, poruku i okvir",
      "Dvije neovisne referentne implementacije, u Pythonu i Go-u, obje provjerene službenim Noise testnim vektorom treće strane",
      "Relay u Go-u preko WebSocketa koji samo prosljeđuje šifrirani sadržaj i sve drži u RAM-u",
      "RoomCrypto, Swift paket koji implementira protokol na CryptoKitu bez vanjskih ovisnosti",
      "Zasebni sigurnosni servis koji prijave sprema zapečaćene i briše ih nakon 90 dana",
    ],
  },
} satisfies Project
