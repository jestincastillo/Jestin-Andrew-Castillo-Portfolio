import type { Project } from '../../types'

// ─────────────────────────────────────────────────────────────────────────────
// LONGHORN NEUROTECH: LEADERSHIP PAGE  (/leadership/neurotech-leadership)
//
// Shown in the home page's Leadership section and the Experience menu. Each
// top-level section below is one part of the page, in this order
// (layout: 'sections'). The full technical write-up of the arm stays in
// neurotech.ts (the Projects page); this page is about leading the subteam.
//
// The "Leadership Overview" part comes from the Neurotech entry in
// src/content/about.ts (edit those bullets there).
//
// Anything in [square brackets] is a placeholder for details only you know.
// Replace it with the real information, or delete the line if it doesn't apply.
// ─────────────────────────────────────────────────────────────────────────────

const neurotechLeadership = {
  id: 'neurotech-leadership',
  category: 'leadership',
  layout: 'sections',
  org: 'Longhorn Neurotech',
  title: 'Prosthetic Mechanical Lead Engineer',
  role: 'Prosthetic Mechanical Lead Engineer',
  summary:
    "As Prosthetic Mechanical Lead Engineer at Longhorn Neurotech, I lead the mechanical subteam designing a 3D-printable, EMG-controlled prosthetic arm, with the goal of 6 axes of motion. I focus the team on mechanical design, failure modes and effects analysis, and heat transfer, and I integrate and assemble every member's parts into one working arm.",
  brief:
    "I lead the mechanical subteam of a 3D-printable prosthetic arm, integrating every member's parts, setting tolerances, and verifying that each linkage actuates properly ahead of our April 2027 conference presentation.",
  timeline: 'September 2026 - Present',
  team: 'Prosthetic, Mechanical',
  tags: ['Assistive Tech', 'Leadership', 'CAD', 'Prototyping'],
  tools: ['SolidWorks', '3D printing'],
  metrics: [
    { label: 'Target axes', value: '6' },
    { label: 'Target payload', value: 'Up to 5 lb' },
    { label: 'Joint tolerance', value: '0.004 in' },
  ],
  cover: { src: 'neurotech/finger-1-vs-2.jpg', caption: 'Version 1 (Blue) vs. Version 2 (White) Finger' },
  hoverImage: { src: 'neurotech/test-finger-2-curled.jpg', caption: 'Version 2 Finger Curled by Pulling the Tendon String' },

  sections: [
    // pinned: shown above the Leadership Overview, like the Baja leadership page.
    {
      title: 'About Longhorn Neurotech',
      pinned: true,
      paragraphs: [
        'Longhorn Neurotech is a student organization at UT Austin focused on brain-computer interfaces (BCIs) and assistive devices. Technical teams combine hardware, signal processing, and software to build systems that read brain or muscle activity and use it to control devices. Final products are showcased to judges at a competition at the end of every semester. Our prosthetic arm is due by April 1st, 2027, when it will be presented against other neurotech projects at a conference in California.',
      ],
    },
    {
      title: 'Leading the Mechanical Subteam',
      paragraphs: [
        'I lead the mechanical subteam of the prosthetic arm project, focusing my team on mechanical design, failure modes and effects analysis, and heat transfer systems to ensure our 3D-printed product can withstand all potential stresses while remaining humanoid in style.',
        '[How many members are on the mechanical subteam, and how you split the parts of the arm between them]',
      ],
    },
    {
      title: 'Integration & Assembly',
      paragraphs: [
        "I personally handle the integration and assembly of each of my members' parts, ensuring proper tolerances and editing each component to avoid interference while verifying that each linkage actuates properly.",
      ],
      bullets: [
        'Every joint connection in the arm uses the same connector pin, so one standard part keeps manufacturing simple',
        'Printed the first finger assembly with a 0.004" joint tolerance, then altered the tolerance at each joint so the finger curls proximal, middle, then distal, the order a human finger grips in',
        'After our goal changed to let below-the-elbow amputees detach the arm and wear it, the electronics moved into the palm and the top of the forearm, and I redesigned the base to match',
      ],
      imageRows: [
        {
          images: [
            { src: 'neurotech/cad-arm-forearm-hand-v2.png', caption: 'Forearm and Hand Assembly' },
            { src: 'neurotech/cad-arm-full-v2.png', caption: 'Full Prosthetic Arm Assembly on Its Base' },
          ],
          columns: 2,
        },
      ],
      centered: true,
      link: { label: 'Full prosthetic arm case study', projectId: 'longhorn-neurotech' },
    },
    {
      title: 'Next Steps',
      bullets: [
        'By the end of the Spring 2027 semester, we aim to develop a functional final product capable of actuating each finger individually for hand gesture replication.',
        'Add a second EMG armband on the upper arm, so the arm can read the muscle signals it needs to reach its 6-axis goal.',
        'Present the finished arm at the April 1st, 2027 conference in California.',
      ],
    },
  ],
} satisfies Project

export default neurotechLeadership
