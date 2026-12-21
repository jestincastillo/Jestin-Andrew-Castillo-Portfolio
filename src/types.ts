// The shapes that every project file in src/content/projects/ must follow.
// TypeScript will underline anything that's misspelled or missing, which makes
// adding/removing sections and pictures hard to get wrong.

export interface ProjectImage {
  /**
   * Path inside public/images/, e.g. "baja/frame-fea.png" for the file
   * public/images/baja/frame-fea.png. Full https:// URLs also work.
   * If the file doesn't exist yet, a placeholder box is shown instead.
   */
  src: string
  /** Shown under the image. */
  caption?: string
  /**
   * Which part to keep in view when a frame trims the picture to fill it, as
   * "x% y%" (e.g. '60% 50%' keeps slightly right of center). Defaults to the center.
   */
  focus?: string
  /** Screen-reader description. Falls back to the caption. */
  alt?: string
}

export interface ProjectVideo {
  /** Path inside public/, e.g. "videos/baja/ohio-endurance-30s.mp4". MP4 (H.264) plays everywhere. */
  src: string
  /** Optional still image shown before the video loads, path inside public/images/. */
  poster?: string
  caption?: string
}

export interface ProjectSection {
  /** Section heading. Also appears in the "On this page" sidebar. */
  title: string
  /** Each string is one paragraph. */
  paragraphs?: string[]
  /** Optional bulleted list shown after the paragraphs. */
  bullets?: string[]
  /** Optional pictures shown after the text. */
  images?: ProjectImage[]
  /** Optional embedded web app (e.g. a live demo), shown after the text. */
  embed?: ProjectEmbed
  /** Optional short video clip shown after the text, before the pictures. */
  video?: ProjectVideo
  /** Optional row of smaller clips, two per row, shown after `video` and before the pictures. */
  videos?: ProjectVideo[]
  /** How many images per row on desktop (defaults to 1 for a single image, otherwise 2). */
  columns?: 1 | 2 | 3
  /** true = center the images and their captions (a leftover image on the last row sits in the middle). */
  centered?: boolean
  /** Optional label next to the heading, e.g. 'In Progress'. */
  status?: string
  /** Optional smaller sub-headings shown inside this section, after its own text and images. */
  subsections?: ProjectSection[]
  /** Optional link to another project's page, shown at the end of the section, e.g. { label: 'Full brake pedal case study', projectId: 'longhorn-baja-racing' }. */
  link?: { label: string; projectId: string }
  /** Dossier layout: true gives this section its own large heading (like "Quantified Outcomes"), right after its phase. */
  ownPart?: boolean
  /** With layout 'sections': true shows this part first, above the Leadership / Role overview. */
  pinned?: boolean
  /** With layout 'sections': parts with the same group (e.g. '2025–2026 Season') sit under one large heading, in order. */
  group?: string
  /** Optional label above the group heading, e.g. 'Baja SAE Ohio 2026'. Set on the group's first part. */
  groupLabel?: string
  /** 'small' shows this section's pictures at a small size (e.g. reference diagrams). */
  imageSize?: 'small'
  /** Picture rows shown one after another, each with its own column count (use instead of `images`). */
  /** tall: true gives the row's picture boxes a tall, narrow shape, so portrait photos fill them and show larger. */
  imageRows?: { images: ProjectImage[]; columns?: 1 | 2 | 3; tall?: boolean }[]
  /** Show the subsections next to each other in columns (e.g. throttle on the left, brake on the right). */
  sideBySide?: boolean
  /**
   * Which part of the project dossier this section belongs to. Usually left out:
   * it's worked out from the title (e.g. "FEA" → analysis, "Results" → outcomes).
   */
  phase?: DossierPhase
}

/** The four parts of a project dossier page, in order. */
export type DossierPhase = 'objective' | 'design' | 'validation' | 'outcomes'

/** One hard number shown in a project's metrics strip, e.g. { label: 'Design load', value: '2000 N' }. */
/** A small web app shown inside the page, e.g. an interactive demo. */
export interface ProjectEmbed {
  /** Path inside public/ to the app's folder or page, e.g. "demo/supply-chain-tracker/". */
  src: string
  /** Screen-reader name for the embedded app. */
  title: string
  /** Optional short line under the embed. */
  note?: string
  /** Optional label for a link that opens the app on its own, full screen. */
  openLabel?: string
}

