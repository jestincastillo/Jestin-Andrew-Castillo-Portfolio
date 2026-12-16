import type { Project } from '../../types'

// ─────────────────────────────────────────────────────────────────────────────
// LONGHORN BAJA RACING: LEADERSHIP & ERGONOMICS PAGE  (/leadership/baja-leadership)
//
// Featured first in the home page's Leadership section and in the Experience
// menu. Each top-level section below is one part of the page, in this order
// (layout: 'sections'); `subsections` are the blocks inside it.
//
// The "Leadership Overview" part at the top comes from the Baja entry in
// src/content/about.ts (edit those bullets there).
//
// Anything in [square brackets] is a placeholder for details only you know.
// Replace it with the real information, or delete the line if it doesn't apply.
// The full brake pedal write-up stays in baja.ts (the Projects page).
// ─────────────────────────────────────────────────────────────────────────────

const bajaLeadership = {
  id: 'baja-leadership',
  category: 'leadership',
  layout: 'sections',
  org: 'Longhorn Baja Racing',
  title: 'Leading Ergonomics at Longhorn Baja Racing',
  role: 'Ergonomics Lead | Vice-Captain | Co-Founder',
  summary:
    "As Ergonomics Lead, Vice-Captain, and Co-Founder of UT Austin's Baja SAE team, I own the human side of our off-road race car: packaging the cockpit so every one of our four drivers can reach full pedal travel and full steering lock, leading the design and fabrication of the custom seat, steering wheel, body panels, and brake and throttle pedals, and driving integration across 7 interdisciplinary subteams ahead of the 4-hour endurance race.",
  brief:
    'Ergonomics Lead, Vice-Captain, and Co-Founder: I package the cockpit for four drivers, lead the seat, steering wheel, and pedal box designs, and keep open communication with every driver so each one is confident in their control systems and driver equipment before they take the wheel.',
  timeline: 'March 2025 – Present',
  team: 'Ergonomics',
  tags: ['Vehicle Ergonomics', 'Leadership', 'CAD', 'FEA'],
  tools: ['SolidWorks', 'SolidWorks Simulation', 'ANSYS', 'Manual Milling'],
  metrics: [
    { label: 'Drivers fitted', value: '4' },
    { label: 'Subteams integrated', value: '7' },
    { label: 'Endurance race', value: '4 hr' },
    { label: 'Brake pedal design load', value: '2000 N' },
  ],
  cover: { src: 'baja/cover.jpg', caption: 'The Longhorn Baja Racing car' },
  hoverImage: { src: 'baja/ohio-endurance-poster.jpg', caption: 'Driver POV, endurance race, Baja SAE Ohio 2026' },

  sections: [
    {
      title: 'Pedal Box Assembly (Brake & Throttle)',
      paragraphs: [
        'I lead the design and fabrication of the full pedal box: the brake and throttle pedals, their mounting, and how they package inside the front of the chassis alongside the steering and suspension.',
      ],
      subsections: [
        {
          title: 'Adjustable Brake Pedal',
          paragraphs: [
            'A brake pedal fixed at one angle and stiffness could not serve all four of our drivers. I designed an adjustable assembly that is easy to change under race pressure and gives each driver their own setting for braking stiffness and pedal range of motion.',
          ],
          bullets: [
            'Pin holes in the pedal arm and mounting bracket let each driver quickly select their setting during a pit-stop driver change',
            'Designed for 450 lbf / 2000 N driver loads, and weighs 3.42 lbs against a target of 3 ± 0.5 lbs (most commercial racing assemblies weigh about 3 lbs)',
            'Manufacturable in-house on a manual/CNC mill and lathe, and fits the existing chassis, steering, and suspension packaging under the Baja SAE 2026 rulebook',
            'A curved arm spreads stress more evenly, so the arm is the least likely part to fail',
          ],
          images: [
            { src: 'baja/sketch-1.jpg', caption: 'Side View Sketch, Adjustable Pin Setup for Different Settings' },
            { src: 'baja/cad-assembly2.jpg', caption: 'Brake Pedal in Full Vehicle Assembly' },
          ],
          columns: 1,
          centered: true,
        },
        {
          title: 'Structural Validation',
          paragraphs: [
            'I ran static structural analyses in ANSYS for driver-applied load cases, with a pin support at the base of the arm and the master cylinder force acting back on the pedal, and iterated between FEA and CAD until the design met every requirement.',
          ],
          images: [{ src: 'baja/fea-von-mises.jpg', caption: 'Von Mises Stress, 2000 N Load Case, Applied Near The Top' }],
          columns: 1,
          centered: true,
        },
        {
          title: 'Throttle Pedal',
          paragraphs: [
            '[Describe the throttle pedal: travel and return spring, how it sits next to the brake for heel-toe or left-foot braking, any stops, and how it adjusts or fits each driver.]',
          ],
        },
        {
          title: 'Competition Status & Next Steps',
          bullets: [
            'The design was structurally sound, rule-compliant, and ready for technical inspection, but experienced teams and machinists advised us to run an off-the-shelf brake pedal at our first competition and study endurance-race loads on a proven assembly first',
            'I am using that testing to improve my design for the next competition; the full write-up is on the Ergonomic Brake Pedal Assembly project page',
          ],
        },
      ],
    },
    {
      title: 'Steering Wheel & Steering Ergonomics',
      paragraphs: [
        'I lead the design and fabrication of our custom steering wheel, with the goal that every driver can turn to full steering lock without the wheel, their hands, or their arms hitting the roll cage, and stay comfortable over 4 hours of rugged off-road terrain.',
      ],
      bullets: [
        'Grip geometry and diameter: [wheel diameter, grip shape and thickness, and why]',
        'Reach and placement: [steering wheel height and distance from the seat, and how it accommodates each driver]',
        'Sightlines and clearance: [how you kept the driver’s view clear and the wheel clear of the roll cage and chassis]',
        'Quick release and controls: [quick-release hub or mounting, and any controls on the wheel]',
      ],
    },
    {
      title: 'Seat Design, Fitment & Cockpit Packaging',
      paragraphs: [
        'I lead the design and fabrication of our custom seat and the fitment of every driver in the cockpit, making sure each of our four drivers can reach full pedal travel and full steering lock without any obstruction from inside the roll cage.',
      ],
      bullets: [
        'Seat geometry: [seat-back angle, mounting points, and lumbar or lateral support]',
        'Driver range: [the range of driver heights accommodated and how you measured or tested fit]',
        'Cockpit packaging: [how the seat, pedal box, and steering wheel positions were set together]',
      ],
    },
    {
      title: 'Driver Equipment & Safety Systems',
      paragraphs: [
        'Ergonomics on our team covers driver comfort and safety as well as the vehicle’s controls. Safety drove packaging decisions: for example, I mounted the brake fluid reservoirs directly on the pedal assembly so drivers’ legs and feet cannot catch on them during egress.',
      ],
      bullets: [
        'Harness: [harness mounting points and angles]',
        'Helmet and head clearance: [helmet and head-and-neck restraint clearances to the roll cage]',
        'Egress: [egress time requirement and how drivers performed]',
        'Technical inspection: [how the cockpit and driver equipment passed Baja SAE tech inspection]',
      ],
    },
    {
      title: 'Competition Validation: Baja SAE Ohio 2026',
      paragraphs: [
        'Our car raced the 4-hour endurance event at Baja SAE Ohio 2026. On track, the vehicle took more side-to-side impacts than I expected, which is why my next brake pedal revision increases the pedal thickness and the height of the mounting bracket.',
      ],
      video: {
        src: 'videos/baja/ohio-endurance-40s.mp4',
        poster: 'baja/ohio-endurance-poster.jpg',
        caption: 'Endurance race, Baja SAE Ohio 2026: 40 seconds of driver POV footage (Video: @glawrence_photography)',
      },
      images: [{ src: 'baja/dsc05794.jpg', caption: 'Car 185 at Baja SAE Ohio 2026 (Photo: @glawrence_photography)' }],
      columns: 1,
      centered: true,
    },
  ],
} satisfies Project

export default bajaLeadership
