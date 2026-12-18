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
    itch: 'https://muitini.itch.io/chroma',
    itchUpload: '20268646',
    title: 'CHROMA*',
    cover: 'assets/games/chroma.webp',
    alt: 'Rainbow pixel lettering on a black background',
    summary: 'Add description',
    sections: [],
  },
  {
    id: 'tlwlb',
    itch: 'https://muitini.itch.io/the-light-we-leave-behind',
    youtube: 'LBY_pGkZLAI',
    title: 'TLWLB',
    cover: 'assets/games/tlwlb.webp',
    alt: 'A red tree emerging from TV static',
    summary: 'Add description',
    sections: [],
  },
  {
    id: 'the-time-drifter',
    title: 'The Time Drifter',
    cover: 'assets/games/the-time-drifter.webp',
    alt: 'A pixel art runner with a purple scarf',
    summary: 'Add description',
    sections: [],
  },
  {
    id: 'biome-run',
    title: 'Biome Run',
    cover: 'assets/games/biome-run.webp',
    alt: 'Biome Run lettering over a pink and gray course',
    summary: 'Add description',
    sections: [],
  },
  {
    id: 'prairie-jumper',
    title: 'Prairie Jumper',
    cover: 'assets/games/prairie-jumper.webp',
    alt: 'An orange pixel fox on a grassy platform',
    summary: 'Add description',
    sections: [],
  },
  {
    id: 'azile',
    title: 'Azile',
    locked: true,
    summary: 'Add description',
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
        media: [
          {
            title: 'Printing the frame connectors',
            alt: 'Slicer preview of corner connectors and mounting blocks on a single build plate',
            caption:
              'I modelled the corner connectors and mounting blocks in SolidWorks to fit the aluminum rails, then arranged them on one build plate.',
          },
          {
            title: 'Building the frame',
            alt: 'Aluminum rails and short uprights joined by black 3D-printed corners',
            caption:
              'I used the printed corners to join the aluminum rails. Short uprights hold the top frame high enough for the gripper to clear the chess pieces.',
          },
          {
            title: 'Assembling the gripper',
            alt: 'Handheld gripper with two tapered jaws, white contact pads and a vertical toothed rack',
            caption:
              'The jaws need to fit between neighbouring pieces. I added a pad to each jaw to keep the piece from slipping as the gripper lifts it.',
          },
          {
            title: 'Mounting the carriage',
            alt: 'Gripper and motor assembly suspended from two perpendicular guide rods above a red and cream chessboard',
            caption:
              'I mounted the gripper where the two guide rods cross. One axis lines it up with a file on the board and the other sets the rank.',
          },
          {
            title: 'Fitting the chessboard',
            alt: 'Overhead view of a chessboard with gold and silver pieces inside the gantry frame',
            caption:
              'I centred the board inside the frame so the gantry could reach all 64 squares and still have room at the edges to set down captured pieces.',
          },
        ],
      },
      {
        title: 'Software implementation',
        paragraphs: ['Add description'],
        media: [],
      },
    ],
    summary:
      'Created a chess-playing robot with VEX IQ components and C++. Created and 3D printed SolidWorks designs for smooth gantry movement.',
  },
  {
    id: 'games',
    title: 'Games',
    games,
    cover: 'assets/projects/games.webp',
    alt: 'A red tree against a dark field of static',
    summary: 'I make games occasionally. Check them out here!',
  },
  {
    id: 'warg-designs',
    title: 'WARG Designs',
    descriptions: {
      landingGear:
        'I designed the landing gear in SolidWorks. The clamp connects the vertical tube to the drone frame, and a T-joint holds the horizontal skid.',
      escCase:
        'I designed this two-piece case around the electronic speed controller (ESC). The openings in the cover leave space for the components on the board.',
    },
    sections: [],
    cover: 'assets/projects/warg.webp',
    alt: 'CAD model of a quadcopter with landing skids',
    summary: 'Some of the CAD designs I created for WARG, including a landing gear and ESC case.',
  },
  {
    id: 'speaker-challenge',
    title: 'Speaker Challenge',
    sections: [],
    cover: 'assets/projects/speaker.webp',
    alt: 'A handmade cardboard speaker with a grinning face and long eyebrows',
    summary: 'Challenged to create the loudest speaker using Arduino components and cardboard.',
  },
  {
    id: 'music-playing-controller',
    title: 'Music Playing Controller',
    sections: [],
    cover: 'assets/projects/music.webp',
    alt: 'A dual-joystick controller with a small display and exposed breadboard wiring',
    summary: 'An earlier project using Arduino and joysticks to create music.',
  },
  {
    id: '6-dof-robotic-arm',
    title: '6 DOF Robotic Arm',
    locked: true,
    summary: 'Working towards automating a robotic arm through teleoperation.',
  },
];
