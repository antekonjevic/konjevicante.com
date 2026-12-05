import type { Project } from '../types'

export default {
  slug: "dff",
  name: "dff",
  status: "completed",
  stage: "on_github",
  version: "1.0.0",
  repo: "tools-duplicate-file-finder",
  updated: "2026-11-22",
  released: "2026-11-22",
  tech: "JavaScript",
  stack: ["Node.js"],
  tagline: {
    en: "A read-only command-line tool that finds duplicate files and writes a report.",
    hr: "Alat za naredbeni redak koji samo čita, pronalazi duplikate datoteka i zapisuje izvještaj.",
  },
  summary: {
    en: "A read-only command-line tool for macOS and Linux that finds files with identical content and writes a report.",
    hr: "Alat za naredbeni redak za macOS i Linux koji samo čita, pronalazi datoteke istog sadržaja i zapisuje izvještaj.",
  },
  description: {
    en: [
      "dff scans folders, or the user-data areas of a whole system, finds files with identical content and writes a report: a summary in the terminal and the full list as JSON, CSV or text. Where the copies' dates differ, it suggests which one to keep; where they don't, it leaves the decision to you.",
      "It never touches the files it scans, so it's safe to point at a whole disk or a backup drive. It's fast because it avoids reading: files with a unique size are skipped, and large files are compared at both ends before they're hashed in full. It runs on macOS and Linux with Node.js built-ins only.",
    ],
    hr: [
      "dff pretražuje mape ili korisničke podatke cijelog sustava, pronalazi datoteke istog sadržaja i zapisuje izvještaj: sažetak u terminalu i cijeli popis kao JSON, CSV ili tekst. Kad se datumi kopija razlikuju, predlaže koju zadržati; kad se ne razlikuju, odluku prepušta vama.",
      "Nikad ne dira datoteke koje pretražuje, pa ga je sigurno pokrenuti nad cijelim diskom ili diskom sa sigurnosnim kopijama. Brz je jer izbjegava čitanje: datoteke jedinstvene veličine preskače, a velike datoteke uspoređuje na oba kraja prije nego što izračuna puni hash. Radi na macOS-u i Linuxu, samo s ugrađenim modulima Node.js-a.",
    ],
  },
  points: {
    en: [
      "Duplicates are byte-identical, confirmed by a full SHA-256, so there are no false positives",
      "Never reads files with a unique size, and checks both ends of large files before reading them in full",
      "Never moves, deletes or changes a file; the only file it writes is its report (JSON, CSV or text)",
      "Skips system folders, caches, node_modules and cloud placeholders by default",
      "Uses only what comes with Node.js, so there's nothing else to install or trust",
    ],
    hr: [
      "Duplikati su identični do bajta, potvrđeni punim SHA-256, pa nema lažnih pogodaka",
      "Ne čita datoteke jedinstvene veličine, a velike datoteke provjerava na oba kraja prije čitanja u cijelosti",
      "Nikad ne premješta, briše ni mijenja datoteke; jedina datoteka koju zapisuje je izvještaj (JSON, CSV ili tekst)",
      "Prema zadanim postavkama preskače sistemske mape, predmemoriju, node_modules i nepreuzete datoteke iz oblaka",
      "Koristi samo ono što dolazi s Node.js-om, pa nema ničeg dodatnog što treba instalirati ili čemu treba vjerovati",
    ],
  },
  screenshots: [
    {
      src: "/projects/dff/help.jpg",
      width: 1376,
      height: 1126,
      alt: {
        en: "dff's help in the terminal: usage, filters, scope and output options, and exit codes",
        hr: "Pomoć alata dff u terminalu: upotreba, filtri, opseg, opcije izlaza i izlazni kodovi",
      },
    },
  ],
} satisfies Project
