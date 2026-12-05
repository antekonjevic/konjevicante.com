import type { Localized, Project, Screenshot } from '../types'

/** DoseCue's screenshots are the golden images from its screenshot tests, in light and dark. */
function shot(name: string, alt: Localized): Screenshot {
  return {
    src: `/projects/dosecue/${name}-light.jpg`,
    srcDark: `/projects/dosecue/${name}-dark.jpg`,
    width: 540,
    height: 1170,
    alt,
  }
}

export default {
  slug: "dosecue",
  name: "DoseCue",
  status: "completed",
  stage: "on_github",
  version: "1.0.0",
  repo: "dosecue-android",
  updated: "2026-12-04",
  released: "2026-12-04",
  tech: "Kotlin",
  stack: ["Kotlin", "Jetpack Compose", "Room", "Hilt", "Gradle"],
  tagline: {
    en: "An Android medication reminder that logs every dose, built as a reference codebase.",
    hr: "Android podsjetnik za lijekove koji bilježi svaku dozu, izrađen kao referentni projekt.",
  },
  summary: {
    en: "An Android app that reminds you to take your medication and keeps a record of every dose, built as a reference project for a modern Android codebase.",
    hr: "Android aplikacija koja podsjeća na uzimanje lijekova i bilježi svaku dozu, izrađena kao referentni projekt modernog Android koda.",
  },
  description: {
    en: [
      "DoseCue reminds you when a dose is due, follows up if you don't respond, and keeps a history you can check and correct. It works entirely offline: there are no accounts, the app has no network access, and the data never leaves the phone.",
      "It's also a reference project: small, but built, tested and packaged as if it were shipping to Google Play, to show how a modern Android codebase can be structured. Business rules live in a module with no Android dependency, features are independent modules, and every significant choice has a decision record. The screenshots are the golden images from its screenshot tests, so they always match the current UI. Switch this site between light and dark to see both themes.",
    ],
    hr: [
      "DoseCue podsjeća kad je vrijeme za dozu, ponovno podsjeća ako ne odgovorite i vodi povijest koju možete pregledati i ispraviti. Radi potpuno bez mreže: nema računa, aplikacija nema pristup internetu, a podaci nikad ne napuštaju mobitel.",
      "Ujedno je i referentni projekt: malen, ali izrađen, testiran i zapakiran kao da izlazi na Google Play, kako bi pokazao kako se može složiti moderan Android kod. Poslovna pravila nalaze se u modulu bez ovisnosti o Androidu, značajke su neovisni moduli, a svaki važniji izbor ima zapis odluke. Snimke zaslona su referentne slike iz testova snimki zaslona, pa uvijek odgovaraju trenutnom sučelju. Prebacite ovu stranicu između svijetle i tamne teme da vidite obje.",
    ],
  },
  points: {
    en: [
      "Reminders with a follow-up after 10 minutes; a dose with no response is recorded as missed after 35 minutes",
      "Taken, Skip or Snooze from the notification, quiet hours, flexible schedules and an adherence history",
      "Modules by layer and feature, build rules in convention plugins, and decision records for each choice",
      "Screenshot tests, Room migration tests and an end-to-end test, with CI on GitHub Actions",
      "No accounts and no network access: everything stays on the phone",
    ],
    hr: [
      "Podsjetnici s ponovnim podsjetnikom nakon 10 minuta; doza bez odgovora bilježi se kao propuštena nakon 35 minuta",
      "Uzeto, Preskoči ili Odgodi iz obavijesti, tihi sati, fleksibilni rasporedi i povijest pridržavanja terapije",
      "Moduli po slojevima i značajkama, pravila izgradnje u convention pluginovima i zapisi odluka za svaki izbor",
      "Testovi snimki zaslona, testovi Room migracija i end-to-end test, uz CI na GitHub Actions",
      "Bez računa i bez pristupa mreži: sve ostaje na mobitelu",
    ],
  },
  screenshots: [
    shot("dashboard", {
      en: "Today: progress for the day, a dose due soon with a Mark as taken button, and completed and upcoming doses",
      hr: "Danas: napredak za dan, doza koja uskoro dolazi s gumbom za označavanje i uzete i nadolazeće doze",
    }),
    shot("dose", {
      en: "The dose screen opened from a reminder, with Taken, Skip and Snooze",
      hr: "Zaslon doze otvoren iz podsjetnika, s opcijama Uzeto, Preskoči i Odgodi",
    }),
    shot("history", {
      en: "Adherence history: weekly and monthly rates and a bar chart of the last 7 days",
      hr: "Povijest pridržavanja: tjedni i mjesečni postotak i stupčasti grafikon zadnjih 7 dana",
    }),
    shot("medication-form", {
      en: "The form for adding a medication: dosage, frequency, reminder times, days and end date",
      hr: "Obrazac za dodavanje lijeka: doza, učestalost, vrijeme podsjetnika, dani i datum završetka",
    }),
    shot("medication-list", {
      en: "The list of medications with their dosage and schedule",
      hr: "Popis lijekova s dozom i rasporedom",
    }),
    shot("settings", {
      en: "Settings: snooze length, quiet hours, time zone and data export",
      hr: "Postavke: trajanje odgode, tihi sati, vremenska zona i izvoz podataka",
    }),
  ],
} satisfies Project
