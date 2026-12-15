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
  summary:
    "I am designing an easily adjustable brake pedal assembly, capable of fitting all four of our drivers during the Baja SAE 4-hour endurance race.",
  status: 'In Progress', // label on the project card and Projects dropdown; delete when the project is done
  role: 'Vice-Captain | Co-Founder | Ergonomics Lead Engineer',
  timeline: 'March 2025 – Present',
  team: 'Ergonomics',
  tags: ['Vehicle Design', 'CAD', 'FEA', 'Manufacturing'],
  tools: ['SolidWorks', 'SolidWorks Simulation', 'ANSYS', 'Manual Milling'],
  // Key numbers for the card and dossier (all from the sections below).
  metrics: [
    { label: 'Design load', value: '2000 N' },
    { label: 'Assembly mass', value: '3.42 lb' },
    { label: 'Drivers fitted', value: '4' },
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
      title: 'Overview',
      paragraphs: [
        "Longhorn Baja Racing is UT Austin's Baja SAE team. Each year, we design, build, and race a single-seat off-road vehicle against other collegiate teams from around the world in the renowned 4-hour endurance race. Our vehicle is judged in static events (design, cost, and business presentations) and dynamic events (acceleration, hill climb, maneuverability, and suspension and traction). Every team runs the same engine, so the advantage is up to the team's design decisions: a lighter car, a stronger and more reliable chassis, a powerful drivetrain and suspension setup, and more.",
      ],
    },
    {
      title: 'Problem & Requirements',
      paragraphs: [
        'Ensuring each of our four drivers could reliably actuate the brake pedal would be difficult if our brake pedal was set to one determined angle and stiffness. I set out to design an adjustable brake pedal assembly that is easy to adjust under race pressure and gives each driver their own personalized setting for braking stiffness and angular range of motion.',
      ],
      bullets: [
        'Withstand 450 lbf / 2000 N loads from any given driver',
        'Weigh within 0.5 lbs of 3 lbs (most commercial racing brake pedal assemblies weigh 3 lbs)',
        'Be manufacturable in-house with manual/CNC mill and lathe',
        'Fit within the existing chassis, steering, suspension packaging and comply with the Baja SAE 2026 rulebook',
      ],
    },
    /* {
      title: 'Preliminary Design',
      paragraphs: [
        'I started by consulting other competing teams to gain advice for how they tackled the same issue before beginning initial skeches.',
        'Hand calculations for mechanical advantages and pedal ratios gave me initial dimensions to match during the initial CAD designs.',
      ],
      images: [
        { src: 'baja/preliminary-sketch.png', caption: "Initial Sketch based on Proven Teams' Expertise"},
        // { src: 'baja/hand-calcs.jpg', caption: 'First-pass hand calculations' },
      ],
    }, */
    {
      
      title: 'Design Sketches',
      paragraphs: [
        'I started by consulting other competing teams to gain advice for how they tackled the same issue before beginning initial sketches.',
        'Hand calculations for mechanical advantages and pedal ratios gave me initial dimensions to match during the initial CAD designs.'
      ],
      images: [
        { src: 'baja/sketch-1.jpg', caption: 'Side View, Adjustable Pin Setup for Different Settings' },
        { src: 'baja/sketch-2.jpg', caption: 'Front View, Depicts Width and Fitment Within Chassis' },
      ],
      columns: 2,
      centered: true
    },
    
    {
      title: 'CAD',
      // status: 'In Progress',
      paragraphs: [
        "I modeled the assembly in SolidWorks and iterated between FEA and CAD changes until I landed on a durable, rule-compliant, personalized design. The assembly was checked against the full vehicle model for clearance through the full range of motion, and weighed in at 3.42 lbs, fulfilling each of my goals.",
      ],
      bullets: [
        "The pedal arm and mounting bracket contain many pin holes for adjustability, allowing drivers to quickly select their preferred setting upon switching with the previous driver at a pit stop.",
        "The curved design of the arm allows for more efficient stress distribution, ensuring the arm is the least likely part to fail.",
        "I decided to use directly mounted brake fluid reservoirs for ease of manufacturability and to keep our drivers' legs or feet from getting caught when attempting to egress the vehicle.",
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
      // status: 'In Progress',
      paragraphs: [
        'I ran static structural analyses in ANSYS for driver-applied load cases. Boundary conditions modeled include pin support at the base of the arm and the force exerted by the master cylinders back onto the pedal arm.',
        // 'A mesh convergence study confirmed the results were stable to within [X]%. The final design has a minimum factor of safety of [X] in the worst-case load case, with peak stress concentrated at [location], which I addressed by [adding a fillet / changing wall thickness / adding a gusset].',
      ],
      images: [
        { src: 'baja/fea-von-mises.jpg', caption: 'Von Mises Stress, 2000 N Load Case, Applied Near The Top' },
        { src: 'baja/fea-total-deformation.jpg', caption: 'Total Deformation Simulation, 2000 N Load Case, Applied Near The Top' },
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
    {
      // Footage and photos from competition. Shown with the testing/validation part of the page.
      title: 'On Track at Baja SAE Ohio 2026',
      phase: 'validation',
      video: {
        src: 'videos/baja/ohio-endurance-40s.mp4',
        poster: 'baja/ohio-endurance-poster.jpg',
        caption: 'Endurance race, Baja SAE Ohio 2026: 40 seconds of driver POV footage (Video: @glawrence_photography)',
      },
      images: [{ src: 'baja/dsc05794.jpg', caption: 'Car 185 at Baja SAE Ohio 2026 (Photo: @glawrence_photography)' }],
      columns: 1,
      centered: true,
    },
    {
      title: 'Results & Next Steps',
      //status: 'In Progress',
      bullets: [
        'While my design was structurally sound, rule-compliant, and capable of passing the technical inspection, many experienced teams and machinists advised me and my team to purchase an off-the-shelf brake pedal for our first competition instead.',
        'It is difficult for a first-year team to understand all of the impacts placed onto the brake pedal by both the driver and the vehicle due to the rugged terrain. Thus, more experienced teams suggested we analyze the effects of the 4-hour endurance race on a proven assembly before we use my designs.',
        'At the Ohio 2026 competition, I noticed that the vehicle experienced more side-to-side impacts than I expected, and I aim to solve this issue by increasing the thickness of the pedal and height of the mounting bracket.',
        'After conducting more testing and analyses with our off-the-shelf brake pedal assembly, I aim to use this knowledge to improve upon my designs so we can bring them to the next competition.',
      ],
    },
  ],
} satisfies Project

export default baja
