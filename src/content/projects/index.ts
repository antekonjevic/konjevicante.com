import type { Project } from '../types'
import aChatRoom from './a-chat-room'
import bringYourOwnMenu from './bring-your-own-menu'
import cipher from './cipher'
import cleanBlackjack from './clean-blackjack'
import dff from './dff'
import dosecue from './dosecue'
import flatline from './flatline'
import igReelDownloader from './ig-reel-downloader'
import localLedger from './local-ledger'
import mailServer from './mail-server'
import mockframe from './mockframe'
import morseCoder from './morse-coder'
import myWishlist from './my-wishlist'
import nook from './nook'
import priceIzDavnine from './price-iz-davnine'
import qrCodeGenerator from './qr-code-generator'
import toolbox from './toolbox'

/** Every project, newest release first. Projects released the same day keep the order listed here. */
export const projects: Project[] = [
  myWishlist,
  cipher,
  bringYourOwnMenu,
  localLedger,
  toolbox,
  qrCodeGenerator,
  morseCoder,
  dosecue,
  aChatRoom,
  nook,
  priceIzDavnine,
  mailServer,
  flatline,
  dff,
  cleanBlackjack,
  igReelDownloader,
  mockframe,
].sort((a, b) => b.released.localeCompare(a.released))

/** Main technologies, most projects first, for the overview's filter. */
export const techs: string[] = [...new Set(projects.map((p) => p.tech))].sort(
  (a, b) => projects.filter((p) => p.tech === b).length - projects.filter((p) => p.tech === a).length || a.localeCompare(b),
)

export function findProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}
