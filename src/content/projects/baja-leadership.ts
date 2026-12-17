import type { Project } from '../../types'

// ─────────────────────────────────────────────────────────────────────────────
// LONGHORN BAJA RACING: LEADERSHIP & ERGONOMICS PAGE  (/leadership/baja-leadership)
//
// Featured first in the home page's Leadership section and in the Experience
// menu. Each top-level section below is one part of the page, in this order
// (layout: 'sections'); `subsections` are the blocks inside it. Parts with the
// same `group` sit under one large heading (one per race season).
//
// The "Leadership Overview" part at the top comes from the Baja entry in
// src/content/about.ts (edit those bullets there).
//
// Anything in [square brackets] is a placeholder for details only you know.
// Replace it with the real information, or delete the line if it doesn't apply.
// Pictures that don't exist yet show an empty frame with the expected file path.
// The full brake pedal write-up stays in baja.ts (the Projects page).
// ─────────────────────────────────────────────────────────────────────────────

const SEASON_2026 = '2025-2026 Season'
const SEASON_2027 = '2026-2027 Season'

const bajaLeadership = {
  id: 'baja-leadership',
  category: 'leadership',
  layout: 'sections',
  org: 'Longhorn Baja Racing',
  title: 'Co-Founder | Ergonomics Lead Engineer',
  role: 'Co-Founder | Ergonomics Lead Engineer',
  summary:
    "As Co-Founder and Ergonomics Lead Engineer of UT Austin's Baja SAE team, I own the human side of our off-road race car: fitting every driver into one cockpit, leading the seat, steering wheel, body panel, and pedal designs, and collaborating with each subteam on driver packaging and control system integration ahead of the 4-hour endurance race.",
  brief: "I fit all 3 of our drivers into one cockpit and lead the seat, steering wheel, and pedal designs.",
  timeline: 'March 2025 - Present',
  team: 'Ergonomics',
  tags: ['Vehicle Ergonomics', 'Leadership', 'CAD', 'FEA'],
  tools: ['SolidWorks', 'SolidWorks Simulation', 'ANSYS', 'Manual Milling'],
  metrics: [
    { label: 'Drivers fitted', value: '3' },
    { label: 'Endurance race', value: '4 hr' },
    { label: 'Brake pedal design load', value: '2000 N' },
  ],
  coverFill: true, // home page picture runs the full height of the row
  cover: { src: 'baja/lbr-checkered-flag.jpg', caption: 'Car 185 under the checkered flag', focus: '60% 50%' },
  hoverImage: { src: 'baja/lbr-american-flag.jpg', caption: 'Car 185 in front of the American flag' },
  // Dimmed behind the whole page: the team with Car 185 at Baja SAE Ohio 2026.
  pageBackground: { src: 'baja/dsc05976.jpg', focus: '50% 45%' },

  sections: [
    // Team introduction, ahead of the seasons (moved here from the brake pedal page).
    // pinned: shown above the Leadership Overview.
    {
      title: 'About Longhorn Baja Racing',
      pinned: true,
      paragraphs: [
        "Longhorn Baja Racing is UT Austin's Baja SAE team. Each year, we design, build, and race a single-seat off-road vehicle against other collegiate teams from around the world in the renowned 4-hour endurance race. Our vehicle is judged in static events (design, cost, and business presentations) and dynamic events (acceleration, hill climb, maneuverability, and suspension and traction). Every team runs the same engine, so the advantage is up to the team's design decisions: a lighter car, a stronger and more reliable chassis, a powerful drivetrain and suspension setup, and more.",
      ],
    },

    // ── 2025–2026 SEASON: Car 185, raced at Baja SAE Ohio 2026 ──────────────
    {
      group: SEASON_2026,
      groupLabel: 'Car 185 · Baja SAE Ohio 2026',
      title: 'On Track at Ohio 2026',
      paragraphs: [
        'Our car raced the 4-hour endurance event at Baja SAE Ohio 2026 with our 2 drivers, running an off-the-shelf brake pedal assembly and steering wheel. On track, the off-the-shelf brake pedal took more side-to-side impacts than I expected, which is why my next brake pedal revision increases the pedal thickness and the height of the mounting bracket.',
      ],
      video: {
        src: 'videos/baja/ohio-endurance-40s.mp4',
        poster: 'baja/ohio-endurance-poster.jpg',
        caption: 'Baja SAE, Ohio 2026, Completion of 4-Hour Endurance Race: Driver POV, (Video: @glawrence_photography)',
      },
      // Two-column row under the race video. Save the brake test clip as
      // public/videos/baja/brake-test-pass.mp4 and it appears automatically.
      videos: [
        {
          src: 'videos/baja/egress-test-pass.mp4',
          poster: 'baja/egress-test-poster.jpg',
          caption: 'Peter Egress Test Pass: out in 3.56 seconds, under the 5-second egress requirement',
        },
        {
          src: 'videos/baja/brake-test-pass.mp4',
          caption:
            'Brake Test Pass, Technical Inspection: the car must reach max speed, begin braking when the front tires line up with the first two cones, and come to a full stop between the four cones',
        },
      ],
      images: [{ src: 'baja/dsc05794.jpg', caption: 'Car 185 at Baja SAE Ohio 2026 (Photo: @glawrence_photography)' }],
      columns: 1,
      centered: true,
    },

    // A short overview; the full write-up is the brake pedal project page (baja.ts).
    {
      group: SEASON_2026,
      title: 'Pedal Box Assembly (Brake & Throttle)',
      paragraphs: [
        'I designed the full pedal box: the brake and throttle pedals, their mounting, and how they package in the front of the chassis alongside the steering and suspension. One fixed pedal could not serve both of our drivers, so I designed an adjustable brake pedal each driver could set to their own feel. My design did not race: on the advice of experienced teams, we ran an off-the-shelf pedal assembly at Ohio 2026 instead.',
      ],
      bullets: [
        'Pin holes in the pedal arm and bracket set each driver’s braking stiffness and range of motion quickly during a pit-stop driver change',
        'Analyzed in ANSYS for 450 lbf / 2000 N driver loads, iterating between FEA and CAD, with a minimum factor of safety of 0.79',
      ],
      // Brake on the left, throttle on the right, each with its design constraint.
      sideBySide: true,
      subsections: [
        {
          title: 'Brake Pedal',
          bullets: ['Constraint: steel or aluminum, rated for 450 lbf (2000 N), with full travel even if one hydraulic circuit fails'],
          images: [
            { src: 'baja/cad-iso.jpg', caption: 'Brake Pedal Assembly, Isometric View' },
            { src: 'baja/fea-von-mises.jpg', caption: 'Von Mises Stress, 2000 N Load Case' },
          ],
          columns: 1,
          centered: true,
        },
        {
          title: 'Throttle Pedal',
          bullets: ['Constraint: mechanical cable pedal with a solid wide-open stop, a fail-safe return to idle, and no way to trap a driver’s foot'],
          // Add the 2025–2026 throttle pedal picture to public/images/baja/ with this name.
          images: [{ src: 'baja/2026-throttle-pedal-assembly.png', caption: 'Throttle Pedal Assembly' }],
          columns: 1,
          centered: true,
        },
      ],
      link: { label: 'Full brake pedal case study', projectId: 'longhorn-baja-racing' },
    },

    {
      group: SEASON_2026,
      title: 'Seat Design, Fitment & Cockpit Packaging',
      paragraphs: [
        'I lead the design and fabrication of our custom seat and the fitment of every driver in the cockpit, making sure each of our drivers can reach full pedal travel and full steering lock without any obstruction from inside the roll cage.',
      ],
      bullets: [
        'Seat geometry: [seat-back angle, mounting points, and lumbar or lateral support]',
        'Driver range: [the range of driver heights accommodated and how you measured or tested fit]',
        'Cockpit packaging: [how the seat, pedal box, and steering wheel positions were set together]',
      ],
      images: [{ src: 'baja/2026-driver-fitment-packaging.png', caption: 'Driver Fitment & Packaging: driver model in the 2025-2026 cockpit' }],
      columns: 1,
      centered: true,
      subsections: [
        {
          title: 'Design Constraints',
          bullets: [
            'Driver range: 5th percentile female to 95th percentile male, in full safety gear',
            'Seat: rigid metal or composite shell (no thermoplastic or suspension seats) at a 65°-90° seat-back angle, with up to 2 in of foam padding',
            'Mounting: six or more frame mounts, each at least 6 in apart',
          ],
        },
      ],
    },

    {
      group: SEASON_2026,
      title: 'Driver Equipment & Safety Systems',
      paragraphs: [
        'Ergonomics on our team covers driver comfort and safety as well as the vehicle’s controls. Safety drove packaging decisions: for example, my brake pedal design mounted the brake fluid reservoirs directly on the pedal assembly so drivers’ legs and feet could not catch on them during egress.',
      ],
      bullets: [
        'Harness: [where you placed the shoulder, lap, and anti-submarine belt mounts and how each lands inside the ranges below]',
        'Egress: [how your drivers performed in the 5-second egress test]',
        'Technical inspection: [how the cockpit and driver equipment passed Baja SAE tech inspection]',
      ],
      subsections: [
        {
          title: 'Harness Geometry',
          paragraphs: [
            'Every harness strap has to land inside a set window for every driver, and the seat padding, seat-back angle, and roll cage tubes all shift where it lands.',
          ],
          bullets: [
            'Shoulder belts: mounted level with to 4 in below each driver’s shoulders, 6-9 in apart',
            'Lap belt: 45° to 80°, across the pelvis below the hip bones',
            'Anti-submarine belt: mounted behind the chest line and ahead of the lap belt mounts, redirected no more than 30°',
            'Seat back: 65° to 90°, with every belt meeting at one quick-release buckle',
          ],
          images: [
            {
              src: 'baja/rules-harness-2026.png',
              caption: 'Driver harness geometry: 4 in max shoulder belt drop, lap belt angle L, anti-submarine angle S, and seat angle (Diagram: Baja SAE Rules)',
            },
          ],
          columns: 1,
          centered: true,
          imageSize: 'small',
        },
      ],
    },

    // ── 2026–2027 SEASON: the next car, in design ─────────────────────────────
    {
      group: SEASON_2027,
      groupLabel: 'Next car · In design',
      title: 'What Changes for 2027',
      paragraphs: [
        'The 2027 rules rework driver restraint and seating, so every cockpit system I own is being revisited for the new car. The key changes:',
      ],
      bullets: [
        'Shoulder belts: from 0-4 in below the shoulders to 0°-20° below horizontal (10° nominal), now 4-7 in apart and never tapering outward',
        'Harness webbing: 2 in belts now allowed, with 3 in belts phased out after 2027',
        'Anti-submarine belt: a set 0°-20° angle, and no redirection allowed (previously up to 30°)',
        'Seat: shell at least 2 mm thick, built as one stand-alone structure, with side bolsters encouraged',
        'Seat foam: at least ¾ in of SFI-rated foam under every driver, with extra comfort foam capped at ¼ in (previously up to 2 in of padding)',
        'Driver gear: a frontal head restraint is now required for every driver, and the shoulder belts must fit it',
        'Brake pedal: the bias bar bearing housing must match factory dimensions, and the brakes must still stop the car after one circuit fails',
      ],
      images: [
        { src: 'baja/2027-full-car-assembly.png', caption: '2026-2027 Full Car Assembly' },
        { src: 'baja/2027-ergonomics-assembly.png', caption: '2026-2027 Ergonomics Assembly' },
      ],
      columns: 2,
      centered: true,
    },

    // Drop the new car's CAD/FEA images into public/images/baja/ with these names.
    {
      group: SEASON_2027,
      title: 'Pedal Box Revision',
      paragraphs: [
        'At Ohio 2026, our off-the-shelf brake pedal took more side-to-side impacts than I expected, so my next brake pedal increases the pedal thickness and the height of the mounting bracket.',
        '[What else changes on the pedal box, and how the design is progressing.]',
      ],
      // Brake on the left, throttle on the right. The grid fills two at a time,
      // so the CAD row and the FEA row each start level.
      sideBySide: true,
      subsections: [
        {
          title: 'Brake Pedal',
          images: [
            { src: 'baja/2027-brake-pedal-assembly.png', caption: 'Brake Pedal Assembly V3' },
            { src: 'baja/2027-brake-pedal-assembly-v2.png', caption: 'Brake Pedal Assembly V2' },
            { src: 'baja/2027-brake-pedal-assembly-v1.png', caption: 'Brake Pedal Assembly V1' },
          ],
          columns: 1,
          centered: true,
        },
        {
          title: 'Throttle Pedal',
          images: [
            { src: 'baja/2027-throttle-pedal-assembly.png', caption: 'Throttle Pedal Assembly, Isometric View' },
            { src: 'baja/2027-throttle-pedal-assembly-side.png', caption: 'Throttle Pedal Assembly, Side View' },
          ],
          columns: 1,
          centered: true,
        },
        {
          title: 'Brake Pedal FEA',
          images: [
            { src: 'baja/2027-brake-pedal-arm-fos-fea.png', caption: 'Brake Pedal Arm Factor of Safety FEA' },
            { src: 'baja/2027-brake-pedal-arm-fatigue-fea.png', caption: 'Brake Pedal Arm Fatigue Life FEA' },
            { src: 'baja/2027-brake-mounting-bracket-fos-fea.png', caption: 'Brake Mounting Bracket Factor of Safety FEA' },
          ],
          columns: 1,
          centered: true,
        },
        {
          title: 'Throttle Pedal FEA',
          images: [
            { src: 'baja/2027-throttle-mounting-bracket-von-mises-fea.png', caption: 'Throttle Mounting Bracket Von Mises Stress FEA' },
            { src: 'baja/2027-throttle-mounting-bracket-fos-fea.png', caption: 'Throttle Mounting Bracket Factor of Safety FEA' },
            { src: 'baja/2027-throttle-mounting-bracket-total-deformation.png', caption: 'Throttle Mounting Bracket Total Deformation FEA' },
          ],
          columns: 1,
          centered: true,
        },
      ],
    },

    {
      group: SEASON_2027,
      title: 'Steering Wheel',
      // Kept consistent with the steering wheel project page (steering-wheel.ts).
      paragraphs: [
        'I am designing a custom steering wheel to replace the off-the-shelf wheel we raced in 2025-2026. 2 of our 3 drivers preferred a yoke over a round wheel, so the design is a 3D-printed yoke on a quick-release hub. I model each version in SolidWorks and 3D print a quick prototype of it, so every driver can give feedback that shapes the next version.',
      ],
      bullets: [
        'Withstands 500 N down on one side of the wheel and 500 N up on the other, with a minimum factor of safety above 15 in ANSYS',
        'A 9.5 in diameter, larger than our 2025-2026 wheel, to reduce the force drivers need to turn',
        "Stays clear of every driver's knees and turns through its full travel within each driver's natural reach",
        'No finger slots, and houses a dashboard and its PCB',
        'Printed in PA6-GF (glass-fiber-reinforced nylon), with an AISI 4130 steel plate inside for the quick-release hub bolts',
      ],
      // CAD full width on top, the two FEA results side by side below it.
      imageRows: [
        { images: [{ src: 'baja/2027-steering-wheel-cad.png', caption: 'Steering Wheel CAD' }], columns: 1 },
        {
          images: [
            { src: 'baja/2027-steering-wheel-von-mises-fea.png', caption: 'Steering Wheel Von Mises Stress FEA' },
            { src: 'baja/2027-steering-wheel-fos-fea.png', caption: 'Steering Wheel Factor of Safety FEA' },
          ],
          columns: 2,
        },
      ],
      centered: true,
      subsections: [
        {
          title: 'Grip Ergonomics & Geometry',
          paragraphs: [
            'A 9.5 in yoke-style wheel: the yoke was the choice of 2 of our 3 drivers, and the larger diameter reduces the force drivers need to turn. The grips have no finger slots, since a finger caught in one while turning is likely to break.',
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
            "Reach: the wheel turns through its full travel within each driver's natural reach of their arms and elbows, and stays clear of their knees at every steering angle",
          ],
        },
        {
          title: 'Quick Release & Integration',
          paragraphs: [
            'The wheel mounts to a quick-release hub with three bolts through an AISI 4130 steel plate inside the wheel, which gives the bolts a better bite than the printed nylon alone. The quick-release hub makes passing the egress test easier.',
          ],
        },
        {
          title: 'Design Constraints',
          bullets: [
            'Reach: every driver, 5th percentile female to 95th percentile male, comfortably reaches all controls',
            'Clearance: 3 in from the roll cage for hands and arms, 6 in for the helmet',
            'Egress: out of the car on either side within 5 seconds, starting with hands on the wheel',
          ],
        },
      ],
      link: { label: 'Full steering wheel case study', projectId: 'lbr-steering-wheel' },
    },
  ],
} satisfies Project

export default bajaLeadership
