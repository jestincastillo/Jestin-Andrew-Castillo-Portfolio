import type { Project } from '../../types'

// ─────────────────────────────────────────────────────────────────────────────
// HOW TO EDIT A PROJECT
// • Text: change any string. Anything in [square brackets] is a placeholder.
// • Add a section: copy one { title: ..., ... } block in `sections` and paste it
//   where you want it. Remove a section: delete its whole { ... } block.
// • Add a picture: put the file in public/images/steering-wheel/ and add
//   { src: 'steering-wheel/your-file.jpg', caption: '...' } to a section's `images` list.
//   Remove a picture: delete its { src: ... } line.
// • Until a picture file exists, the site shows a placeholder box with the
//   exact path it's looking for, so you can add images whenever you're ready.
//
// Same layout as the brake pedal page (baja.ts), so the two read as a pair.
// ─────────────────────────────────────────────────────────────────────────────

const steeringWheel = {
  id: 'lbr-steering-wheel',
  org: 'Longhorn Baja Racing',
  title: 'Steering Wheel for a Baja SAE Off-Road Vehicle',
  navLabel: 'Baja SAE Steering Wheel',
  summary: '[One or two sentences: what the steering wheel is and the main goal of the design.]',
  brief: '[One sentence for the home page row: what it does, who it fits, and one key number.]',
  status: 'In Progress', // label on the project card and Projects dropdown; delete when the project is done
  role: 'Co-Founder | Ergonomics Lead Engineer',
  timeline: '[Month Year] – Present',
  team: 'Ergonomics',
  tags: ['Vehicle Design', 'CAD', 'FEA', 'Manufacturing'],
  tools: ['SolidWorks', 'SolidWorks Simulation', 'ANSYS'],
  // Key numbers for the card and dossier. Add them once you have real values, e.g.
  // { label: 'Design load', value: '[X] N' },
  metrics: [],
  materials: ['[Material / process]'],
  cover: { src: 'baja/2027-steering-wheel-cad.png', caption: 'Steering Wheel CAD' },
  hoverImage: { src: 'baja/2027-steering-wheel-von-mises-fea.png', caption: 'Steering Wheel Von Mises Stress FEA' },

  highlights: [],

  links: [],

  sections: [
    {
      title: 'Overview',
      paragraphs: [
        "Longhorn Baja Racing is UT Austin's Baja SAE team. Each year, we design, build, and race a single-seat off-road vehicle against other collegiate teams from around the world in the renowned 4-hour endurance race. Our vehicle is judged in static events (design, cost, and business presentations) and dynamic events (acceleration, hill climb, maneuverability, and suspension and traction). Every team runs the same engine, so the advantage is up to the team's design decisions: a lighter car, a stronger and more reliable chassis, a powerful drivetrain and suspension setup, and more.",
      ],
    },
    {
      title: 'Problem & Requirements',
      paragraphs: ['[What problem the steering wheel solves for the drivers, and what you set out to design.]'],
      bullets: [
        '[Requirement: e.g. load it must withstand]',
        '[Requirement: e.g. weight target]',
        '[Requirement: e.g. quick-release and egress under 5 seconds]',
        'Fit within the existing chassis and steering packaging and comply with the Baja SAE rulebook',
      ],
    },
    {
      title: 'Design Sketches',
      paragraphs: ['[How you started: research, other teams, hand calculations, first sketches.]'],
      images: [
        { src: 'steering-wheel/sketch-1.jpg', caption: '[Sketch caption]' },
        { src: 'steering-wheel/sketch-2.jpg', caption: '[Sketch caption]' },
      ],
      columns: 2,
      centered: true,
    },
    {
      title: 'CAD',
      paragraphs: ['[How you modeled it in SolidWorks, what you checked in the full vehicle model, and the final weight.]'],
      bullets: ['[Key design decision and why]', '[Key design decision and why]', '[Key design decision and why]'],
      images: [
        { src: 'steering-wheel/cad-iso.jpg', caption: '[Final CAD model, Isometric View]' },
        { src: 'steering-wheel/cad-assembly.jpg', caption: '[Steering wheel in full vehicle assembly]' },
      ],
      columns: 1,
      centered: true,
    },
    {
      title: 'FEA',
      paragraphs: ['[Analysis type, load cases, boundary conditions, and results.]'],
      images: [
        { src: 'baja/2027-steering-wheel-von-mises-fea.png', caption: 'Steering Wheel Von Mises Stress FEA' },
        { src: 'baja/2027-steering-wheel-fos-fea.png', caption: 'Steering Wheel Factor of Safety FEA' },
      ],
      columns: 2,
      centered: true,
    },
    {
      title: 'Results & Next Steps',
      bullets: ['[What happened on the car or at competition]', '[What you learned]', '[What you will change next]'],
    },
  ],
} satisfies Project

export default steeringWheel
