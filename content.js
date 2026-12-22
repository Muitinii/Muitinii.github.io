const profile = {
  firstName: 'Justin',
  lastName: 'Tam',
  role: '1A Mechatronics Engineering Student @ University of Waterloo',
  intro:
    'I like building things and tinkering with physical systems, including mechanical systems, embedded software, and 3D printing.',
  email: 'tam.justin23@gmail.com',
  discord: 'muitini',
  instagram: 'https://www.instagram.com/just.in120507/',
  portrait: '',
  about:
    'I study mechatronics at the University of Waterloo. I’ve built a robot that moves chess pieces and turned a pair of joysticks into a synthesizer. When I’m away from the workbench, I like making games with friends.',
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
    summary:
      "This is one of the games I am most proud of. It was made in 3 days for the University of Toronto's annual game jam where we won first place! Here is a playable view of the game as well as some details on how to play and how it was made.",
    story: [
      'This game was heavily inspired by Balatro, an award-winning roguelike that many people enjoy. We decided to go for a retro arcade feel, and since the theme of the game jam was color, we decided to make a game where you try to match random colors as closely as possible to earn the highest score.',
      'Going for maximal dopamine hits, bright colors and ability effects were added. Of course, it is impossible for two people to create it all from scratch, so codex was used in assistance. The entire project was developed in Godot since it is the easiest for 2D implementation, and music was made by us. Have a go at it above!',
    ],
    sections: [
      {
        title: 'About the game',
        paragraphs: [
          'CHROMA* is a color-matching arcade game. Each round gives you a random target color. The closer your match, the higher your score.',
        ],
      },
      {
        title: 'How to play',
        steps: [
          'Look at the target color and try to recreate it.',
          'Submit your match to see how close you got.',
          'Try to beat your score as the target color changes.',
        ],
      },
    ],
  },
  {
    id: 'tlwlb',
    itch: 'https://muitini.itch.io/the-light-we-leave-behind',
    youtube: 'LBY_pGkZLAI',
    title: 'TLWLB',
    cover: 'assets/games/tlwlb.webp',
    alt: 'A red tree emerging from TV static',
    summary:
      'TLWLB stands for "The Light We Leave Behind." This project was made for Queens University\'s game jam with one of my friends, where the theme was "Chain Reactions".  Here is a video preview of the gameplay as well as more details about the game.',
    story: [
      'Originally starting as a horror game idea of moving through a forest through lidar sensing, we slowly realised that the game was not scary at all. We then pivoted to a puzzle game where the player has to connect to three different points on the map through a chain reactions of pulses.',
      "The player places down trees to transport pulses from an origin tree into the darkness, where natural trees can be detected and light a path through the darkness. The player's goal is to eventually find and connect three ancient trees to the origin in the quickest time possible.",
      "Our goal in this game was to make the player feel lost and scared to wander in the dark, as obstacles and the dark will end the player's run. Although the game is messy and takes patience to understand, I feel like it was still a success in achieving our design.",
      'The programming is also assisted by codex and the game was created in Godot, an engine we are familiar with. Assets were open source and all music and sounds were made by us.',
    ],
    sections: [
      {
        title: 'About the game',
        paragraphs: [
          'The Light We Leave Behind is a puzzle game set in a dark forest. Pulses of light pass from tree to tree, revealing the path to three ancient trees.',
        ],
      },
      {
        title: 'How to play',
        steps: [
          'Start at the origin tree and follow its pulse.',
          'Place trees to carry the pulse farther into the forest and reveal nearby trees.',
          'Avoid obstacles and stay in the light. Connect all three ancient trees to the origin as quickly as you can.',
        ],
      },
    ],
  },
  {
    id: 'the-time-drifter',
    title: 'The Time Drifter',
    cover: 'assets/games/the-time-drifter.webp',
    alt: 'A pixel art runner with a purple scarf',
    summary:
      'The Time Drifter is one of the first entries me and my friend made for a game jam. This game was made for University of Waterloo\'s fall game jam, where the theme was "Drift/Drifting". We thought about a character drifting through time while slaying enemies, so this was the result. Since we started late, this game was made within a day (As we both had tests to prepare for). Here is a preview of the game as well as more details.',
    sections: [
      {
        title: 'The traveller',
        paragraphs: [
          'My favourite detail is the long purple scarf. It gives the character a clear silhouette and makes the direction of travel easy to read, even at a tiny scale.',
        ],
      },
    ],
  },
  {
    id: 'biome-run',
    title: 'Biome Run',
    cover: 'assets/games/biome-run.webp',
    alt: 'Biome Run lettering over a pink and gray course',
    summary: 'A running game about finding a rhythm as the scenery and terrain change around you.',
    sections: [
      {
        title: 'Reading the course',
        paragraphs: [
          'I wanted each area to feel different at a glance. Big shifts in colour help separate the path ahead from the scenery as you run.',
        ],
      },
    ],
  },
  {
    id: 'prairie-jumper',
    title: 'Prairie Jumper',
    cover: 'assets/games/prairie-jumper.webp',
    alt: 'An orange pixel fox on a grassy platform',
    summary: 'A little platformer about a fox hopping across the prairie.',
    sections: [
      {
        title: 'Making the jump',
        paragraphs: [
          'The fox takes up just a few pixels. I used the bright orange coat and white tail tip to make it easy to follow against the green platforms, especially in midair.',
        ],
      },
    ],
  },
  {
    id: 'azile',
    title: 'Azile',
    locked: true,
    summary: 'A game I’m still working on. I’ll share more once there’s a build to play.',
    sections: [],
  },
];

