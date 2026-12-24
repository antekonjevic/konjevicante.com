import type { Project } from '../types'

export default {
  slug: "mail-server",
  name: "Self-hosted mail server",
  status: "completed",
  stage: "on_github",
  repo: "tools-mail-server",
  updated: "2026-11-25",
  released: "2026-11-25",
  tech: "Shell",
  stack: ["Shell", "Postfix", "Dovecot", "Rspamd", "restic"],
  tagline: {
    en: "Shell scripts that turn a fresh Ubuntu VPS into a complete mail server for your own domains.",
    hr: "Shell skripte koje svježi Ubuntu VPS pretvaraju u potpun mail poslužitelj za vlastite domene.",
  },
  summary: {
    en: "Shell scripts that turn a fresh Ubuntu 26.04 VPS into a complete mail server for your own domains, with Postfix, Dovecot and Rspamd.",
    hr: "Shell skripte koje svježi Ubuntu 26.04 VPS pretvaraju u potpun mail poslužitelj za vlastite domene, s Postfixom, Dovecotom i Rspamdom.",
  },
  description: {
    en: [
      "A tested setup for running your own email on your own server: a few domains and mailboxes, read and sent from ordinary mail apps such as Apple Mail and Thunderbird. All of the configuration is plain text in the repository, installed by scripts you can read before you run them.",
      "It's deliberately one specific setup rather than a platform with an option for every case. There's no webmail and no admin web interface, so less is exposed to the internet. Deliverability is handled from the start: SPF, DKIM, DMARC, MTA-STS and reverse DNS, with the exact records for each domain and a live check of which ones are in place. Backups, monitoring, updates and alerts are part of the setup, and the whole install is tested end to end in a local container.",
    ],
    hr: [
      "Provjeren postav za vlastitu e-poštu na vlastitom poslužitelju: nekoliko domena i sandučića, s čitanjem i slanjem iz običnih mail aplikacija poput Apple Maila i Thunderbirda. Sva konfiguracija je običan tekst u repozitoriju, a instaliraju je skripte koje možete pročitati prije pokretanja.",
      "Namjerno je riječ o jednom određenom postavu, a ne o platformi s opcijom za svaki slučaj. Nema webmaila ni administratorskog web sučelja, pa je prema internetu izloženo manje toga. Isporučivost je riješena od početka: SPF, DKIM, DMARC, MTA-STS i reverzni DNS, uz točne zapise za svaku domenu i provjeru uživo koji su već postavljeni. Sigurnosne kopije, nadzor, ažuriranja i upozorenja dio su postava, a cijela instalacija testirana je od početka do kraja u lokalnom kontejneru.",
    ],
  },
  points: {
    en: [
      "Several domains and mailboxes on one server, with aliases and plus-addressing",
      "SPF, DKIM, DMARC and MTA-STS, plus the exact DNS records for each domain with a live check",
      "IMAP and SMTP over TLS only, SSH key-only login and fail2ban",
      "Nightly encrypted backups with restic, and a monthly restore test",
      "Monitoring and alerts, and one admin command, mailctl, for day-to-day tasks",
      "Tested end to end in a local container",
    ],
    hr: [
      "Više domena i sandučića na jednom poslužitelju, s aliasima i plus-adresama",
      "SPF, DKIM, DMARC i MTA-STS te točni DNS zapisi za svaku domenu s provjerom uživo",
      "IMAP i SMTP samo preko TLS-a, SSH prijava samo ključem i fail2ban",
      "Noćne šifrirane sigurnosne kopije s resticom i mjesečni test vraćanja",
      "Nadzor i upozorenja te jedna administratorska naredba, mailctl, za svakodnevne zadatke",
      "Testirano od početka do kraja u lokalnom kontejneru",
    ],
  },
  cover: {
    src: "/projects/mail-server/cover-light.jpg",
    srcDark: "/projects/mail-server/cover-dark.jpg",
    width: 1600,
    height: 1000,
    alt: {
      en: "An envelope icon on a blue tile",
      hr: "Ikona omotnice na plavoj podlozi",
    },
  },
} satisfies Project
