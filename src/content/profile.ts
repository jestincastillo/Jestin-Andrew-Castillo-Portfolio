// ─────────────────────────────────────────────────────────────────────────────
// YOUR INFO: edit this file to change your name, bio, contact links, and skills.
// Anything in [square brackets] is a placeholder to replace.
// ─────────────────────────────────────────────────────────────────────────────

export const profile = {
  name: 'Jestin Andrew Castillo',
  /** One-liner shown directly under your name on the home page. */
  headline:
    'Bridging human biomechanics and mechanical design through functional prototyping, FEA, and precision mechanisms',
  /** Shown under the headline on the home page. */
  title: 'B.S. Mechanical Engineering | The University of Texas at Austin, Dec 2027',
  /** One line used in the browser tab and footer. */
  tagline: 'Design, analysis, and hands-on builds.',

  /** Small status line at the very top of the home page. */
  statusLine: 'Mechanical Engineering - Hardware & Prototyping',

  /** The strip of key facts along the bottom of the home page hero. */
  quickSpecs: [
    { label: 'Discipline', value: 'Mechanical Engineering & Business Foundations' },
    { label: 'CAD', value: 'SolidWorks · Fusion 360' },
    { label: 'Analysis', value: 'FEA · ANSYS' },
    { label: 'Fabrication', value: 'FDM · Manual Milling' },
    { label: 'Graduation', value: 'Dec 2027' },
  ],

  /** Opening paragraph of the About Me page (not shown on the home page). */
  intro:
    "I'm a mechanical engineering student at UT Austin who takes ideas from rough sketch to tested hardware: leading driver ergonomics on a Baja SAE race car, the mechanical design of a prosthetic arm built toward 6 axes of motion, and custom 3D-printed prosthetics.",

  /** Each string is one paragraph, shown in the home page's About section and on the About Me page. */
  bio: [
    'Across Longhorn Baja Racing, Longhorn Neurotech, and e-NABLE at UT Austin, I have worked through the full design loop: defining requirements, sketching concepts, modeling in CAD, checking designs with FEA, and building and testing prototypes.',
  ],

  email: 'jestin.andrew.castillo@gmail.com',
  /** Shown on the Contact page exactly as written here. Set to '' to hide it. */
  phone: '+1 (832)-404-9277',
  linkedin: 'https://www.linkedin.com/in/jestin-andrew-castillo/',
  github: 'https://github.com/jestincastillo',
  location: 'Houston, TX',

  /**
   * Your resume PDF. Save it as public/resume.pdf and the "Download resume"
   * button appears on the home page (visitors get it as
   * "Jestin-Andrew-Castillo-Resume.pdf"). Until the file exists, the button
   * stays hidden on the live site.
   */
  resume: 'resume.pdf',

  /**
   * Your headshot, shown to the right of your name on the home page.
   * Save it as public/images/profile.jpg. A portrait (taller than wide) photo
   * works best. Until the file exists, the spot stays hidden on the live site.
   */
  photo: 'profile.jpg',
  /** Small caption under the headshot. Leave as '' to show none. */
  photoCaption: 'Baja SAE, Ohio 2026',

  /** Skills shown on the home page. Add, remove, or rename groups freely. */
  skills: [
    { group: 'CAD & Design', items: ['SolidWorks', 'Fusion 360', 'Onshape', 'GD&T', 'Engineering Drawings'] },
    { group: 'Analysis', items: ['FEA (SolidWorks Simulation)', 'Hand Calculations', 'Python', 'MATLAB'] },
    { group: 'Fabrication', items: ['3D printing (FDM)', 'Manual Milling', 'Prototyping'] },
    { group: 'Certifications', items: ['Python Programming', 'EKG Technician', 'Clinical Medical Assistant']},
    { group: 'Other', items: ['Technical writing', 'Design Reviews', 'Team Leadership', 'Team Collaboration'] },
  ],
}