export interface ProjectMetric {
  label: string
  value: string
}

export interface ProjectLink {
  label: string
  url: string
}

export interface Project {
  /** Used in the URL: /projects/<id>. Lowercase letters, numbers, and dashes only. */
  id: string
  /**
   * Where this page lives. 'project' (the default if left out) goes under
   * Projects (/projects/<id>); 'industry' under Experience (/experience/<id>);
   * 'leadership' is a leadership role page (/leadership/<id>), featured in the
   * Leadership section and the Experience menu.
   */
  category?: 'project' | 'industry' | 'leadership'
  /**
   * 'dossier' (default) groups sections into the four fixed parts (Objective,
   * Design, Validation, Outcomes). 'sections' makes each top-level section its
   * own part, in the order written, with its subsections inside.
   */
  layout?: 'dossier' | 'sections'
  /** Organization or team, e.g. "Longhorn Baja Racing". */
  org: string
  /** Optional label on the project card and navbar dropdown, e.g. 'In Progress'. */
  status?: string
  title: string
  /** Optional short name for the Projects dropdown. Left out, the dropdown uses `title`. */
  navLabel?: string
  /** One or two sentences. Shown at the top of the project page. */
  summary: string
  /**
   * One short sentence for the home page card (keep it to about 15 words so the
   * picture above it stays large). Left out, the card uses the start of `summary`.
   */
  brief?: string
  role: string
  timeline: string
  /** Optional, e.g. "Suspension subteam, 8 members". */
  team?: string
  /** Short labels shown as chips on the card and project page. */
  tags: string[]
  /**
   * On the home page, stretch the picture to the full height of its row (trimming
   * edges to fill it). Left out, the picture keeps its own shape.
   */
  coverFill?: boolean
  /** Home page only: give the picture the wider column (like the coverFill row), keeping its own shape. */
  coverWide?: boolean
  /** Rename this page's part headings, e.g. { design: 'Concepts and CAD' }. Left out, the standard names are used. */
  partTitles?: Partial<Record<DossierPhase, string>>
  /**
   * Optional: clicking the large image at the top scrolls to the section with this
   * title (e.g. a live demo) instead of enlarging it, and `text` is shown under the image.
   */
  coverLink?: { section: string; text: string }
  /** Card thumbnail and the large image at the top of the project page. */
  cover?: ProjectImage
  /** Optional button text on the home page card instead of "See more", e.g. 'See demo'. */
  cardCta?: string
  /** Optional picture for the home page card instead of the cover (the cover still leads the project page). */
  cardImage?: ProjectImage
  /** Optional second picture that crossfades in when hovering the cover on the home page. Defaults to the first section image. */
  hoverImage?: ProjectImage
  /** Optional picture that sits dimmed behind the whole project page, staying in place while the page scrolls. */
  pageBackground?: ProjectImage
  /**
   * How the page background fills the screen. 'cover' (the default) fills it,
   * trimming whichever edges don't fit. 'height' always shows the picture's full
   * height, top to bottom, trimming only the sides.
   */
  pageBackgroundFit?: 'cover' | 'height'
  /** How much to blur the page background, in px (default 3; 0 for sharp). */
  pageBackgroundBlur?: number
  /** How far down the screen the page background's top fade reaches (default '30%'); shorter shows more of the picture's top. */
  pageBackgroundTopFade?: string
  /** Hide the Baja car and dirt track that drive along the bottom of the window on this page. */
  hideScrollCar?: boolean
  /** Optional "Key outcomes" callout shown above the sections. */
  highlights?: string[]
  /** Optional software/tools list shown in the project header. */
  tools?: string[]
  /** Optional 2–3 key numbers shown on the project card and at the top of the dossier. */
  metrics?: ProjectMetric[]
  /** Optional materials and manufacturing methods, shown in the dossier's spec sidebar. */
  materials?: string[]
  links?: ProjectLink[]
  sections: ProjectSection[]
}
