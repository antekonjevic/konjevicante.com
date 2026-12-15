import type { Localized, Project, Screenshot } from '../types'

/**
 * Flatline's screenshots are 1200 × 652, or taller where they show a whole page;
 * the overview also comes in the light theme. They are taken from a demo copy with example data.
 */
function shot(name: string, alt: Localized, themed = false, height = 652): Screenshot {
  return themed
    ? { src: `/projects/flatline/${name}-light.jpg`, srcDark: `/projects/flatline/${name}-dark.jpg`, width: 1200, height, alt }
    : { src: `/projects/flatline/${name}.jpg`, width: 1200, height, alt }
}

export default {
  slug: "flatline",
  name: "Flatline",
  status: "completed",
  stage: "on_github",
  repo: "tools-flatline-monitor",
  updated: "2026-12-14",
  released: "2026-11-23",
  tech: "Ruby",
  stack: ["Ruby on Rails 8.1", "SQLite", "Solid Queue", "Caddy", "GitHub Actions"],
  tagline: {
    en: "A self-hosted uptime monitor that shows at a glance which sites are down, and tells you when one goes down.",
    hr: "Samostalno hostani nadzor dostupnosti koji na prvi pogled pokazuje koje stranice ne rade i javlja kad neka padne.",
  },
  summary: {
    en: "A self-hosted uptime monitor for websites and servers: it shows at a glance what is up and what is down, and sends an alert by email or ntfy when something goes down and when it comes back.",
    hr: "Samostalno hostani nadzor dostupnosti web stranica i poslužitelja: na prvi pogled pokazuje što radi, a što ne, i šalje obavijest e-poštom ili preko ntfyja kad nešto padne i kad se vrati.",
  },
  description: {
    en: [
      "Flatline answers one question: are my websites up? It checks every site on a schedule, shows status, uptime and 90 days of daily bars on one page, and keeps six months of history per site: when it went down, for how long and why. There are no analytics, incident reports or team features.",
      "Some failures can't be seen from outside, like a full disk or a stuck job, so a server or scheduled job can also send Flatline a heartbeat. If the pings stop, or a ping reports a failure, that counts as down. When something goes down or comes back, Flatline sends an alert by email, ntfy or both, and an optional daily summary says whether all is well, which also covers the one outage it can't alert about: its own.",
      "You run your own copy. One install script prepares a fresh Ubuntu or Fedora server with Caddy, Ruby, systemd services and a firewall. From then on, every push to main runs the tests and security checks and deploys over SSH, and a release that doesn't answer is rolled back. To avoid false alarms, a site is only marked down once Flatline is sure the problem isn't its own connection.",
    ],
    hr: [
      "Flatline odgovara na jedno pitanje: rade li moje stranice? Provjerava svaku stranicu u redovitim razmacima, na jednoj stranici prikazuje status, dostupnost i 90 dana dnevnih stupaca te čuva šest mjeseci povijesti po stranici: kad je pala, koliko dugo i zašto. Nema analitike, izvještaja o incidentima ni timskih značajki.",
      "Neki se kvarovi ne vide izvana, poput punog diska ili zaglavljenog posla, pa poslužitelj ili zakazani posao može Flatlineu slati i signal da je živ. Ako se signali prestanu javljati ili jedan od njih prijavi grešku, to se računa kao pad. Kad nešto padne ili se vrati, Flatline šalje obavijest e-poštom, preko ntfyja ili oboje, a neobavezni dnevni sažetak javlja je li sve u redu, čime pokriva i jedini pad koji ne može sam prijaviti: vlastiti.",
      "Svatko pokreće vlastitu kopiju. Jedna instalacijska skripta priprema svježi Ubuntu ili Fedora poslužitelj s Caddyjem, Rubyjem, systemd servisima i vatrozidom. Nakon toga svaki push na main pokreće testove i sigurnosne provjere i objavljuje preko SSH-a, a izdanje koje se ne javi vraća se na prethodno. Kako ne bi bilo lažnih uzbuna, stranica se označava nedostupnom tek kad je Flatline siguran da problem nije u njegovoj vlastitoj vezi.",
    ],
  },
  points: {
    en: [
      "Status, 90 days of daily bars and uptime for every site, with six months of history per site",
      "Heartbeats from servers and scheduled jobs: silence or a reported failure counts as down",
      "Alerts by email and ntfy when something goes down and when it comes back, plus an optional daily summary",
      "Marks a site down only when it's sure, ignoring failures caused by its own connection",
      "A secret read-only board link for a phone or a spare screen",
      "Every push to main runs tests and security checks, then deploys over SSH; a release that doesn't answer is rolled back",
      "Plain Rails with import maps: no Node.js and no JavaScript build to install or keep up to date",
    ],
    hr: [
      "Status, 90 dana dnevnih stupaca i dostupnost za svaku stranicu te šest mjeseci povijesti po stranici",
      "Signali od poslužitelja i zakazanih poslova: tišina ili prijavljena greška računa se kao pad",
      "Obavijesti e-poštom i preko ntfyja kad nešto padne i kad se vrati te neobavezni dnevni sažetak",
      "Stranicu označava nedostupnom tek kad je siguran, a ignorira greške uzrokovane vlastitom vezom",
      "Tajna poveznica na pregled samo za čitanje, za mobitel ili dodatni ekran",
      "Svaki push na main pokreće testove i sigurnosne provjere pa objavljuje preko SSH-a; izdanje koje se ne javi vraća se na prethodno",
      "Čisti Rails s import mapama: bez Node.js-a i bez JavaScript builda koji treba instalirati i održavati",
    ],
  },
  screenshots: [
    shot("1-overview", {
      en: "The overview: the status of every website and heartbeat, how long it has been up, 90 daily bars and its uptime",
      hr: "Pregled: status svake stranice i svakog signala, koliko dugo radi, 90 dnevnih stupaca i dostupnost",
    }, true),
    shot("2-add-website", {
      en: "Adding a website, with an optional group, check interval, required text, expected HTTP status and failed checks before it counts as down",
      hr: "Dodavanje stranice, uz neobaveznu grupu, razmak provjera, obavezni tekst, očekivani HTTP status i broj neuspjelih provjera prije nego što se računa kao nedostupna",
    }, false, 810),
    shot("3-import-export", {
      en: "Every website's and heartbeat's settings exported to and imported from a JSON file",
      hr: "Postavke svih stranica i signala izvezene u JSON datoteku i uvezene iz nje",
    }),
    shot("4-board", {
      en: "The secret link to the read-only board, which can be replaced at any time",
      hr: "Tajna poveznica na pregled samo za čitanje, koja se može zamijeniti u bilo kojem trenutku",
    }),
    shot("5-alerts", {
      en: "Alerts: where they are sent, a test button and the recent ones, here for a site that went down and came back",
      hr: "Obavijesti: kamo se šalju, gumb za probnu obavijest i nedavno poslane, ovdje za stranicu koja je pala i vratila se",
    }, false, 865),
  ],
} satisfies Project
