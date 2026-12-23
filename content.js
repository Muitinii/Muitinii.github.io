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
    'As a kid, I loved sci-fi movies and robots. I wanted to know how the machines I saw on screen worked and how I could build one myself. Now I’m studying mechatronics engineering at the University of Waterloo and learning how to build robots from scratch. Outside of class, I make time for my other hobbies — photography, game development, and weightlifting. Have fun exploring my site, and feel free to reach out about anything!',
  linkedin: 'https://www.linkedin.com/in/justin-tam0',
  resume: 'assets/Justin-Tam-Resume.pdf',
  skills: [
    'Fusion 360',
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
    dates: 'Nov 2026 – Present',
    role: 'Mechanical Team Member',
    highlights: [
      'Designed landing gear components and an ESC enclosure using SolidWorks',
      'Produced engineering drawings incorporating GD&T, tolerances, and manufacturing specifications',
    ],
  },
  {
    company: 'BMW Group',
    location: 'Munich, Germany',
    dates: 'June 2025 – July 2025',
    role: 'Student Intern, Emerging Technologies',
    highlights: [
      'Designed and 3D printed robotic arm mounts, camera holders, dampers, and custom accessories using Fusion 360',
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
      'Developed web scraping macros to automatically import and parse real-time government job postings in Excel',
      'Analysed job market trends and competitors’ websites and presented recommendations for improving the platform',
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
      'CHROMA* is one of the games I’m most proud of. We made it in three days for the University of Toronto’s annual game jam and won first place! You can play it here, check out the instructions, and read about how we made it.',
    story: [
      'We took a lot of inspiration from Balatro, an award-winning roguelike. We wanted a retro arcade feel, and the theme of the game jam was colour. That gave us the idea of matching randomly chosen colours as closely as possible to earn the highest score.',
      'We went all in on bright colours and flashy ability effects for that extra hit of dopamine. With just two of us and three days to finish the game, we used Codex to help with the programming. We chose Godot because we find it easy to work in 2D, and we made the music ourselves. Have a go at it above!',
    ],
    sections: [
      {
        title: 'About the game',
        paragraphs: [
          'CHROMA* is a colour-matching arcade game. Each round gives you a random target colour. The closer your match, the higher your score.',
        ],
      },
      {
        title: 'How to play',
        steps: [
          'Look at the target colour and try to recreate it.',
          'Submit your match to see how close you got.',
          'Try to beat your score as the target colour changes.',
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
      'TLWLB stands for “The Light We Leave Behind.” A friend and I made it for a game jam at Queen’s University. The theme was “Chain Reactions.” Here’s a video preview of the gameplay and a little more about the game.',
    story: [
      'Our first idea was a horror game where you used LiDAR to navigate a forest. We slowly realised it wasn’t scary at all. So we turned it into a puzzle game where you connect three points on the map by setting off a chain reaction of light pulses.',
      'You plant trees to carry pulses of light from the origin tree into the darkness. Each pulse reveals nearby trees and lights up a path through the forest. Your goal is to find three ancient trees and connect them to the origin as quickly as possible.',
      'We wanted players to feel lost and afraid to wander too far into the dark. Hitting an obstacle or straying from the light ends your run. The game is a little messy and takes patience to figure out, but I think we captured that feeling.',
      'We built the game in Godot, an engine we both knew, and used Codex to help with the programming. We used open-source assets and made all the music and sound effects ourselves.',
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
    youtube: 'PLkU1Fre7rY',
    cover: 'assets/games/the-time-drifter.webp',
    alt: 'A pixel art runner with a purple scarf',
    summary:
      'The Time Drifter was one of the first games my friend and I made for a game jam. The theme of the University of Waterloo’s fall game jam was “Drift/Drifting,” which made us think of a character drifting through time while slaying enemies. We got a late start and both had tests to study for, so we made the game in a day. Here’s a preview and a little more about the game.',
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
    roblox: 'https://www.roblox.com/games/5638208610/Biome-Run',
    cover: 'assets/games/biome-run.webp',
    alt: 'Biome Run lettering over a pink and grey course',
    summary:
      'Biome Run was the first game I ever made. I was in Grade 8 during the COVID-19 pandemic and had a lot of time on my hands, so I decided to try making a game on Roblox. I can see the rough edges now, but back then it was my pride and joy. Building it sparked my interest in game development. You’ll find more details here and a link to play it on Roblox at the bottom of the page.',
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
    youtube: '3L5B-4VApYg',
    cover: 'assets/games/prairie-jumper.webp',
    alt: 'An orange pixel fox on a grassy platform',
    summary:
      'This was the first game I ever made in Unreal Engine. Since I was new to the engine, 2D seemed like the easier option for learning the basics. Prairie Jumper is a 2D platformer inspired by Mario. As the name suggests, a fox jumps around the grasslands and eventually clears all the levels. Here’s a gameplay preview and a little more about the game.',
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
    intro:
      'For our first-year mechatronics project, we had to build a system that used multiple sensors to perform a sequence of actions. We were limited to VEX components and C++, so our team decided to build a chess-playing robot that players could operate with a VEX controller.',
    summary:
      'We built a chess-playing robot with VEX IQ components and C++. We modelled parts in SolidWorks and 3D printed them to keep the gantry moving smoothly.',
  },
  {
    id: 'games',
    title: 'Games',
    games,
    cover: 'assets/projects/games.webp',
    alt: 'A red tree against a dark field of static',
    summary: 'I make games occasionally. Check them out here!',
    intro:
      'Game development has been a hobby of mine for years. Biome Run, Prairie Jumper, and The Time Drifter were some of my early experiments. After I started at Waterloo, a friend and I made CHROMA* and TLWLB together. Both games are available on itch.io. Click a game on the right for more details!',
  },
  {
    id: 'warg-designs',
    title: 'WARG Designs',
    intro:
      'These are some of the components I modelled in SolidWorks for Waterloo’s WARG design team. Separate the parts and rotate each assembly to see how everything fits together.',
    descriptions: {
      landingGear:
        'I designed the landing gear for an early version of WARG’s competition drone. A two-piece clamp grips the drone’s frame, and an angled joint connects the tube to the skid. I deliberately made the connector weaker than the surrounding parts so it would break first in a hard crash.',
      escCase:
        'This two-piece enclosure holds the electronic speed controller (ESC) securely while allowing air to flow around it. The base supports the board, and the space between the two halves leaves room for wiring.',
    },
    sections: [],
    cover: 'assets/projects/warg.webp',
    alt: 'CAD model of a quadcopter with landing skids',
    summary: 'Some of my CAD designs for WARG, including landing gear and an ESC case.',
  },
  {
    id: 'speaker-challenge',
    title: 'Speaker Challenge',
    instrument: 'speaker',
    intro:
      'In my first term at Waterloo, three classmates and I were challenged to build the loudest speaker we could with a single sheet of cardboard. We planned how to use every inch, whether to make the speaker louder or just to give it some personality.',
    sections: [
      {
        title: 'How can sound be amplified with a sheet of cardboard?',
        paragraphs: [
          'We knew very little about acoustics going in. One of the first things we learned was that when a speaker cone pushes air forward, it pulls air in behind it. If the sound waves from the front and back meet, they can partially cancel each other out. That’s called destructive interference.',
          'We built a box behind the speaker to keep those waves apart. In front, we used a flared horn to direct sound towards the listener, with the speaker mounted at the narrow end.',
          'We had one square sheet of cardboard, so we planned the cuts for the square base and the triangular horn panels together. That let us make the box as large as possible while still giving the horn a wide, square opening. We used the scraps to give the speaker its eyebrows and grin, meeting the aesthetics requirement with almost no cardboard left over.',
        ],
      },
    ],
    cover: 'assets/projects/speaker.webp',
    alt: 'A handmade cardboard speaker with a grinning face and long eyebrows',
    summary:
      'We had one day and a limited supply of cardboard to make the loudest speaker we could.',
  },
  {
    id: 'music-playing-controller',
    title: 'Music Playing Controller',
    instrument: 'music',
    sections: [
      {
        title: 'A funky instrument with two joysticks',
        paragraphs: [
          'After playing on the Nintendo Switch with my cousin that week, I wanted to build a controller of my own. I thought it would be fun to use the joysticks to make music. I built the circuit around an Arduino Uno and laser-cut a cardboard case to hold the wiring.',
          'When I designed the first case, I didn’t leave enough room for the wiring, so wires kept coming loose from the breadboard. For the final version, I taped the wires in place and made a bigger case that was still comfortable to hold.',
        ],
      },
    ],
    cover: 'assets/projects/music.webp',
    alt: 'A dual-joystick controller with a small display and exposed breadboard wiring',
    summary:
      'For a high school physics project, we had to make the most creative instrument we could think of. I built a synthesizer shaped like a game controller.',
  },
  {
    id: '6-dof-robotic-arm',
    title: '6 DOF Robotic Arm',
    locked: true,
    summary: 'Working towards automating a robotic arm through teleoperation.',
  },
];
