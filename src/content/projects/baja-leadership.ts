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
    // Shown first (pinned), above the Leadership Overview: the finished car in action.
    {
      title: 'On Track: Baja SAE Ohio 2026',
      pinned: true,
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

    // A short overview; the full write-up is the brake pedal project page (baja.ts).
    {
      title: 'Pedal Box Assembly (Brake & Throttle)',
      paragraphs: [
        'I lead the full pedal box: the brake and throttle pedals, their mounting, and how they package in the front of the chassis alongside the steering and suspension. One fixed pedal could not serve all four drivers, so I designed an adjustable brake pedal each driver can set to their own feel.',
      ],
      bullets: [
        'Pin holes in the pedal arm and bracket set each driver’s braking stiffness and range of motion quickly during a pit-stop driver change',
        'Validated in ANSYS for 450 lbf / 2000 N driver loads, iterating between FEA and CAD',
        '3.42 lbs, within the 3 ± 0.5 lb target set by commercial racing assemblies, and machinable in-house',
      ],
      images: [{ src: 'baja/cad-assembly2.jpg', caption: 'Brake Pedal in Full Vehicle Assembly' }],
      columns: 1,
      centered: true,
      link: { label: 'Full brake pedal case study', projectId: 'longhorn-baja-racing' },
    },

    {
      title: 'Steering Wheel & Steering Ergonomics',
      paragraphs: [
        'I lead the design and fabrication of our custom steering wheel. The goal: every driver can turn to full steering lock without the wheel, their hands, or their arms hitting the roll cage, and stays comfortable and in control over 4 hours of rugged off-road terrain.',
      ],
      // Drop steering wheel photos/renders into public/images/baja/ with these names
      // (or change the names here). Until then, a placeholder frame shows.
      images: [
        { src: 'baja/steering-wheel-cad.jpg', caption: 'Steering Wheel CAD' },
        { src: 'baja/steering-wheel-installed.jpg', caption: 'Steering Wheel Installed in the Cockpit' },
      ],
      columns: 2,
      centered: true,
      subsections: [
        {
          title: 'Grip Ergonomics & Geometry',
          paragraphs: [
            '[Wheel diameter, grip shape and thickness, and why you chose them: how the geometry balances steering effort against how far drivers have to move their hands.]',
          ],
        },
        {
          title: 'Fatigue Over a 4-Hour Endurance Race',
          paragraphs: [
            '[How the grip, hand position, and wheel angle reduce hand and wrist fatigue across a long, rough race, and any driver feedback you collected.]',
          ],
        },
        {
          title: 'Sightlines & Roll Cage Clearance',
          bullets: [
            'Clearance: [how you checked the wheel, hands, and arms clear the roll cage at full steering lock]',
            'Sightlines: [how the wheel height keeps the driver’s view of the course clear]',
            'Reach: [steering wheel height and distance from the seat, and how it fits each driver]',
          ],
        },
        {
          title: 'Quick Release & Integration',
          paragraphs: [
            '[Quick-release hub or mounting, how drivers remove it for egress, and how it connects to the steering column.]',
          ],
        },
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
  ],
} satisfies Project

export default bajaLeadership
