import type { Project } from '../types'

export default {
  slug: "cipher",
  name: "cipher",
  status: "development",
  stage: "early",
  version: "0.1.0",
  repo: "tools-cli-cipher",
  updated: "2026-12-18",
  released: "2026-12-18",
  tech: "JavaScript",
  stack: ["Node.js", "Web Crypto"],
  tagline: {
    en: "A command-line tool that encrypts files and folders with a passphrase, and a library that does the same in browsers.",
    hr: "Alat za naredbeni redak koji datoteke i mape šifrira lozinkom, uz biblioteku koja isto radi u pregledniku.",
  },
  summary: {
    en: "A command-line tool that encrypts files and folders with a passphrase, and a core library that encrypts streams in Node.js and in browsers. It's an early version: the format and code have had no independent review.",
    hr: "Alat za naredbeni redak koji datoteke i mape šifrira lozinkom te biblioteka koja šifrira tokove podataka u Node.js-u i u pregledniku. Rana je verzija: format i kôd još nitko nije neovisno pregledao.",
  },
  description: {
    en: [
      "cipher turns each file into a .enc file that can be stored anywhere: a git repository, a backup drive or cloud storage. It encrypts with AES-256-GCM in 64 KiB chunks, gives every file its own random key and streams the data, so memory use stays flat whatever the size. A file that was changed, cut off or extended is rejected when it's decrypted.",
      "Decrypting takes two things: a key file that stays on your computer and the passphrase that unlocks it. An optional recovery key covers a forgotten passphrase. cipher is careful with originals: an encrypted copy is decrypted and compared before it counts, nothing is deleted unless you ask, and where it would replace a file with different contents it reports a conflict and leaves both alone.",
      "The core has no file or network access. It uses Web Crypto and Web Streams, so the same code runs in Node.js and in browsers, for applications that encrypt before they upload. This is version 0.1.0: the algorithms are public standards, but this format and its code have had no independent review, so anything irreplaceable should also have a second backup made with an established tool such as age.",
    ],
    hr: [
      "cipher od svake datoteke napravi .enc datoteku koju možete držati bilo gdje: u git repozitoriju, na disku sa sigurnosnim kopijama ili u oblaku. Šifrira algoritmom AES-256-GCM u blokovima od 64 KiB, svakoj datoteci daje vlastiti nasumični ključ i čita je dio po dio, pa troši jednako malo memorije koliko god datoteka bila velika. Datoteku koja je izmijenjena, skraćena ili produžena odbija dešifrirati.",
      "Za dešifriranje trebaju dvije stvari: datoteka s ključem, koja ostaje na vašem računalu, i lozinka koja je otključava. Za slučaj da lozinku zaboravite, pri postavljanju možete izraditi i ključ za oporavak. S izvornim datotekama cipher postupa oprezno: šifriranu kopiju prvo dešifrira i usporedi s izvornikom, ništa ne briše dok to ne zatražite, a kad bi morao zamijeniti datoteku drugačijeg sadržaja, prijavi sukob i ne dira nijednu.",
      "Jezgra ne pristupa ni datotekama ni mreži. Oslanja se na Web Crypto i Web Streams, pa isti kôd radi u Node.js-u i u pregledniku, za aplikacije koje šifriraju prije slanja na poslužitelj. Ovo je verzija 0.1.0: algoritmi su javni standardi, ali ovaj format i njegov kôd još nitko nije neovisno pregledao, pa sve što je nenadoknadivo čuvajte i u drugoj kopiji, napravljenoj provjerenim alatom kao što je age.",
    ],
  },
  points: {
    en: [
      "AES-256-GCM in 64 KiB chunks: a changed, cut-off or extended file is always rejected",
      "Decrypting needs both the key file and the passphrase; an optional recovery key covers a forgotten passphrase",
      "Files are streamed, so memory use stays flat at any size",
      "Originals are kept unless you ask, and an encrypted copy is decrypted and compared before it counts",
      "Works with git: the plaintext stays on your computer and only the encrypted folder is committed",
      "The command-line tool uses only what comes with Node.js; the core library also runs in browsers",
      "Tested in Node.js and in Chromium, Firefox and WebKit",
      "No independent review yet, so keep a second backup made with an established tool",
    ],
    hr: [
      "AES-256-GCM u blokovima od 64 KiB: izmijenjena, skraćena ili produžena datoteka uvijek se odbija",
      "Za dešifriranje trebaju i datoteka s ključem i lozinka; ako lozinku zaboravite, pomaže ključ za oporavak",
      "Datoteke se čitaju dio po dio, pa je potrošnja memorije ista bez obzira na veličinu",
      "Izvorne datoteke ostaju dok ne zatražite brisanje, a šifrirana kopija vrijedi tek kad se dešifrira i usporedi s izvornikom",
      "Radi uz git: čitljive datoteke ostaju na vašem računalu, a u repozitorij ide samo šifrirana mapa",
      "Alat za naredbeni redak koristi samo ono što dolazi s Node.js-om; jezgra radi i u pregledniku",
      "Testirano u Node.js-u te u Chromiumu, Firefoxu i WebKitu",
      "Još nema neovisnog pregleda, pa držite i drugu kopiju, napravljenu provjerenim alatom",
    ],
  },
  screenshots: [
    {
      src: "/projects/cipher/help.jpg",
      width: 1376,
      height: 860,
      alt: {
        en: "cipher's help in the terminal: its five commands and the options for each",
        hr: "Pomoć alata cipher u terminalu: pet naredbi i opcije za svaku",
      },
    },
  ],
} satisfies Project
