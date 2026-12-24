import type { Project } from '../../types'

// See baja.ts for a quick guide to adding/removing sections and pictures.
// Pictures for this project go in public/images/neurotech/.

const neurotech = {
  id: 'longhorn-neurotech',
  org: 'Longhorn Neurotech',
  title: '6-Axis Robotic Wearable Prosthetic Arm',
  hideScrollCar: true, // no Baja car along the bottom of this page
  summary:
    'I am designing the mechanical linkages, electronic housing components, and thermal dissipation systems for a wearable bionic limb, with the goal of 6 axes of motion. The prosthetic arm reads muscle signals through EMG-reading Mudra Link armbands, capable of individual finger movement for hand gestures. It is modularly designed to be removed from its base and worn as a functional prosthetic, if the user desires.',
  brief: "A 3D-printable, EMG-controlled prosthetic arm with individually actuated fingers.",
  status: 'In Progress', // label on the project card and Projects dropdown; delete when the project is done
  role: 'Prosthetic Mechanical Lead Engineer',
  timeline: 'September 2026 - Present',
  team: 'Prosthetic, Mechanical, 10 undergraduates',
  tags: ['Assistive Tech', 'CAD', 'Prototyping', '3D Printing', 'User-Centered Design'],
  tools: ['SolidWorks', '3D printing'],
  // Key numbers for the card and dossier (all from the sections below).
  metrics: [
    { label: 'Target axes', value: '6' },
    { label: 'Target payload', value: 'Up to 5 lb' },
    { label: 'Joint tolerance', value: '0.004 in' },
  ],
  materials: ['3D-printed (FDM) components', 'Tendon-string finger actuation'],
  cover: { src: 'neurotech/cad-arm-forearm-hand-v2.png', caption: 'Forearm and Hand Assembly' },
  hoverImage: { src: 'neurotech/cad-arm-full-v2.png', caption: 'Full Prosthetic Arm Assembly on Its Base' },
  // Dimmed behind the whole page: CAD of the open hand on the forearm.
  pageBackground: { src: 'neurotech/cad-hand-open-page.png', focus: '50% 15%' },
  pageBackgroundBlur: 1.5, // half the usual blur, so the CAD detail shows
  pageBackgroundTopFade: '10%', // a short top fade, so the fingertips show

  /*
  highlights: [
    'Designed an adjustable headset that holds [N] electrodes at standard 10-20 positions',
    'Improved electrode contact and signal quality compared with [previous approach]',
    'Prototyped [N] iterations with 3D printing',
  ],
  */

  links: [],

  sections: [
    {
      title: 'Overview',
      paragraphs: [
        'Longhorn Neurotech is a student organization at UT Austin focused on brain-computer interfaces (BCIs) and assistive devices. Technical teams combine hardware, signal processing, and software to build systems that read brain or muscle activity and use it to control devices. Final products are showcased to judges at a competition at the end of every semester. Our prosthetic arm is due by April 1st, 2027, when it will be presented against other neurotech projects at a conference in California.',
        'I lead the 10-member mechanical subteam of the prosthetic arm project, focusing my team on mechanical design, failure modes and effects analysis, and heat transfer systems to ensure our 3D-printed product can withstand all potential stresses while remaining humanoid in style. I personally handle the integration and assembly of each of my members\' parts, ensuring proper tolerances and editing each component to avoid interference while verifying that each linkage actuates properly.',
      ],
    },
    {
      title: 'Problem & Requirements',
      bullets: [
        'Design the prosthetic to be humanoid',
        'Create mechanisms that allow large ranges of motion',
        'Carry objects that weigh up to 5 lbs',
        'Support a variety of grip styles, from the typical cylindrical grasp to the tripod and key grips',
        'Allow individual finger actuation for hand gestures',
        "Be 3D printable and repairable with the club's limited equipment",
      ],
    },
    {
      title: 'Preliminary Design',
      paragraphs: [
        'I looked at existing open-source upper-limb prosthetics such as the Ruka V2 robotic hand, then sketched concepts for actuation mechanisms based on the limited materials we have access to as a student organization.',
      ],
      images: [{ src: 'neurotech/cover.jpg', caption: 'Early Concept Sketch' }],
      centered: true
    },
    {
      title: 'Design Sketches',
      // status: 'In Progress',
      images: [
        { src: 'neurotech/sketch-1.jpg', caption: 'Preliminary Finger Model Sketches' },
        { src: 'neurotech/sketch-2.jpg', caption: 'Gripping Actuation Concepts' },
        { src: 'neurotech/sketch-3.jpg', caption: 'Alternate Finger Actuation Idea' },
        { src: 'neurotech/sketch-4.jpg', caption: 'Opposable Thumb Mechanism Concept' },
        { src: 'neurotech/sketch-5.jpg', caption: 'Modular Palm Grip Pads, Split Into 3 Segments For Natural Gripping, "Clip-On" for Ease of Hand Access and Manufacturability' },
      ],
      columns: 2, // two per row to shorten the scroll
      centered: true
    },
    {
      title: 'CAD',
      // status: 'In Progress', // delete this line when the section is finished
      images: [
        { src: 'neurotech/cad-arm-forearm-hand-v2.png', caption: 'Forearm and Hand Assembly' },
        { src: 'neurotech/cad-arm-full-v2.png', caption: 'Full Prosthetic Arm Assembly on Its Base' },
      ],
      centered: true,
      subsections: [
        {
          title: 'Fingers',
          images: [
            { src: 'neurotech/cad-finger3.png', caption: 'Proximal Finger Segment' },
            { src: 'neurotech/cad-finger4.png', caption: 'Middle Finger Segment' },
            { src: 'neurotech/cad-finger7.png', caption: 'Distal Finger Segment (Fingertip)' },
            {
              src: 'neurotech/cad-finger-splay-joint.png',
              caption: "Splaying Joint\nLets Fingers Splay Side-to-Side",
            },
            { src: 'neurotech/cad-finger-flexion-v2.png', caption: 'Complete Finger Flexion, Side View' },
            { src: 'neurotech/cad-fingers-palm-front-v2.png', caption: 'Four-Finger Assembly Mounted to Palm Frame, Front View' },
            { src: 'neurotech/cad-fingers-palm-back-v2.png', caption: 'Four-Finger Assembly Mounted to Palm Frame, Back View' },
          ],
          centered: true,
        },
        {
          title: 'Palm/Wrist',
          images: [
            { src: 'neurotech/cad-palmwrist-v2.png', caption: 'Forearm-Wrist-Palm Assembly' },
            { src: 'neurotech/cad-palm-back.png', caption: 'Back of the Palm' },
          ],
          columns: 2,
          centered: true,
        },
        {
          title: 'Forearm',
          images: [
            { src: 'neurotech/cad-arm6.png', caption: 'Detachable Forearm for Physical Use' },
            { src: 'neurotech/cad-arm5.png', caption: 'Forearm Side View' },
          ],
          centered: true,
        },
        {
          title: 'Base',
          bullets: [
            'Base V1: early in the semester, we planned to house the electronics inside the base, with a simple two-gear setup. A motor placed on the top of the base rotates a gear inside the casing, which rotates a second gear to turn the entire arm about the z-axis.',
            'Base V2: our goal later changed so that below-the-elbow amputees can detach the prosthetic from its base and wear it like a commercial prosthetic arm. We moved the electronics into the palm and the top of the forearm, and I designed Base V2 after that change.',
          ],
          imageRows: [
            // V2 box shows a placeholder until public/images/neurotech/cad-base-v2.png exists.
            { images: [{ src: 'neurotech/cad-base-v2.png', caption: 'Prosthetic Base, V2' }], columns: 2 }, // half width, centred, to match the V1 pictures
            {
              images: [
                { src: 'neurotech/cad-base1.jpg', caption: 'Prosthetic Base Assembly, Isometric View, V1' },
                { src: 'neurotech/cad-base2.png', caption: 'Prosthetic Base Gear System, V1' },
              ],
              columns: 2,
            },
          ],
          centered: true,
        },
        {
          title: 'Joint Connector Pin',
          paragraphs: [
            'Every joint connection in the prosthetic uses this same pin. One standard part keeps manufacturing simple and avoids overcomplicating the design.',
            'The gap between its two prongs lets the pin flex as it passes through the joint, and the lip at its end stops it from sliding back out the way it went in.',
          ],
          images: [{ src: 'neurotech/cad-joint-pin.png', caption: 'Joint Connector Pin' }],
          columns: 2, // half width, centred, like the base pictures
          centered: true,
        },
      ],
    },
    /* {
      title: 'FEA',
      status: 'In Progress',
      paragraphs: [
        '[If applicable] I used FEA to size the flexible arms so they deflect enough to fit different head shapes while applying about [X] N of contact force, and stay below the fatigue limit of [PLA / PETG / nylon]. [Describe result.]',
      ],
      images: [{ src: 'neurotech/fea-arm.png', caption: 'Deflection of a flexible arm under contact load' }],
    }, */
    {
      title: 'Prototyping & Testing',
      // status: 'In Progress',
      subsections: [
        {
          title: 'Base',
          paragraphs: [
            'For our first prototype, I focused on showing the size of the base to visualize how the rest of the prosthetic should be sized. At that point, we planned to house the electrical components inside the base to add weight and stability. After the design change, the electronics moved into the palm and the top of the forearm (see Base V2 under CAD).',
          ],
          images: [
            { src: 'neurotech/baseprototype1.jpg', caption: 'Base Prototype, Arm Rotation About z-axis' },
            { src: 'neurotech/baseprototype2.jpg', caption: 'Base Prototype, Top Casing Removed' },
          ],
          centered: true,
        },
        {
          title: 'Fingers',
          paragraphs: [
            'After printing our first finger assembly prototype and passing a string through its dedicated channel, we found that the fingers were fully capable of complete flexion. I then discovered that the joints actuated in the order of middle, proximal, then distal. To support the future goal of implementing grasping capabilities, I altered the tolerances along each joint to 0.004 in so the finger instead curls from knuckle to fingertip: proximal, middle, then distal. This is to allow the prosthetic to grip objects universally, as curling the distal segment first would appear non-humanlike when attempting to grasp smaller objects.',
          ],
          images: [
            { src: 'neurotech/test-finger-uncurled.jpg', caption: 'Printed Tendon-Driven Finger on Palm Frame, Extended' },
            { src: 'neurotech/test-finger-curled.jpg', caption: 'Printed Finger Curled by Pulling the Tendon String' },
            { src: 'neurotech/test-finger-2-uncurled.jpg', caption: 'V2 Finger (White) Beside V1 (Blue) on Palm Frame, Extended' },
            { src: 'neurotech/test-finger-2-curled.jpg', caption: 'V2 Finger Curled by Pulling the Tendon String' },
            { src: 'neurotech/finger-1-vs-2.jpg', caption: 'V1 (Blue) vs. V2 (White) Finger, Back View\nV2 Has Mechanical Stoppers and Appears More Human-Like' },
          ],
          imageRows: [
            {
              images: [
                { src: 'neurotech/prototype-hand-knuckle-closeup-1.jpg', caption: 'V3 (Black) Finger Curled by Pulling the Tendon String' },
                { src: 'neurotech/prototype-hand-knuckle-closeup-2.jpg', caption: 'V4 (Brown) Finger Curled by Pulling the Tendon String' },
              ],
              columns: 2,
            },
            { images: [{ src: 'neurotech/prototype-hand-fingers.jpg', caption: 'Four Printed Fingers Mounted to the Palm' }], columns: 1 },
          ],
          centered: true,
        },
        {
          title: 'Hand & Arm Assembly',
          imageRows: [
            {
              images: [
                { src: 'neurotech/prototype-arm-hand-open.jpg', caption: 'Printed Hand and Forearm on the Base, Hand Open' },
                { src: 'neurotech/prototype-arm-hand-closed.jpg', caption: 'Printed Hand and Forearm on the Base, Hand Closed' },
                { src: 'neurotech/prototype-arm-hand-closed-back.jpg', caption: 'Hand Closed, Back View' },
              ],
              columns: 3,
              tall: true, // tall, narrow boxes so the portrait photos show larger
            },
          ],
          centered: true,
        },
      ],
    },
    {
      title: 'Results',
      bullets: [
        'Due to our time constraints and component limitations, we could not implement a mock shoulder and two additional arms behind the forearm for added range of motion.',
        'Our initial plan used one armband. The armband we currently use only reads EMG signals at the wrist, which covers finger movement but cannot read the upper-arm muscle signals that move the rest of the arm. We decided to add a second armband on the upper arm to read those signals, which the arm needs to reach its 6-axis goal. It is not 6-axis yet.',
      ],
    },
    {
      title: 'Next Steps',
      bullets: [
        'By the end of the Spring 2027 semester, we aim to develop a functional final product capable of actuating each finger individually for hand gesture replication.',
        "By the end of the Spring 2027 semester, we aim to include both armbands into our design, such that we have a complete 6-axis robotic limb, capable of replicating hand gestures, gripping objects up to 5 lbs, operating at a wide range of motion when desktop-mounted, and attachable to a below-the-elbow amputee's arm as a fully functional prosthetic limb.",
      ],
    },
  ],
} satisfies Project

export default neurotech
