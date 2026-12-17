import type { Project } from '../../types'

// ─────────────────────────────────────────────────────────────────────────────
// HOW TO EDIT A PROJECT
// • Text: change any string. Anything in [square brackets] is a placeholder.
// • Add a section: copy one { title: ..., ... } block in `sections` and paste it
//   where you want it. Remove a section: delete its whole { ... } block.
// • Add a picture: put the file in public/images/baja/ and add
//   { src: 'baja/your-file.jpg', caption: '...' } to a section's `images` list.
//   Remove a picture: delete its { src: ... } line.
// • Until a picture file exists, the site shows a placeholder box with the
//   exact path it's looking for, so you can add images whenever you're ready.
// ─────────────────────────────────────────────────────────────────────────────

const baja = {
  id: 'longhorn-baja-racing',
  org: 'Longhorn Baja Racing',
  title: 'Ergonomic Brake Pedal Assembly for a Baja SAE Off-Road Vehicle',
  navLabel: 'Baja SAE Brake Pedal Assembly',
  summary:
    "I designed an easily adjustable brake pedal assembly, capable of fitting both of our drivers during the Baja SAE 4-hour endurance race.",
  brief:
    'An adjustable brake pedal that gives each of our two drivers their own braking stiffness and pedal travel, designed for 2000 N driver loads.',
  role: 'Co-Founder | Ergonomics Lead Engineer',
  timeline: '2025 – 2026',
  team: 'Ergonomics',
  tags: ['Vehicle Design', 'CAD', 'FEA', 'Manufacturing'],
  tools: ['SolidWorks', 'SolidWorks Simulation', 'ANSYS', 'Manual Milling'],
  // Key numbers for the card and dossier (all from the sections below).
  metrics: [
    { label: 'Design load', value: '2000 N' },
    { label: 'Drivers fitted', value: '2' },
    { label: 'Minimum factor of safety', value: '0.79' },
  ],
  materials: ['Manual / CNC mill and lathe (in-house)'],
  cover: { src: 'baja/cover.jpg', caption: 'The Longhorn Baja Racing car' },
  hoverImage: { src: 'baja/cad-assembly2.jpg', caption: 'Brake Pedal in Full Vehicle Assembly' },

  highlights: [
    // 'Reduced [component] mass by [X]% while keeping a minimum factor of safety of [X]',
    // 'Validated the design with FEA across [N] load cases (impact, braking, cornering)',
    // 'Took the part from first sketch to a [machined / welded / printed] part on the car',
  ],

  links: [
    // { label: 'Team website', url: 'https://...' },
  ],

  sections: [
    {
      title: 'Problem & Requirements',
      bullets: [
        'Withstand 450 lbf / 2000 N loads from any given driver',
        'Be manufacturable in-house with manual/CNC mill and lathe',
        'Fit within the existing chassis, steering, suspension packaging and comply with the Baja SAE 2026 rulebook',
      ],
    },
    {
      title: 'Design Sketches',
      images: [
        { src: 'baja/sketch-1.jpg', caption: 'Side View, Adjustable Pin Setup for Different Settings' },
        { src: 'baja/sketch-2.jpg', caption: 'Front View, Depicts Width and Fitment Within Chassis' },
      ],
      columns: 2,
      centered: true
    },
    
    {
      title: 'CAD',
      paragraphs: [
        'Using SolidWorks, I iterated my design with FEA changes until I had a rule-compliant, durable, adjustable design. I checked the assembly against the full vehicle and driver models for clearance through the full range of motion.',
      ],
      bullets: [
        'The pedal arm and mounting brackets contain pin holes for adjustability during driver switches at a pit stop.',
        'The curved pedal arm distributes stress more efficiently than a straight arm.',
        'Uses directly mounted brake fluid reservoirs for ease of manufacturability and serviceability.',
      ],
      images: [
        { src: 'baja/cad-iso.jpg', caption: 'Final CAD model, Isometric View' },
        { src: 'baja/cad-assembly1.jpg', caption: 'Brake Pedal Side View in Chassis' },
        { src: 'baja/cad-assembly2.jpg', caption: 'Brake Pedal in Full Vehicle Assembly' },
      ],
      columns: 1,
      centered: true
    },
    {
      title: 'FEA',
      paragraphs: [
        'I ran static structural analyses in ANSYS for driver-applied load cases. Boundary conditions modeled include pin support at the base of the arm and the force exerted by the master cylinders back onto the pedal arm.',
        // 'A mesh convergence study confirmed the results were stable to within [X]%. The final design has a minimum factor of safety of [X] in the worst-case load case, with peak stress concentrated at [location], which I addressed by [adding a fillet / changing wall thickness / adding a gusset].',
      ],
      images: [
        { src: 'baja/fea-von-mises.jpg', caption: 'Von Mises Stress, 2000 N Load Case, Applied Near The Top' },
        { src: 'baja/fea-total-deformation.jpg', caption: 'Total Deformation Simulation, 2000 N Load Case, Applied Near The Top' },
        { src: 'baja/2026-brake-pedal-arm-fos-fea.png', caption: 'Brake Pedal Arm Factor of Safety, 2000 N Load Case (Minimum 0.79)' },
      ],
      columns: 1,
      centered: true
    },
    /* {
      title: 'Manufacturing & Testing',
      paragraphs: [
        'The part was [machined / welded / waterjet-cut / printed] [in-house / with a sponsor]. [Describe any testing: fit checks on the car, physical load testing, or how it held up during practice runs and competition.]',
      ],
      images: [{ src: 'baja/manufactured.jpg', caption: 'Finished part installed on the car' }],
    }, */
    // The Ohio 2026 race video and Car 185 photo live on the leadership page (baja-leadership.ts).
    {
      title: 'Results',
      bullets: [
        'My design was structurally sound and capable of passing the technical inspection, but is not manufacturable with our limited toolset and machinery.',
        'At the Ohio 2026 competition, I noticed that the vehicle experienced more side-to-side impacts than I expected, and I aim to solve this issue by increasing the thickness of the pedal and height of the mounting bracket.',
      ],
    },
    {
      title: 'Next Steps',
      bullets: [
        'The pedal arm was the weakest link, and needs a major redesign to achieve a factor of safety of at least 1.5 (team standard) and become more manufacturable.',
        'Many experienced teams and machinists advised me to purchase an off-the-shelf brake pedal for our first competition instead, as it was our first competition.',
        'It is difficult for a first-year team to understand all of the impacts placed onto the brake pedal by both the driver and the vehicle due to the rugged terrain. Thus, more experienced teams suggested we analyze the effects of the 4-hour endurance race on a proven assembly before we use my designs.',
        'After conducting more testing and analyses with our off-the-shelf brake pedal assembly, I aim to transfer this knowledge to the next brake pedal designer to improve upon my designs',
      ],
      images: [
        { src: 'baja/2026-off-the-shelf-brake-pedal.jpg', caption: 'The off-the-shelf brake pedal we used at the Baja SAE Ohio 2026 competition' },
      ],
      columns: 1,
      centered: true,
    },
  ],
} satisfies Project

export default baja