function applyGuide(id, sections) {
  const game = games.find((item) => item.id === id);
  const [overview, instructions] = game.sections;
  if (sections[0].title === instructions.title) sections.unshift(overview);
  if (!sections.some((section) => section.title === instructions.title))
    sections.push(instructions);
  game.sections = sections;
}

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
        paragraphs: [
          'Both players choose their own moves. White moves by hand. For Black, I give the gantry a starting square and a destination, like d7 and d5.',
          'My C++ code maps each file and rank to a position on the two axes. For a capture, the gripper has to clear the destination first. It takes the captured piece off the board, returns for the black piece and sets it down on the empty square.',
        ],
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
    intro:
      'Over the years, game development has always been a hobby of mine. Some of my earlier games include Biome Run, Prairie Jumper, and The Time Drifter, all being experimental little projects of mine. After going to Waterloo, me and my friend decided to make two games together, being CHROMA* and TLWLB, both available on itch.io. Click each on the right for more details!',
  },
  {
    id: 'warg-designs',
    title: 'WARG Designs',
    intro:
      "These are some of the components modelled in SolidWorks for Waterloo's WARG design team. Separate and rotate to look from different perspectives.",
    descriptions: {
      landingGear:
        "I designed a landing gear for a draft competition drone in Waterloo's WARG design team. Two halves of a clamp hold against the drone's frame while a slanted design connects the tube to the skid. The connecting component between is weaker to ensure it would break on a hard crash.",
      escCase:
        'This two piece enclosure is made to securely hold the electronic speed controller while allowing air flow. The base supports the board, and extra room in between allows for easy wiring.',
    },
    sections: [],
    cover: 'assets/projects/warg.webp',
    alt: 'CAD model of a quadcopter with landing skids',
    summary: 'Some of the CAD designs I created for WARG, including a landing gear and ESC case.',
  },
  {
    id: 'speaker-challenge',
    title: 'Speaker Challenge',
    instrument: 'speaker',
    intro:
      'In my first term at Waterloo, me and three others were tasked to create the loudest speaker possible with a limited amount of cardboard. With this in mind, we planned meticulously how to use every inch of cardboard, whether it is to make the speaker louder or simply give it some personality.',
    sections: [
      {
        title: 'One day and a little cardboard',
        paragraphs: [
          'The cardboard had to do two jobs. I needed a base to hold the speaker and enough material left over to make the opening wider at the top. The folds let me flare out the sides without adding another layer.',
          'I cut the eyebrows and grin out of the scraps. Try the speaker above to hear a few test tones. The waves follow the notes, and the volume depends on your device.',
        ],
      },
    ],
    cover: 'assets/projects/speaker.webp',
    alt: 'A handmade cardboard speaker with a grinning face and long eyebrows',
    summary: 'We had one day and a limited supply of cardboard to make the loudest speaker we could.',
  },
  {
    id: 'music-playing-controller',
    title: 'Music Playing Controller',
    instrument: 'music',
    sections: [
      {
        title: 'Playing with two thumbs',
        paragraphs: [
          'I wanted to play a melody with the same grip I’d use for a game controller. I mounted two joysticks in cardboard, with a display between them so I could check the note before playing it.',
          'The Arduino reads both sticks. My left thumb picks the octave. My right thumb selects a note and presses down to play it. Try holding a C and going up one octave. You’ll hear the pitch rise and see the frequency double on the display.',
        ],
      },
    ],
    cover: 'assets/projects/music.webp',
    alt: 'A dual-joystick controller with a small display and exposed breadboard wiring',
    summary:
      'In high school, we were tasked to make the most creative instrument for a physics project. I created a gaming controller that could act as a synthesizer.',
  },
  {
    id: '6-dof-robotic-arm',
    title: '6 DOF Robotic Arm',
    locked: true,
    summary: 'Working towards automating a robotic arm through teleoperation.',
  },
];
