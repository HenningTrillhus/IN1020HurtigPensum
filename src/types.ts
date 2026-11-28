export interface Video { title: string; file: string; summary?: string }

/** En podkast-episode til et tema. Lydfilen ligger i temamappen. */
export interface Podcast {
  title: string
  /** Lydfil i temamappen, f.eks. podkast-dame.m4a */
  file: string
  /** Ikon i /podcast-icons/, uten filendelse (f.eks. «dame» eller «dame-mann»). */
  icon: string
  /** Lengde i sekunder (vises på knappen). */
  duration?: number
  /** Én kort setning om podkasten, vist ved siden av ikonet. */
  description?: string
  /** Eget bakgrunnsbilde til podkastboksen (sti fra roten, f.eks. content/exphil/pod-vite.webp). Går foran delens bilde. */
  banner?: string
}

/** Et fagbegrep brukt i delkapittelet, med forklaring. */
export interface Term { term: string; def: string }

export interface Topic {
  id: string
  chapter?: string
  /** For kapitler uten eget nummer (Datasikkerhet, Nettverk): nøkkelen til kapitlet, f.eks. «nettverk». */
  chapterKey?: string
  title: string
  description: string
  /** Tas ikke med når du blander videoer (f.eks. en lang video som dekker hele kapitlet). */
  noShuffle?: boolean
  /** Lite rundt bilde for delkapittelet (filnavn i delkapittelets mappe). */
  icon?: string
  videos: Video[]
  podcasts?: Podcast[]
  /** Fagbegreper i delkapittelet (vises i fanen «Fagbegreper»). */
  terms?: Term[]
}
