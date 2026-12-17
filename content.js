// Sample portfolio. Edit this file to personalize the site, case studies, and résumé.
// Keep project IDs unique and stable so existing links continue to work.
const profile = {
  firstName: 'Justin',
  lastName: 'Tam',
  role: 'Mechatronics Engineering',
  intro: 'I build robots, tinker with bikes, and sometimes manage to put things back together without any spare screws.',
  location: 'Boston, MA',
  email: 'hello@example.com',
  github: 'https://github.com/Muitinii',
  linkedin: 'https://www.linkedin.com/',
  resume: 'resume.html', // Or the path to your PDF, e.g. 'assets/resume.pdf'
  about: [
    'My first toolkit was a single screwdriver. I used it to take apart a broken tape player, and I’m still trying to figure out where two of the screws went.',
    'These days I spend my time between the CAD screen and the workbench. I’m happiest when I can hand someone a prototype and watch how they use it.',
    'Away from the shop, you’ll find me fixing up old bikes, walking with a film camera, or taking coffee a little too seriously.'
  ],
  education: {
    degree: 'B.S. in Mechatronics Engineering',
    school: 'Example University',
    years: '2020 – 2024'
  },
  skills: ['SolidWorks', 'Fusion 360', 'Python', 'C++', 'Arduino', '3D printing', 'CNC machining']
};

const experience = [
  {
    role: 'Mechanical Design Engineer',
    company: 'Northline Robotics',
    dates: '2024 – Present',
    description: 'I design end effectors and test fixtures for small robotic systems. I take parts from first sketch through machining, assembly, and bench testing.'
  },
  {
    role: 'Product Engineering Intern',
    company: 'Fieldwork Design',
    dates: 'Summer 2023',
    description: 'Built and tested prototype enclosures for outdoor sensors. I worked with industrial designers to improve the seals and make battery swaps easier in the field.'
  },
  {
    role: 'Student Research Assistant',
    company: 'University Mechatronics Lab',
    dates: '2022 – 2023',
    description: 'Built a modular test rig for low-cost actuators and wrote Python scripts to compare torque and position data across test runs.'
  }
];

const projects = [
  {
    id: 'robotic-arm',
    title: 'Robotic Arm',
    cover: 0,
    image: 'assets/arm.webp',
    alt: 'Articulated robot arm with a two-finger gripper and rotating base',
    category: 'Robotics',
    year: '2025',
    role: 'Mechanical design & controls',
    tools: ['SolidWorks', 'Arduino', '3D printing'],
    summary: 'A desktop robotic arm that can pick up small parts and sort them into trays.',
    challenge: 'The arm needed to reach across a crowded workbench without tipping or shaking. At full extension, even a small amount of play in the shoulder made the gripper miss its target.',
    approach: 'I mocked up the reach with cardboard links, then modeled a lighter forearm and a bearing-supported shoulder. I routed the wiring along the links and programmed the servos to ease into each move.',
    result: 'The prototype could repeat a pick-and-place routine across three trays. The next improvement would be a force sensor in the gripper so it can handle fragile objects.'
  },
  {
    id: 'terrain-rover',
    title: 'Terrain Rover',
    cover: 1,
    image: 'assets/rover.webp',
    alt: 'Six-wheel exploration rover with a raised stereo camera',
    category: 'Mechatronics',
    year: '2025',
    role: 'Chassis & suspension',
    tools: ['Fusion 360', 'Python', 'Raspberry Pi'],
    summary: 'A six-wheel rover designed to carry a small camera over uneven ground.',
    challenge: 'A rigid test chassis would lose traction whenever two wheels lifted off the ground. I wanted a passive suspension that could follow rough terrain without adding more actuators.',
    approach: 'I built a rocker-bogie linkage with interchangeable arms. I used a short obstacle course of timber offcuts to compare pivot positions, wheel spacing, and camera stability.',
    result: 'The revised suspension kept the drive wheels in contact over the test course. A lower battery mount also reduced the tendency to pitch forward on the descent.'
  },
  {
    id: 'thrust-stand',
    title: 'Fan Thrust Stand',
    cover: 2,
    image: 'assets/fan.webp',
    alt: 'Ducted electric fan mounted above a load cell on a test stand',
    category: 'Instrumentation',
    year: '2024',
    role: 'Test engineering',
    tools: ['SolidWorks', 'Python', 'Load cells'],
    summary: 'A compact bench rig for comparing the thrust and efficiency of electric ducted fans.',
    challenge: 'Small changes in thrust were hard to separate from motor vibration and cable tension. The rig also had to fit on a single lab bench.',
    approach: 'I designed a stiff mounting plate and a removable fan cradle. I calibrated the load cell with known weights and logged force, current, and speed together during each run.',
    result: 'The rig produced consistent curves for comparing fan configurations. The biggest improvement came from securing the cables independently of the sensing plate.'
  },
  {
    id: 'folding-bike',
    title: 'Folding E-Bike',
    cover: 3,
    image: 'assets/bike.webp',
    alt: 'Small-wheel commuter bicycle with a folding orange frame',
    category: 'Product design',
    year: '2024',
    role: 'Concept & prototyping',
    tools: ['Fusion 360', 'FEA', 'Rapid prototyping'],
    summary: 'A compact commuter bike concept built around a single accessible folding hinge.',
    challenge: 'The folded bike needed to fit beside a desk while leaving enough space around the hinge for a gloved hand. Routing power across the fold made that harder.',
    approach: 'I used a full-scale foam model to map the fold and identify pinch points. A printed hinge mockup let me test latch shapes and check the cable path at both ends of travel.',
    result: 'The mockup folded without trapping the cable and could stand upright beside a desk. Structural and fatigue testing would be needed before building a rideable frame.'
  },
  {
    id: 'pen-plotter',
    title: 'XY Pen Plotter',
    cover: 4,
    image: 'assets/plotter.webp',
    alt: 'Belt-driven tabletop drawing machine with a pen carriage',
    category: 'Automation',
    year: '2023',
    role: 'Design & fabrication',
    tools: ['Arduino', 'C++', 'Laser cutting'],
    summary: 'A two-axis drawing machine that translates vector paths into ink on paper.',
    challenge: 'Early drawings had gaps where circles should close. The lightweight frame flexed when the carriage changed direction, and small variations in pen pressure showed up in the lines.',
    approach: 'I added corner braces, adjustable belt tensioners, and a sliding pen holder. I tested each change by plotting the same grid of circles and measuring alignment at the seams.',
    result: 'The final plotter drew continuous curves with a more even line weight. A quick-release holder made it easy to switch from a technical pen to a marker.'
  }
];
