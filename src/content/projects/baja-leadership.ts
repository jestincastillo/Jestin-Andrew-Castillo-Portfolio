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
  // \u00a0 keeps each '|' with the word before it, so a wrapped title never starts a line with '|'.
  title: 'Co-Founder\u00a0| Ex-Vice-Captain\u00a0| Ergonomics Lead Engineer',
  role: 'Co-Founder\u00a0| Ex-Vice-Captain\u00a0| Ergonomics Lead Engineer',
  summary:
    "As Co-Founder and Ergonomics Lead Engineer of UT Austin's Baja SAE team, I own the human side of our off-road race car: fitting every driver into one cockpit, leading the seat, steering wheel, body panel, and pedal designs, and collaborating with each subteam on driver packaging and control system integration ahead of the 4-hour endurance race.",
  brief: "I fit all 3 of our drivers into one cockpit and lead the seat, steering wheel, and pedal designs.",
  timeline: 'March 2025 - Present',
  team: 'Ergonomics',
  tags: ['Vehicle Ergonomics', 'Leadership', 'CAD', 'FEA'],
  tools: ['SolidWorks', 'SolidWorks Simulation', 'Manual Milling'],
  metrics: [
    { label: 'Drivers fitted', value: '3' },
    { label: 'Endurance race', value: '4 hr' },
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

    // Former Vice-Captain role (shown right after the Leadership Overview).
    {
      title: 'Ex-Vice-Captain',
      paragraphs: ['February 2026 - September 2026'],
      bullets: [
        'Directed administrative operations for a 130+ member engineering organization across 3 main teams',
        'Coordinated 7 interdisciplinary sub-teams and grew membership 106% in just 2 weeks',
        'Finished the 4-hour endurance race without major component failure and moved up from 69th to place at 67th as a first-year team',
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
      // Two-column row under the race video.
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
        'I designed the brake pedal assembly and managed the development of the throttle pedal assembly, as well as how the two came together and packaged in the front of the chassis alongside the steering and suspension. One fixed pedal could not serve both of our drivers, so I designed an adjustable brake pedal each driver could set to their own feel. My design did not race: on the advice of experienced teams, we ran an off-the-shelf pedal assembly at Ohio 2026 instead.',
      ],
      bullets: [
        'Pin holes in the pedal arm and bracket set each driver’s braking stiffness and range of motion quickly during a pit-stop driver change',
        'Aluminum 6061 pedal arm with a 5:1 pedal ratio. Its contours needed 5-axis CNC, which our toolset and timeline could not support',
        'Analyzed with FEA for 450 lbf / 2000 N driver loads, iterating between FEA and CAD, with a minimum factor of safety of 0.79',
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
        'I lead the seat design and the fitment of every driver in the cockpit, making sure each of our drivers can reach full pedal travel and full steering lock without any obstruction from inside the roll cage. For our first car, we ran an off-the-shelf seat, which we altered to fit our chassis and drivers.',
      ],
      bullets: [
        'Seat geometry: a 72° seat back, with the seat altered during manufacturing to match the upper side tube angle, which the chassis team raised to fit the bucket seat',
        'Driver range: 5th percentile female to 95th percentile male. I measured each driver’s anthropometric data, built custom SolidWorks driver models at the 5th and 95th percentiles, and checked their reach and clearances in the chassis before fabrication, then confirmed fit in the finished car',
        'Cockpit packaging: the seat, pedal box, and steering wheel were placed together around the driver models, with more than 1.5 in of margin on every driver clearance rule. The pedal box adjusts, so drivers of different leg lengths can pick their own pedal angle and length settings',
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
        'Harness: mounted on the rear roll hoop, in the plane that separates the driver from the engine',
        'Egress: Peter was out of the car in 3.56 seconds, under the 5-second limit',
        'Technical inspection: Car 185 passed Baja SAE technical inspection at Ohio 2026 in our first year as a team and completed the 4-hour endurance race. The roll cage gussets clear the driver’s helmet by a large margin, and the fire extinguisher is mounted where the driver and the on-track team can reach it quickly',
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
      // How the ergonomics team is meeting the new rules (2026-2027 design reviews).
      subsections: [
        {
          title: 'How We’re Meeting Them',
          bullets: [
            'Measured every driver in the current car and placed CAD models of each one in the chassis, confirming clearances in full driver equipment',
            'Lowered the horizontal rear roll hoop member to fit our new driver and the new shoulder belt mounting rules',
            'A variable seat foam insert puts every driver at the right shoulder belt angle',
            'Ran FEA on the pedal box so every driver can lock all four tires, and on the throttle assembly’s mounts',
          ],
        },
      ],
      images: [
        { src: 'baja/2027-ergonomics-assembly.png', caption: '2026-2027 Ergonomics Assembly' },
      ],
      columns: 1,
      centered: true,
    },

    {
      group: SEASON_2027,
      title: 'Steering Wheel',
      // Kept consistent with the steering wheel project page (steering-wheel.ts).
      paragraphs: [
        'I am designing a custom steering wheel to replace the off-the-shelf wheel we raced in 2025-2026. 2 of our 3 drivers preferred a yoke over a round wheel, so the design is a 3D-printed yoke on a quick-release hub. I model each version in SolidWorks and 3D print a quick prototype of it, so every driver can give feedback that shapes the next version.',
      ],
      bullets: [
        'Withstands 500 N down on one side of the wheel and 500 N up on the other with the front tires locked, with a minimum factor of safety above 15',
        'A 9.5 in diameter, larger than our 2025-2026 wheel, to reduce the force drivers need to turn',
        "Stays clear of every driver's knees and turns through its full travel within each driver's natural reach",
        'No finger slots, and houses the driver dashboard: a 2.8 in display, two thumb buttons, and status LEDs in the right-hand grip, linked wirelessly so no cables run through the steering column',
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
            'Our drivers chose the wheel’s angle and travel: the steering team added a U-joint to the column so the wheel tilts 30° inward, and set the steering lock to 120° each way (0.67 turns lock to lock), both at the drivers’ request. 3D printing lets us shape the grip to fit each driver’s hands, and the larger diameter lowers the force needed to turn over a long, rough race.',
          ],
        },
        {
          title: 'Clearance & Reach',
          bullets: [
            'Clearance: checked in SolidWorks with CAD models of each driver, in full driver equipment, placed in the chassis',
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

    // Drop the new car's CAD/FEA images into public/images/baja/ with these names.
    {
      group: SEASON_2027,
      title: 'Pedal Box Revision',
      paragraphs: [
        'At Ohio 2026, our off-the-shelf brake pedal took more side-to-side impacts than I expected, so my next brake pedal increases the pedal thickness and the height of the mounting bracket.',
        'The pedal box also moves from the floor to the top of the front bulkhead, which frees 4 in of clearance for the new steering rack and leaves room for a front differential if the car goes all-wheel drive. The 2025-2026 design needed 5-axis CNC parts we could not make, so the new structure is waterjet-cut AISI 1018 hot-rolled steel, welded together.',
      ],
      bullets: [
        'Constraints: under $500, under 10 lb, withstand 2000 N from the driver, survive 10,000 load cycles, and fit within a 10 × 10 × 5 in space',
        'Brake and throttle pedal positions adjust, so each driver can find their best driving position',
        'A remote brake fluid reservoir on the front bulkhead, above the master cylinders, where the fluid level is easy to check, and a brake bias knob the driver can adjust while seated. Both sit out of the way for egress',
      ],
      // Brake on the left, throttle on the right. The grid fills two at a time,
      // so the CAD row and the FEA row each start level.
      sideBySide: true,
      subsections: [
        {
          title: 'Brake Pedal',
          bullets: [
            '5:1 pedal ratio, set by the braking force the dynamics team requires',
            'Locks all four wheels with 100 lbf at the pedal',
            'Aluminum 7075 pedal arm, CNC machined in-house',
          ],
          images: [
            { src: 'baja/2027-brake-pedal-assembly.png', caption: 'Brake Pedal Assembly V3' },
          ],
          columns: 1,
          centered: true,
        },
        {
          title: 'Throttle Pedal',
          bullets: [
            'A 44 in·lbf torsion spring returns the pedal to idle, well above the 12 in·lbf needed to lift the pedal’s own weight',
            '25° of pedal travel pulls up to 1.8 in of throttle cable',
            'Aluminum 6061 C-channel pedal arm and foot rest keep the driver’s foot from sliding sideways over rough terrain',
            'Mounting bracket FEA: a factor of safety above 15 at 890 N (200 lbf) on the pedal, 120 lbf·in about the pivot',
          ],
          images: [
            { src: 'baja/2027-throttle-pedal-assembly.png', caption: 'Throttle Pedal Assembly, Isometric View' },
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
  ],
} satisfies Project

export default bajaLeadership
