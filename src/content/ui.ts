import type { Lang, Localized, StageKey } from './types'

const en = {
  pageTitle: 'Ante Konjevic — Software Engineer',
  projectsPageTitle: 'Personal projects — Ante Konjevic',
  description: 'Ante Konjevic, software engineer in Zagreb, Croatia. Employment history and personal projects.',
  projectsDescription: 'Apps, tools and a game Ante Konjevic builds in his own time, with screenshots and the story behind each.',
  title: 'Software Engineer',
  location: 'Zagreb, Croatia',
  home: 'Home',
  sections: 'Sections',
  experience: 'Experience',
  personalProjects: 'Personal projects',
  projectsIntro: 'Things I build in my own time, newest first. Open a project for screenshots and the full story.',
  statusDevelopment: 'In active development',
  statusCompleted: 'Finished',
  filterStatus: 'Status',
  filterTech: 'Main tech',
  filterAll: 'All',
  noImage: 'No image yet',
  details: 'Details',
  repository: 'Repository',
  open: 'Open',
  repoPrivate: 'Repository not public yet',
  updated: 'Updated',
  allRepos: 'All repositories on GitHub',
  about: 'About',
  highlights: 'Highlights',
  screenshots: 'Screenshots',
  stack: 'Stack',
  parts: 'Parts',
  partsLink: 'Code and repositories',
  openSource: 'Open source',
  closedSource: 'Closed source',
  previous: 'Previous',
  next: 'Next',
  close: 'Close',
  enlarge: 'Enlarge',
  imageOf: '{n} of {total}',
  language: 'Language',
  toDark: 'Switch to dark theme',
  toLight: 'Switch to light theme',
  lastUpdated: 'Last updated',
  present: 'present',
  notFoundTitle: 'Page not found',
  notFoundText: 'There is nothing at this address.',
  backHome: 'Back to the home page',
}

export type UiStrings = typeof en

const hr: UiStrings = {
  pageTitle: 'Ante Konjevic — Software Engineer',
  projectsPageTitle: 'Osobni projekti — Ante Konjevic',
  description: 'Ante Konjevic, softverski inženjer iz Zagreba. Radno iskustvo i osobni projekti.',
  projectsDescription: 'Aplikacije, alati i igra koje Ante Konjevic radi u slobodno vrijeme, sa snimkama zaslona i pričom iza svakog projekta.',
  title: 'Software Engineer',
  location: 'Zagreb, Hrvatska',
  home: 'Početna',
  sections: 'Odjeljci',
  experience: 'Radno iskustvo',
  personalProjects: 'Osobni projekti',
  projectsIntro: 'Projekti koje radim u slobodno vrijeme, od najnovijeg. Otvorite projekt za detalje.',
  statusDevelopment: 'U aktivnom razvoju',
  statusCompleted: 'Završeno',
  filterStatus: 'Status',
  filterTech: 'Glavna tehnologija',
  filterAll: 'Sve',
  noImage: 'Slika još ne postoji',
  details: 'Detalji',
  repository: 'Repozitorij',
  open: 'Otvori',
  repoPrivate: 'Repozitorij još nije javan',
  updated: 'Ažurirano',
  allRepos: 'Svi repozitoriji na GitHubu',
  about: 'O projektu',
  highlights: 'Istaknuto',
  screenshots: 'Snimke zaslona',
  stack: 'Tehnologije',
  parts: 'Dijelovi projekta',
  partsLink: 'Kod i repozitoriji',
  openSource: 'Otvoreni kod',
  closedSource: 'Zatvoreni kod',
  previous: 'Prethodni',
  next: 'Sljedeći',
  close: 'Zatvori',
  enlarge: 'Povećaj',
  imageOf: '{n} od {total}',
  language: 'Jezik',
  toDark: 'Prebaci na tamnu temu',
  toLight: 'Prebaci na svijetlu temu',
  lastUpdated: 'Zadnje ažuriranje',
  present: 'danas',
  notFoundTitle: 'Stranica nije pronađena',
  notFoundText: 'Na ovoj adresi nema ničega.',
  backHome: 'Natrag na početnu stranicu',
}

export const ui: Record<Lang, UiStrings> = { en, hr }

export const langNames: Localized = { en: 'English', hr: 'Hrvatski' }

export const stages: Record<StageKey, Localized> = {
  on_github: { en: 'Released on GitHub', hr: 'Objavljeno na GitHubu' },
  github_only: { en: 'On GitHub, not on the App Store', hr: 'Na GitHubu, nije na App Storeu' },
  not_on_github: { en: 'Not on GitHub yet', hr: 'Još nije na GitHubu' },
  early: { en: 'Early version', hr: 'Rana verzija' },
  active: { en: 'Usable, in active development', hr: 'Upotrebljivo, u aktivnom razvoju' },
  private: { en: 'Private for now', hr: 'Zasad privatno' },
  live: { en: 'Live, in active development', hr: 'Objavljeno, u aktivnom razvoju' },
  app_store: { en: 'On the App Store', hr: 'Dostupno na App Storeu' },
  app_coming_soon: { en: 'Relay released, app coming soon', hr: 'Relay objavljen, aplikacija uskoro' },
}

const MONTHS: Localized<string[]> = {
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  hr: ['siječanj', 'veljača', 'ožujak', 'travanj', 'svibanj', 'lipanj', 'srpanj', 'kolovoz', 'rujan', 'listopad', 'studeni', 'prosinac'],
}

/** "2021-11" → "November 2021" / "studeni 2021." */
export function monthYear(value: string, lang: Lang): string {
  const [year, month] = value.split('-').map(Number)
  const name = MONTHS[lang][(month ?? 1) - 1]
  return lang === 'hr' ? `${name} ${year}.` : `${name} ${year}`
}

/** "2026-11-27" → "27 Nov 2026" / "27. 11. 2026." */
export function fullDate(value: string, lang: Lang): string {
  const [year, month, day] = value.slice(0, 10).split('-').map(Number)
  if (lang === 'hr') return `${day}. ${month}. ${year}.`
  return `${day} ${MONTHS.en[(month ?? 1) - 1]?.slice(0, 3)} ${year}`
}

/** Length of a role, counting both the first and the last month: "4 yrs 8 mos" / "4 god. 8 mj." */
export function duration(from: string, to: string, lang: Lang): string {
  const [fy = 0, fm = 1] = from.split('-').map(Number)
  const [ty = 0, tm = 1] = to.split('-').map(Number)
  const months = (ty - fy) * 12 + (tm - fm) + 1
  const y = Math.floor(months / 12)
  const m = months % 12
  const parts =
    lang === 'hr'
      ? [y && `${y} god.`, m && `${m} mj.`]
      : [y && `${y} ${y === 1 ? 'yr' : 'yrs'}`, m && `${m} ${m === 1 ? 'mo' : 'mos'}`]
  return parts.filter(Boolean).join(' ')
}

/** "1 project" / "3 projects"; in Croatian "1 projekt", "3 projekta", "5 projekata". */
export function projectCount(n: number, lang: Lang): string {
  if (lang === 'en') return `${n} ${n === 1 ? 'project' : 'projects'}`
  const one = n % 10 === 1 && n % 100 !== 11
  const few = n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14)
  return `${n} ${one ? 'projekt' : few ? 'projekta' : 'projekata'}`
}
