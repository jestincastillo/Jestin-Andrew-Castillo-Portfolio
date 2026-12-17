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
  summary: 'I designed a 3D-printed steering wheel for our 3 drivers for the Baja SAE 4-hour endurance race.',
  brief: 'I designed a 3D-printed steering wheel for our 3 drivers for the Baja SAE 4-hour endurance race.',
  status: 'In Progress', // label on the project card and Projects dropdown; delete when the project is done
  role: 'Co-Founder | Ergonomics Lead Engineer',
  timeline: '2026 – Present',
  team: 'Ergonomics',
  tags: ['Vehicle Design', 'CAD', 'FEA', 'Manufacturing'],
  tools: ['SolidWorks', 'SolidWorks Simulation', 'ANSYS'],
  // Key numbers for the card and dossier. Add them once you have real values, e.g.
  // { label: 'Design load', value: '[X] N' },
  metrics: [],
  materials: ['PA6-GF (glass-fiber-reinforced nylon), 3D printed'],
  cover: { src: 'baja/2027-steering-wheel-cad.png', caption: 'Steering Wheel CAD' },
  hoverImage: { src: 'baja/2027-steering-wheel-von-mises-fea.png', caption: 'Steering Wheel Von Mises Stress FEA' },
  // This page's design part covers the concept research as well as the CAD.
  partTitles: { design: 'Concepts and CAD' },

  highlights: [],

  links: [],

  sections: [
    {
      title: 'Problem & Requirements',
      paragraphs: [
        "Last year we ran a solid-mounted wheel. This year we're using a quick-release hub, which makes manufacturing easier, allows for a wider wheel diameter, and makes passing the egress test easier, so this wheel is larger than last year's.",
      ],
      bullets: [
        'Withstand a 500 N load on each side of the wheel at once: 500 N down on one side and 500 N up on the opposite side',
        "A wheel diameter of 9.5 in, larger than our previous year's steering wheel",
        'Mount on a quick-release hub',
        '[Requirement: e.g. weight target]',
        'Fit within the existing chassis and steering packaging and comply with the Baja SAE rulebook',
      ],
    },
    {
      title: 'Concept Research',
      paragraphs: [
        'I researched the steering wheel types used on Baja SAE cars. The two most common were a round wheel and a yoke (like those used in Formula SAE). I showed both to our 3 drivers and asked which they preferred. 2 out of 3 preferred the yoke, which led to my initial sketch of a yoke-style steering wheel.',
      ],
      images: [
        // Both photos are from Wikimedia Commons under CC BY 2.0, which requires the credit in the caption.
        { src: 'steering-wheel/research-round-wheel.jpg', caption: 'Round Steering Wheel (Photo: Owen, CC BY 2.0)' },
        { src: 'steering-wheel/research-yoke.jpg', caption: 'Yoke-Style Steering Wheel (Photo: Paul Lamplough, CC BY 2.0)' },
      ],
      columns: 2,
      centered: true,
    },
    {
      title: 'Design Sketches',
      images: [{ src: 'steering-wheel/sketch-1.jpg', caption: 'Initial Sketch, Yoke-Style Steering Wheel' }],
      columns: 1,
      centered: true,
    },
    {
      title: 'CAD',
      paragraphs: ['[How you modeled it in SolidWorks, what you checked in the full vehicle model, and the final weight.]'],
      bullets: ['[Key design decision and why]', '[Key design decision and why]', '[Key design decision and why]'],
      // One box per design version; add or remove rows as the design changes.
      imageRows: [
        {
          images: [
            { src: 'steering-wheel/cad-v1.png', caption: 'Steering Wheel CAD, V1' },
            { src: 'steering-wheel/cad-v2.png', caption: 'Steering Wheel CAD, V2' },
          ],
          columns: 2,
        },
        {
          images: [
            { src: 'baja/2027-steering-wheel-cad.png', caption: 'Steering Wheel CAD, Latest Version' },
            { src: 'steering-wheel/cad-assembly.jpg', caption: '[Steering wheel in full vehicle assembly]' },
          ],
          columns: 1,
        },
      ],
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
      title: 'Manufacturing',
      phase: 'validation', // after the FEA, before Results
      paragraphs: [
        'As a team, we discussed the trade-offs between PA6-CF, PA6-GF, and PA12. At the Ohio 2026 competition, a proven team recommended PA, since that was what they ran during that competition. We opted for PA6-GF: PA12 is too costly for our budget, and glass fiber is more impact resistant than the more brittle carbon fiber.',
      ],
    },
    {
      title: 'Results',
      bullets: ['[What happened on the car or at competition]'],
    },
    {
      title: 'Next Steps',
      bullets: ['[What you learned]', '[What you will change next]'],
    },
  ],
} satisfies Project

export default steeringWheel
