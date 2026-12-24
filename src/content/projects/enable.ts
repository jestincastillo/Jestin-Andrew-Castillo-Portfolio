import type { Project } from '../../types'

// See baja.ts for a quick guide to adding/removing sections and pictures.
// Pictures for this project go in public/images/enable/.

const enable = {
  id: 'enable-ut-austin',
  org: 'e-NABLE at UT Austin',
  title: 'Custom 3D-Printed Prosthetic Hand',
  hideScrollCar: true, // no Baja car along the bottom of this page
  summary:
    'With 6 teammates, I resized, 3D printed, and assembled Enabling The Future\'s existing Kwawu arm model into a low-cost, body-powered prosthetic for a young recipient with an upper-limb difference.',
  brief: "A body-powered, 3D-printed prosthetic hand custom-fit for a young recipient overseas.",
  role: 'Test Hands Team Lead',
  timeline: 'October 2025 - May 2026',
  team: 'Test Hands, 15 members',
  tags: ['Assistive Tech', '3D Printing', 'User-Centered Design'],
  tools: ['SolidWorks', 'Bambu Studio', 'FDM printing'],
  // Key numbers for the card and dossier (all from the sections below).
  metrics: [
    { label: 'Grip test', value: '5 lb' },
    { label: 'Constant wear target', value: '6 hr' },
    { label: 'Model scale', value: '-10%' },
  ],
  materials: ['PETG (FDM)', 'Velcro grip pads and strap', 'Rubber bands and zip ties'],
  cover: { src: 'enable/cover.jpg', caption: 'Assembled prosthetic hand', focus: '50% 12%' }, // focus: keeps the hand in view on the home page card
  hoverImage: { src: 'enable/print3.jpg', caption: 'Grip Test, Water Bottle', focus: '50% 58%' },
  // Dimmed behind the whole page: the printed hand gripping a water bottle.
  pageBackground: { src: 'enable/print3.jpg', focus: '50% 45%' },

  /*
  highlights: [
    'Delivered a custom-fit device to [a recipient / N recipients] at no cost',
    'Scaled and modified a parametric hand design from patient measurements',
    'Iterated through [N] printed prototypes to improve grip and comfort',
  ],
  */

  links: [
    // { label: 'e-NABLE community', url: 'https://enablingthefuture.org' },
  ],

  sections: [
    {
      title: 'Overview',
      paragraphs: [
        'e-NABLE at UT Austin is a chapter of Enabling The Future, a global volunteer network that designs and 3D prints upper-limb assistive devices for people with limb differences. We partnered with Enabling The Future and Fajr Scientific to deliver prosthetics to clients of all ages around the world.',
        'I built a body-powered, elbow-actuated Kwawu arm with 6 teammates for a young child with a below-the-elbow amputation. We did not design the arm itself: we took the existing model from Enabling The Future, resized it to fit our client, sliced it in Bambu Studio, then printed and assembled the parts. Bending the elbow pulls string cords that close the fingers, so the device is fully functional without motors or batteries.',
      ],
    },
    {
      title: 'Recipient Needs & Requirements',
      paragraphs: ['We started by contacting the recipient and their family to understand what the client wanted to be able to do:'],
      bullets: [
        'Grip everyday objects such as a water bottle, cup, or kitchen utensils',
        'Lightweight and comfortable enough to wear for 6 hours',
        'Sized from hand and forearm measurements, with room to adjust as they grow',
        'Personalized styling: colored filament requests from the recipient',
      ],
    },
    {
      title: 'Preliminary Considerations',
      paragraphs: [
        "We compared open-source Enabling The Future designs such as the Phoenix Hand and Kwawu models on grip strength, ease of assembly, and fit for the recipient's residual limb. We chose the elbow-actuated Kwawu arm since our client has a below-the-elbow amputation, with no wrist to actuate a hand.",
        "Scaling was based on measurements of the recipient's residual limb, scaled down 10% to match their proportions, as a model the client could grow into is more beneficial than a model which is already too small for the client.",
      ],
      images: [
        { src: 'enable/phoenix.jpg', caption: 'Enabling The Future Phoenix Hand Model' },
        { src: 'enable/kwawu.jpg', caption: 'Enabling The Future Kwawu Arm Model' },
      ],
      centered: true
    },
    {
      /*title: 'Design Sketches',
      images: [
        { src: 'enable/sketch-1.jpg', caption: 'Sketch: [palm / gauntlet modification]' },
        { src: 'enable/sketch-2.jpg', caption: 'Sketch: [tendon routing / finger joint]' },
      ],
    },
    {*/
      title: '3D Print Slicing',
      paragraphs: [
        'In Bambu Studio, I scaled the adult model down 10% to improve fit and proportions for our client. I kept critical features, such as pin holes and tendon channels, at fixed sizes so the hardware still fit after scaling.',
      ],
      images: [
        { src: 'enable/slice1.jpg', caption: 'Hand Component in Bambu Studio' },
        { src: 'enable/slice2.jpg', caption: '3D Printing Pathway Displayed in Bambu Studio' },
      ],
      centered: true
    },
    /*{
      title: 'FEA',
      paragraphs: [
        'To check that the thinnest printed features would survive repeated gripping, I ran a simplified static analysis on the [finger knuckle / palm hinge region] using the expected tendon tension of [X] N and [PLA / PETG] material properties. [Describe the result, e.g. peak stress and factor of safety, and any changes you made.]',
        'Note: FDM parts are weaker between layers, so I [oriented the print / increased infill / added walls] to account for anisotropy.',
      ],
      images: [{ src: 'enable/fea.png', caption: 'Stress in the [component] under grip load' }],
    }, */
    {
      title: 'Printing, Assembly & Fitting',
      paragraphs: [
        'We were limited to PLA and PETG for our 3D-printing filaments, and we chose PETG since it is stronger than PLA. We also used flexible velcro grip pads and assembled the components with rubber bands and zip ties. We conducted grip testing by allowing the prosthetic to hold a 5 lb dumbbell vertically in a hammer position, which it held successfully. During the fitting session we alternated between different rubber band stiffnesses and adjusted the tightness of the velcro strap so the hand closed reliably and felt comfortable.',
      ],
      images: [
        { src: 'enable/print1.jpg', caption: 'Final Product, Inner View' },
        { src: 'enable/print2.jpg', caption: 'Final Product, Outer View (Client Name Censored For Privacy)' },
        { src: 'enable/print3.jpg', caption: 'Grip Test, Water Bottle' },
      ],
      centered: true
    },
    {
      // Shown under Quantified Outcomes, like the other project pages (no Next Steps here).
      title: 'Results',
      paragraphs: [
        'After receiving the hand, the recipient reached out to tell us that he liked it, that it fit well, and that it worked well.',
      ],
      bullets: [
        'The hand held a 5 lb dumbbell vertically in a hammer position during grip testing, and gripped a water bottle',
        'Adjusting the rubber band stiffness and velcro strap tightness during the fitting session made the hand close reliably and feel comfortable',
        'Scaled down 10% from the adult model, giving the recipient a hand they can grow into',
      ],
    },
  ],
} satisfies Project

export default enable
