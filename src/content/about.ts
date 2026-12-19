// ─────────────────────────────────────────────────────────────────────────────
// ABOUT ME PAGE: edit this file to change the About Me page.
// Your bio and skills come from profile.ts (the same ones shown on the home page).
//
// LEADERSHIP: one entry per team you've led. `projectId` links it to a project
// file, so the organization, role, and dates come from that project (edit them
// there). Each string in `points` is one bullet. Add or remove bullets freely.
// These bullets were written from what you described on each project page.
// ─────────────────────────────────────────────────────────────────────────────

import type { ProjectImage } from '../types'
import { getProject } from './projects'

export interface LeadershipEntry {
  /** The `id` of a project in src/content/projects/ (e.g. 'longhorn-baja-racing'). */
  projectId: string
  points: string[]
  /** One short line for the home page card. Left out, the card uses the first bullet. */
  cardSummary?: string
  /** Pictures for the home page card. Left out, it uses the project's own pictures. */
  cardImage?: ProjectImage
  cardHoverImage?: ProjectImage
}

/**
 * Leadership entries joined with their project (for organization, role, dates, and link).
 * Used by the About Me page and the leadership bullets at the top of the home page.
 */
export function getLeadership() {
  return about.leadership.flatMap((entry) => {
    const project = getProject(entry.projectId)
    return project ? [{ ...entry, project }] : []
  })
}

export const about = {
  /** Full-width picture behind the Industry Experience section of the home page (no caption, so no credit line). */
  experienceBackground: {
    src: 'agentic/cover.jpg',
    focus: '50% 30%',
  } satisfies ProjectImage as ProjectImage,

  /** Full-width picture behind the Projects section of the home page. */
  projectsBackground: {
    src: 'baja/cad-assembly2.jpg',
    focus: '50% 50%',
  } satisfies ProjectImage as ProjectImage,

  /** Full-width picture behind the Skills section of the home page. */
  skillsBackground: {
    src: 'neurotech/cad-hand-open-page.png', // same as the Neurotech page background
    focus: '50% 15%', // keeps the fingertips in view
  } satisfies ProjectImage as ProjectImage,

  /** Full-width photo behind the Leadership section of the home page. */
  leadershipBackground: {
    src: 'baja/dsc05781.jpg',
    caption: 'Car 185 (Photo: @glawrence_photography)',
    focus: '50% 40%',
  } satisfies ProjectImage,

  /** Full-width photo behind the Contact section of the home page. */
  contactBackground: {
    src: 'baja/dsc05988.jpg',
    caption: 'Longhorn Baja Racing at Baja SAE Ohio 2026 (Photo: @glawrence_photography)',
    focus: '50% 45%',
  } satisfies ProjectImage as ProjectImage,

  leadership: [
    {
      // Links to the dedicated Baja leadership page (baja-leadership.ts), where these bullets appear as the Leadership Overview.
      projectId: 'baja-leadership',
      points: [
        'Finished the 4-hour endurance race without major component failure and moved up to 67th place from 69th out of 100+ universities as a first-year team',
        'Directed administrative operations for a 130+ member engineering organization across 3 main teams',
        'Collaborating with each subteam to ensure proper driver packaging and control system integration (brakes and steering wheel)',
        "Owning the car's ergonomics: driver comfort, safety, and control systems for a 4-hour endurance race on rugged terrain",
        'Leading the design of the custom seat, steering wheel, body panels, and brake and throttle pedals',
        'Fitting every driver so each can reach full pedal travel and full steering lock without touching the roll cage',
        'Designed an adjustable brake pedal that gives each of our two 2025-2026 drivers their own braking stiffness and pedal travel',
        "Turned the team's struggle to track its bills of materials into the supply chain tracker I built at Agentic Innovations",
        'Coordinated 7 interdisciplinary sub-teams and grew membership 106% in just 2 weeks',
      ],
    },
    {
      // Opens the prosthetic arm project page (neurotech.ts), where these bullets appear as Role & Responsibilities.
      projectId: 'longhorn-neurotech',
      cardSummary: "I lead the mechanical subteam and integrate every member's parts into one working arm.",
      cardImage: { src: 'neurotech/prototype-hand-fingers.jpg', caption: 'Four Printed Fingers Mounted to the Palm' },
      // Hover picture: the same CAD hand used behind the home page Skills section.
      cardHoverImage: { src: 'neurotech/cad-hand-open-page.png', caption: 'Open Hand CAD Model', focus: '50% 15%' },
      points: [
        'Leading the mechanical subteam designing a 3D-printable robotic prosthetic arm, with the goal of 6 axes of motion',
        "Focusing the team's work on mechanical design, failure modes and effects analysis (FMEA), and heat transfer systems",
        'Designing a humanoid, 3D-printable robotic arm that can carry objects up to 5 lbs, support multiple grip styles, and actuate individual fingers to replicate hand gestures',
      ],
    },
    {
      projectId: 'enable-ut-austin',
      cardSummary: 'Led the 15-member Test Hands team in 3D printing 15 custom-fit prosthetics.',
      points: [
        'Led the 15-member Test Hands team in designing and 3D printing 15 custom-fit prosthetics for clients across the world',
        "Collaborated with 6 colleagues to design and fabricate a prosthetic for a young client across the globe with a below-the-elbow amputation",
        "Communicated with the National e-NABLE chapter to speak with our recipient and their family to set design criteria, from gripping everyday objects to comfortable all-day wear",
        'Chose the Kwawu arm design and scaled the adult model down by 10% so the client could grow into it',
        'Tuned rubber band stiffness and strap tightness until the hand could consistently support objects up to 5 lbs, closed reliably, and felt comfortable',
      ],
    },
  ] satisfies LeadershipEntry[],
}
