const profile = {
  firstName: 'Justin',
  lastName: 'Tam',
  role: '1A Mechatronics Engineering Student @ University of Waterloo',
  intro:
    'I like building things and tinkering with physical systems, including mechanical systems, embedded software, and 3D printing.',
  email: 'tam.justin23@gmail.com',
  github: 'https://github.com/Muitinii',
  linkedin: 'https://www.linkedin.com/in/justin-tam0',
  resume: 'assets/Justin-Tam-Resume.pdf',
  skills: [
    'Fusion360',
    'AutoCAD',
    'SolidWorks',
    '3D Printing',
    'Arduino IDE',
    'C++',
    'Python',
    'HTML/CSS',
    'Excel (Macros, Data Analysis)',
    'Java',
  ],
};

const experience = [
  {
    company: 'Waterloo Aerial Robotics Group (WARG)',
    shortName: 'WARG',
    location: 'Waterloo, Ontario',
    dates: 'Nov 2026 - Present',
    role: 'Mechanical Team Member',
    highlights: [
      'Designed landing gear components and ESC enclosure using SolidWorks',
      'Produced engineering drawings incorporating GD&T, tolerances, and manufacturing specifications',
    ],
  },
  {
    company: 'BMW Group',
    location: 'Munich, Germany',
    dates: 'June 2025 - July 2025',
    role: 'Student Intern, Emerging Technologies',
    highlights: [
      'Designed and 3D printed robotic arm mounts, camera holders, dampers, and custom accessories using Fusion360',
      'Benchmarked 20 agentic AI models and LLMs using Python and Excel, presenting performance comparisons across specific use cases to development leads',
      'Teleoperated robotic arms to collect training data from repeated task demonstrations for reinforcement learning',
    ],
  },
  {
    company: 'Moovup',
    location: 'Hong Kong, Hong Kong',
    dates: 'July 2024 – August 2024',
    role: 'Student Intern, Growth Department',
    highlights: [
      'Developed web scraping macros to automate the parsing of real time government job postings into Excel',
      'Analysed current job market trends and competitor web designs, presented recommendations for potential platform improvements',
    ],
  },
];

const games = [
  {
    id: 'chroma',
    title: 'CHROMA*',
    cover: 'assets/games/chroma.webp',
    alt: 'Rainbow pixel lettering on a black background',
    summary: '',
    sections: [],
  },
  {
    id: 'tlwlb',
    title: 'TLWLB',
    cover: 'assets/games/tlwlb.webp',
    alt: 'A red tree emerging from TV static',
    summary: '',
    sections: [],
  },
  {
    id: 'the-time-drifter',
    title: 'The Time Drifter',
    cover: 'assets/games/the-time-drifter.webp',
    alt: 'A pixel art runner with a purple scarf',
    summary: '',
    sections: [],
  },
  {
    id: 'biome-run',
    title: 'Biome Run',
    cover: 'assets/games/biome-run.webp',
    alt: 'Biome Run lettering over a pink and gray course',
    summary: '',
    sections: [],
  },
];

const projects = [
  {
    id: 'xy-gantry-chess-robot',
    title: 'XY Gantry Chess Robot',
    cover: 'assets/projects/chess.webp',
    alt: 'A chessboard with gold and silver pieces under an aluminum gantry',
    sections: [
      {
        title: 'Mechanical assembly',
        paragraphs: [
          'I designed rack-and-pinion parts in SolidWorks and machined the aluminum frame. I worked on reducing backlash and keeping the gantry from binding.',
        ],
        media: [],
      },
      {
        title: 'Software implementation',
        paragraphs: [
          'I wrote C++ for the VEX IQ controller to read player input, calibrate sensors, validate moves and track each player’s time.',
        ],
        media: [],
      },
    ],
    summary:
      'I helped build a gantry that moves chess pieces and wrote the C++ code to check each move.',
  },
  {
    id: 'games',
    title: 'Games',
    games,
    cover: 'assets/projects/games.webp',
    alt: 'A red tree against a dark field of static',
    summary:
      'I make games in Godot and Unreal Engine. One took first place at the University of Toronto game jam.',
  },
  {
    id: 'warg-designs',
    title: 'WARG Designs',
    sections: [],
    cover: 'assets/projects/warg.webp',
    alt: 'CAD model of a quadcopter with landing skids',
    summary:
      'I designed landing gear parts and a speed controller enclosure for Waterloo Aerial Robotics Group.',
  },
  {
    id: 'speaker-challenge',
    title: 'Speaker Challenge',
    sections: [],
    cover: 'assets/projects/speaker.webp',
    alt: 'A handmade cardboard speaker with a grinning face and long eyebrows',
    summary: 'I built a cardboard speaker and gave it a grin and a pair of oversized eyebrows.',
  },
  {
    id: 'music-playing-controller',
    title: 'Music Playing Controller',
    sections: [],
    cover: 'assets/projects/music.webp',
    alt: 'A dual-joystick controller with a small display and exposed breadboard wiring',
    summary: 'I wired up two joysticks and a small display to make a controller for playing music.',
  },
  {
    id: '6-dof-robotic-arm',
    title: '6 DOF Robotic Arm',
    locked: true,
    summary:
      'I’m building a six-axis arm that follows my movements using a sensor glove or a second arm.',
  },
];
