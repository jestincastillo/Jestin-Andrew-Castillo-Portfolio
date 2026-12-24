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
  title: 'Steering Wheel, Baja SAE Off-Road Racecar',
  navLabel: 'Baja SAE Steering Wheel',
  summary: 'I am designing a 3D-printed steering wheel for our 3 drivers to use in the Baja SAE 4-hour endurance race.',
  brief: "A 3D-printed, yoke-style steering wheel on a quick-release hub, shaped by all 3 of our drivers.",
  status: 'In Progress', // label on the project card and Projects dropdown; delete when the project is done
  role: 'Co-Founder\u00a0| Ex-Vice-Captain\u00a0| Ergonomics Lead Engineer',
  timeline: '2026 - Present',
  team: 'Ergonomics, 9 undergraduates',
  tags: ['Vehicle Design', 'CAD', 'FEA', 'Manufacturing'],
  tools: ['SolidWorks', 'SolidWorks Simulation'],
  // Same three labels as the brake pedal page.
  metrics: [
    { label: 'Design load', value: '500 N' },
    { label: 'Drivers fitted', value: '3' },
    { label: 'Minimum factor of safety', value: '> 15' }, // the FEA safety factor plot caps at 15
  ],
  materials: ['PA6-GF (glass-fiber-reinforced nylon), 3D printed', 'AISI 4130 steel insert'],
  cover: { src: 'baja/2027-steering-wheel-cad.png', caption: 'Steering Wheel CAD' },
  hoverImage: { src: 'baja/2027-steering-wheel-von-mises-fea.png', caption: 'Steering Wheel Von Mises Stress FEA' },
  // Dimmed behind the whole page: the wheel on Car 185 at Baja SAE Ohio 2026 (cropped from DSC05806).
  pageBackground: { src: 'steering-wheel/dsc05806-wheel.jpg', focus: '45% 40%' },
  // This page's design part covers the concept research as well as the CAD.
  partTitles: { design: 'Concepts and CAD' },

  highlights: [],

  links: [],

  sections: [
    {
      title: 'Problem & Requirements',
      paragraphs: [
        "In the 2025-2026 season we ran a solid-mounted wheel. For 2026-2027 we're using a quick-release hub, which makes manufacturing easier, allows for a wider wheel diameter, and makes passing the egress test easier.",
      ],
      bullets: [
        'Withstand a 500 N load on each side of the wheel at once: 500 N down on one side and 500 N up on the opposite side',
        'A wheel diameter of 9.5 in, larger than our 2025-2026 steering wheel',
        'Accommodate a quick-release hub',
        'Suit the steering setup our drivers chose: the wheel tilted 30° inward (the steering team added a U-joint to the column for it) and 120° of steering lock each way, 0.67 turns lock to lock',
        "Stay clear of every driver's knees at every steering angle",
        "Turn through its full travel comfortably for every driver, within the natural reach of their arms and elbows",
        'Fit within the existing chassis and steering packaging and comply with the Baja SAE rulebook',
        'Our 2 drivers from the 2025-2026 season liked the off-the-shelf wheel we ran at Ohio 2026 and wanted a similar design, which inspired my version of the steering wheel',
      ],
      images: [
        { src: 'steering-wheel/2026-off-the-shelf-steering-wheel.jpg', caption: 'The off-the-shelf steering wheel we used at the Baja SAE Ohio 2026 competition' },
      ],
      columns: 1,
      centered: true,
    },
    {
      title: 'Concept Research',
      paragraphs: [
        'I researched the steering wheel types used on Baja SAE cars, wheels and yokes. I showed both to our 3 drivers and asked which they preferred. 2 out of 3 of them preferred the yoke, leading to my initial CAD design of a yoke-style steering wheel.',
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
      title: 'CAD',
      paragraphs: [
        'I model each version in SolidWorks and 3D print a quick prototype of it, so every driver can give feedback that shapes the next version.',
      ],
      bullets: [
        'Compact enough that nothing in the cockpit can obstruct it',
        'A large enough diameter to reduce the force drivers need to apply to generate the torque for a turn',
        'No finger slots: a finger caught in one while turning is likely to break',
        'Houses the driver dashboard: a 2.8 in display, two thumb buttons, and status LEDs in the right-hand grip, linked wirelessly so no cables run through the steering column',
        'Grip shaped by 3D printing to fit each driver’s hands',
        'Final design agreed upon by all 3 drivers',
      ],
      // One box per design version; add or remove rows as the design changes.
      imageRows: [
        {
          images: [
            { src: 'steering-wheel/cad-v1.png', caption: 'Steering Wheel CAD, V1' },
            { src: 'baja/2027-steering-wheel-cad.png', caption: 'Steering Wheel CAD, V2' },
          ],
          columns: 1, // one per row, full width, so each version is large and clear
        },
      ],
      centered: true,
    },
    {
      title: 'FEA',
      paragraphs: [
        'The load case matches the design requirement: 500 N applied on both sides of the wheel at once, pushing down on one side and up on the opposite side, as a driver would with the front tires locked. The boundary conditions are fixed supports on the three cylindrical surfaces where the bolts for the quick-release hub go.',
      ],
      images: [
        { src: 'baja/2027-steering-wheel-von-mises-fea.png', caption: 'Steering Wheel Von Mises Stress FEA' },
        { src: 'baja/2027-steering-wheel-fos-fea.png', caption: 'Steering Wheel Factor of Safety FEA' },
      ],
      columns: 1, // one per row, full width
      centered: true,
    },
    {
      title: 'Manufacturing',
      phase: 'validation', // after the FEA, before Results
      paragraphs: [
        'As a team, we discussed the trade-offs between PA6-CF, PA6-GF, and PA12. At the Ohio 2026 competition, a proven team recommended 3D printing the wheel in nylon, since that was what they ran during that competition. We opted for PA6-GF: PA12 is too costly for our budget, and glass fiber is more impact resistant than the more brittle carbon fiber.',
        'Inside the wheel sits an AISI 4130 steel plate, which gives the three bolts to the quick-release hub behind the wheel a better bite and a firmer hold than the printed nylon alone.',
      ],
    },
    {
      title: 'Results',
      paragraphs: ['In progress.'],
    },
    {
      title: 'Next Steps',
      paragraphs: ['In progress.'],
    },
  ],
} satisfies Project

export default steeringWheel
