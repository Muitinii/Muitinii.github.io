const profile = {
  firstName: 'Justin',
  lastName: 'Tam',
  role: '1A Mechatronics Engineering Student @ University of Waterloo',
  intro:
    'I like building things and tinkering with physical systems, including mechanical systems, embedded software, and 3D printing.',
  email: 'tam.justin23@gmail.com',
  discord: 'muitini',
  instagram: 'https://www.instagram.com/just.in120507/',
  portrait: 'assets/justin-tam.jpg',
  about:
    'As a kid, I loved sci-fi movies and robots. I wanted to know how the machines I saw on screen worked and how I could build one myself. Now I’m studying mechatronics engineering at the University of Waterloo and learning how to build robots from scratch. Outside of class, I make time for my other hobbies — photography, game development, and weightlifting. Have fun exploring my site, and feel free to reach out about anything!',
  linkedin: 'https://www.linkedin.com/in/justin-tam0',
  resume: 'assets/Justin-Tam-Resume.pdf?v=2',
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
    story: [
      'In this game, I attempted to mix 2D characters into a 3D landscape, which gives off this effect most games don’t have. All assets were from itch.io, and I made the music. Since the game development was quite rushed, we didn’t end up polishing the game nor create more complicated maps for the player to explore. The character has two skills: Speeding up himself and his slashes, or slowing down the environment. The player has to utilise these mechanics to survive and defeat all the enemies, before moving on to the next level.',
    ],
    sections: [
      {
        title: 'Building the drifter in Unreal Engine',
        paragraphs: [
          'I think the easiest way to picture how we made this game is to imagine putting a little paper cutout of the character in a 3D world. If you look on the left, there’s a capsule for collision, a camera to follow him and a separate hitbox for his attacks. The part you actually see is the little guy with the purple scarf on the right.',
          'Everything in the middle is part of his Blueprint. We used Unreal’s visual scripting system to program the character. Starting at one of the red blocks, you can follow the white lines to see what happens in order. The coloured wires carry information from one block to another.',
        ],
        screenshot: {
          image: 'assets/games/the-time-drifter/player-blueprint.png',
          width: 2515,
          height: 1465,
          alt: 'The player’s Event Graph with the character components on the left and the idle sprite on the right',
          closeups: [[8, 1072, 368, 389]],
          heading: 'Two ways to mess with time',
          notes: [
            'Say I’m surrounded and one of the enemies is already swinging at me. Slowing down my surroundings gives me a little more time to get out of the way. If I’ve got an opening and want to get as many hits in as possible, I’d much rather speed myself up.',
            'We called that second ability Haste. If you look at the variables here, you’ll see two movement speeds and two attack cooldowns. The cooldown is how long you have to wait between slashes. Keeping the two settings separate meant we could make the character swing faster without also having him run halfway across the map.',
            'That’s also why we have both isAttacking and canAttack. I could be done swinging my sword and still have to wait a little longer before the game lets me swing again.',
          ],
        },
      },
      {
        title: 'Getting him to move',
        paragraphs: [
          'Here’s a closer look at the middle of that Blueprint. When the level starts, Event BeginPlay adds our input mapping, IMC_Player. This tells Unreal which controls go with which actions. We also hid the cursor and set the input mode to Game Only so you could get straight into playing.',
        ],
        screenshot: {
          image: 'assets/games/the-time-drifter/movement-input.png',
          width: 1414,
          height: 832,
          alt: 'The movement Blueprint connecting the input mapping, the X and Y outputs of IA_Move and the animation update on Event Tick',
          closeups: [[924, 258, 422, 316]],
          heading: 'Turning a flat character around',
          notes: [
            'Since our character is 2D, he still has to face either left or right even if you’re moving straight towards the camera. The tricky part is figuring out when to flip him around.',
            'When you move, IA_Move gives us two numbers, X and Y. Follow the green wires coming out of X and you’ll see two checks. An input below −0.1 tells us you’re going left and one above 0.1 tells us you’re going right. That little gap in the middle keeps a tiny sideways input from flipping the character around.',
            'Now imagine running towards an enemy and letting go of the controls. You’d look pretty funny standing still with your legs still going. At the bottom left, Event Tick calls Update Movement Animation every frame so we can switch between the running and idle animations as you move and stop.',
          ],
        },
      },
      {
        title: 'Seven sprites for one swing',
        paragraphs: [
          'If you count the pictures in the top row, there are actually eight. The first one on the left is the entire attack. The other seven are the individual images, or sprites, that make it up. We put them in order in what Unreal calls a Paper Flipbook. It works just like flipping through little drawings in the corner of a notebook.',
        ],
        screenshot: {
          image: 'assets/games/the-time-drifter/attack-flipbook.png',
          width: 1612,
          height: 639,
          alt: 'The 1stEnemyAttack1 Paper Flipbook beside seven sprites of a horned enemy swinging its blade',
          closeups: [
            [522, 96, 140, 138],
            [990, 96, 140, 138],
            [1302, 96, 140, 138],
          ],
          heading: 'When would you dodge?',
          notes: [
            'These are sprites 0, 3 and 5. From 0 to 3, the blade barely moves as the enemy pulls back. Just two frames later, there’s a huge white streak in front of him.',
            'I think the most important part of this animation is actually the little wind-up. If the first thing I saw was the blade already in my face, I’d have no clue when to get out of the way. Once you’ve fought a few of these guys, you start looking for that movement so you know when to slow time down.',
          ],
        },
      },
      {
        title: 'Did I hit him?',
        paragraphs: [
          'I can stand just out of reach of an enemy and swing at it as many times as I want. To figure out if I’ve actually hit anything, we gave the player a separate attack hitbox. It’s the area we check for an enemy when the player slashes.',
          'Here’s the Blueprint on the enemy’s end. Once the enemy takes damage, we have to check how much health it has left. A hit that takes away its last bit of health should look quite different from one that barely scratches it.',
        ],
        screenshot: {
          image: 'assets/games/the-time-drifter/enemy-blueprint.png',
          width: 2079,
          height: 1003,
          alt: 'The enemy Blueprint with branching event logic and the idle, run, death and hurt animations on the right',
          closeups: [[1522, 651, 339, 341]],
          heading: 'A little shortcut we took',
          notes: [
            'If you look closely, we used the same flipbook for both the idle and run animations. We had a day to make the game and, as you can probably tell, giving this guy a proper run was a little lower on the priority list.',
            'We did give him separate animations for getting hurt and dying. When he flinches, I know my swing connected and I should probably get ready for another one. When he falls over, I can move on to the next enemy.',
          ],
        },
      },
      {
        title: 'Putting the levels together',
        paragraphs: [
          'Here’s what our project looked like by the end of the jam. We had separate folders for the Blueprints, controls, menus, music and sprites. We even made a folder called Levels. I’ll let you figure out where we ended up putting all our levels.',
          'In Unreal, a level is a map you can open and play on its own. You can see our three main maps and the boss level here. Even the main menu and the screen you get after beating the game had their own maps, MainMenuLevel and WinLevel.',
        ],
        screenshot: {
          image: 'assets/games/the-time-drifter/levels.png',
          width: 2488,
          height: 636,
          alt: 'The TimeDrift content browser showing the numbered maps, boss, main menu and win levels beside the project folders',
          closeups: [
            [1453, 107, 152, 251],
            [1921, 107, 152, 251],
          ],
          heading: 'Which one is Level 2?',
          notes: [
            'Somehow we ended up with both Level2 and ActualLevel2. If I opened this project again tomorrow, I’d probably still open the wrong one first.',
            'If we had another day, I’d love to play around with the 3D side of things a little more. I think it would be cool to have enemies coming down a hill towards you while you fight the ones at the bottom. Do you slow everyone down to keep the two groups apart or speed up your slashes and try to finish off the first group before the rest get there?',
          ],
        },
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
    galleryIntro:
      'The game is very simple. Jump through 7 levels of obstacles and reach the end. Since Roblox was such a big game back then, this game managed to garner 1000 plays over the years. Though it is not the most flattering game, it sure took time for me to learn LUA, basic 3D modelling, and how background music is made. Here are some screenshots of the game:',
    gallery: [
      {
        image: 'assets/games/biome-run/forest.webp',
        width: 1975,
        height: 1191,
        alt: 'Wooden platforms crossing the water towards a glowing pink portal in the forest',
      },
      {
        image: 'assets/games/biome-run/candy.webp',
        width: 1887,
        height: 1087,
        alt: 'A pink checkpoint surrounded by chocolate bars and ice cream cones',
      },
      {
        image: 'assets/games/biome-run/ocean.webp',
        width: 2292,
        height: 1599,
        alt: 'Looking down from a blue platform at the underwater course',
      },
      {
        image: 'assets/games/biome-run/lava.webp',
        width: 2295,
        height: 1599,
        alt: 'A red checkpoint facing a series of narrow brick platforms over lava',
      },
      {
        image: 'assets/games/biome-run/loading.webp',
        width: 949,
        height: 532,
        alt: 'The original Biome Run loading screen with the forest course in the background',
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
    story: [
      'When I started making Prairie Jumper, I figured the hardest part would be getting the fox to jump. I hadn’t given much thought to what happens when he comes back down. Land on a platform and you’re fine. Land on a cherry and you pick it up. Land on an eagle and you get to do the level all over again. Here’s how I put all of that together for my first game in Unreal Engine.',
    ],
    sections: [
      {
        title: 'A fox, a frog and an eagle',
        paragraphs: [
          'Here’s my entire Blueprints folder for Prairie Jumper. I used Unreal’s visual scripting system, which let me program the game by connecting different blocks together. The fox you control is BP_SpritePlayer. The frog even has its own Blueprint, BP_FrogNPC, just to warn you about falling off the map.',
        ],
        screenshot: {
          image: 'assets/games/prairie-jumper/blueprints.png',
          width: 1759,
          height: 466,
          alt: 'The Unreal Engine Content Browser with the player, enemies, collectibles, game mode and player data',
          closeups: [
            [432, 116, 182, 285],
            [621, 116, 182, 285],
          ],
          heading: 'One cherry was enough',
          notes: [
            'Say I wanted to put ten cherries along a platform. I could program what happens when the fox touches one cherry, then drag as many copies of it as I wanted into the level. If I changed my mind about how long it should take a cherry to disappear, I only had to change it once in BP_Cherry.',
            'You can see BP_EagleEnemy sitting right beside it. If you open up the two Blueprints, they actually start with the same event. Both need to know when the fox has touched them.',
          ],
        },
      },
      {
        title: 'Making the jump',
        paragraphs: [
          'This is the Blueprint for the little orange fox. The sprite is the part you see running around, while an invisible capsule around it is what actually lands on the platforms. I quite like the white tip on his tail. Even when the fox takes up a tiny part of the screen, it’s easy to tell which way he’s going.',
          'If you look on the left, the camera is attached to a spring arm. You can think of it as a selfie stick attached to the fox. As he moves across the map, the camera comes along with him.',
        ],
        screenshot: {
          image: 'assets/games/prairie-jumper/fox-player.png',
          width: 1669,
          height: 1354,
          alt: 'BP_SpritePlayer with the collision capsule, sprite, spring arm, camera and jump settings',
          closeups: [[1270, 657, 387, 127]],
          heading: 'You get one jump',
          notes: [
            'There are two numbers here that make quite a difference when you’re trying to clear a gap. Jump Max Count is set to 1, so you can’t double jump. Jump Max Hold Time is set to 0, so holding down the button won’t give you any extra height either.',
            'That leaves you with a pretty important decision on a long jump. How close can you get to the edge of the platform before you take off? Jump a little too early and you get a great view of the side of the next platform on your way down.',
          ],
        },
      },
      {
        title: 'Picking up a cherry',
        paragraphs: [
          'I think this is one of the easier Blueprints to follow. There’s a box around the cherry. As soon as something enters that box, the red block on the left, ActorBeginOverlap, starts the sequence. If the player isn’t already inside, the white line takes you to Cast To BP_SpritePlayer.',
          'That’s how I check that the thing that just touched the cherry was actually the fox. Otherwise, anything that could trigger the box could pick up a cherry for you.',
        ],
        screenshot: {
          image: 'assets/games/prairie-jumper/cherry-overlap.png',
          width: 1677,
          height: 1011,
          alt: 'The cherry’s overlap events, player check, delay and Set Hidden in Game node',
          closeups: [[777, 441, 285, 91, 1.65]],
          heading: 'The 0.3 seconds before it disappears',
          notes: [
            'Once I know it’s the fox, I set Player Overlapping to true. The game waits 0.3 seconds and then hides the cherry. The little check at the beginning keeps that same sequence from starting up again while you’re still in the box.',
            'The shorter row underneath runs when the fox leaves. All it does is check for the player again and untick Player Overlapping. The cherry itself stays hidden.',
          ],
        },
      },
      {
        title: 'Getting the eagle to flap its wings',
        paragraphs: [
          'There are nine things in this folder for what’s essentially one bird flapping its wings. The first four are the original images from Sunny Land. I turned each one into a sprite, which gave me the next four, and put them together in the last one, FB-eagle.',
        ],
        screenshot: {
          image: 'assets/games/prairie-jumper/eagle-flipbook.png',
          width: 2109,
          height: 387,
          alt: 'Four eagle textures, their matching sprites and the FB-eagle Paper Flipbook in Unreal',
          closeups: [
            [13, 105, 169, 169],
            [202, 105, 169, 169],
            [390, 105, 169, 169],
            [579, 105, 169, 169],
          ],
          heading: 'Four pictures, one animation',
          notes: [
            'If you follow the tips of the wings, they start above the eagle’s head and end up all the way down by its feet. Play these pictures one after another on a loop and you have a flying eagle.',
            'Unreal calls this a Paper Flipbook. My friend and I ended up using the same idea in The Time Drifter to put together seven pictures of a little demon swinging a massive sword.',
          ],
        },
      },
      {
        title: 'Running into the eagle',
        paragraphs: [
          'Remember the cherry? The first two blocks here should look pretty familiar. When the fox touches the eagle’s collision box, I check for BP_SpritePlayer again. Unfortunately for you, this time the very next block creates the “You Died” menu for Level 4.',
        ],
        screenshot: {
          image: 'assets/games/prairie-jumper/eagle-collision.png',
          width: 1758,
          height: 718,
          alt: 'The eagle’s Blueprint creating the Level 4 death menu, pausing the game and switching to menu input',
          closeups: [[684, 432, 197, 111, 2]],
          heading: 'How do you click Respawn?',
          notes: [
            'Putting the menu on your screen is only part of it. Up until this point you’ve been controlling a fox, and now you need a mouse cursor to click a button.',
            'Follow the white line to the right and you’ll see how I handled the switch. I added the menu to the screen, made the cursor visible, paused the game and passed control over to the menu using Set Input Mode UI Only.',
          ],
        },
      },
      {
        title: 'Making the main menu',
        paragraphs: [
          'It just occurred to me that I made a game called Prairie Jumper and the first thing you see is an ocean. I still quite like how the clouds and the water look behind the title, though.',
          'This is Unreal’s Widget Designer. I put the background image, the title and the two buttons on a canvas. The little list on the bottom left shows how everything you see in the middle fits together.',
        ],
        screenshot: {
          image: 'assets/games/prairie-jumper/main-menu.png',
          width: 1711,
          height: 1060,
          alt: 'Prairie Jumper’s title, Play Game and Quit buttons over a pixel art ocean in the Widget Designer',
          closeups: [[10, 663, 252, 205]],
          heading: 'What’s inside a button?',
          notes: [
            'If you look under PlayButton and QuitButton, each one has its own bit of text tucked underneath it. The blue rectangle is the button and the white lettering is another widget sitting inside it. That way I could move the button around the screen and the words would come along with it.',
          ],
        },
      },
      {
        title: 'Three ways to tell you that you died',
        paragraphs: [
          'Here’s the rest of the interface. PlayerUI is the little purple gem counter you see while you’re playing. There’s also a pause menu, a win screen and the frog’s very helpful piece of advice, “Don’t fall off ahead!”',
          'What I find funny looking back at this folder is that the first three menus look exactly the same. They are. I made a DeathMenu, a DeathMenu_Level3 and a DeathMenu_Level4.',
        ],
        screenshot: {
          image: 'assets/games/prairie-jumper/widgets.png',
          width: 1705,
          height: 414,
          alt: 'Three versions of the death menu alongside the frog dialogue, main menu, pause menu, gem counter and win screen',
          closeups: [
            [6, 110, 177, 282],
            [193, 110, 181, 282],
            [380, 110, 181, 282],
          ],
          heading: 'What I’d change now',
          notes: [
            'Having just explained how convenient it was to make one cherry and reuse it everywhere, I probably should’ve taken my own advice here.',
            'If I were to do this again, I’d make one death menu and have the Respawn button check which level you’re on and reload it. That way I could add as many maps as I wanted without having to make a fourth “You Died” screen.',
          ],
        },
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
    thumbnail: 'assets/projects/thumbs/chess.webp',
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
    thumbnail: 'assets/projects/thumbs/games.webp',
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
    thumbnail: 'assets/projects/thumbs/warg.webp',
    alt: 'CAD model of a quadcopter with landing skids',
    summary: 'Some of my CAD designs for WARG, including landing gear and an ESC case.',
  },
  {
    id: 'speaker-challenge',
    title: 'Speaker Challenge',
    instrument: 'speaker',
    intro:
      'In my first term at Waterloo, three classmates and I were challenged to build the loudest speaker we could with a single sheet of cardboard. We planned how to use every inch, whether to make the speaker louder or just to give it some personality.',
    sketches: [
      {
        heading: 'Brainstorming',
        image: 'assets/projects/speaker/brainstorming.png',
        width: 919,
        height: 1090,
        alt: 'Early horn shapes, a side view of the speaker and three possible folding patterns',
        notes: [
          'The two crosses at the bottom were my first attempt at drawing the horn and the box unfolded. I figured we could just cut them out, fold them up and stick them together. Then I tried fitting both of them onto a square sheet of cardboard.',
          'I wanted to make the opening of the horn as wide as possible. A horn is better at directing sound straight ahead when its opening is large compared to the wavelength of the sound. With the amount of cardboard we had, that meant we’d have more luck with the higher notes. The catch was that every inch we gave the horn had to come out of the box.',
        ],
      },
      {
        heading: 'Rough draft',
        image: 'assets/projects/speaker/rough-draft.png',
        width: 919,
        height: 1200,
        alt: 'Two cardboard layouts with calculations for the horn angle and a dimensioned side view',
        notes: [
          'My first thought was to make the box shallower. What I hadn’t considered was that the air trapped behind the cone acts like a spring. The less air there is, the harder it is for the cone to push back by the same amount.',
          'You can see where we landed in the little sketch on the right. We kept the box 3 inches wide and 3 inches deep. That gave us room for a 4½-inch-tall horn that gradually opened up from 3 inches across at the speaker to 5 inches at the top.',
        ],
      },
      {
        heading: 'Final cuts',
        image: 'assets/projects/speaker/rough-draft.png',
        width: 919,
        crop: [79, 471, 510, 439],
        alt: 'Final cutting plan with four tapered horn panels, a strip of box walls and the circular speaker cutout',
        notes: [
          'This is the layout we ended up cutting. I turned the four sides of the horn so their narrow ends met in the middle. That left a strip down the left side for the walls of the box and enough room along the bottom to cut out the hole for the speaker.',
          'Aesthetics were part of the marking scheme, so naturally we used the scraps to give our speaker a pair of eyebrows and a grin.',
        ],
      },
    ],
    sections: [
      {
        title: 'How can sound be amplified with a sheet of cardboard?',
        paragraphs: [
          'We knew very little about acoustics going in. One of the first things we learned was that when a speaker cone pushes air forward, it pulls air in behind it. If the sound waves from the front and back meet, they can partially cancel each other out. That’s called destructive interference.',
          'We built a box behind the speaker to keep those waves apart. On the front, we mounted the speaker at the narrow end of a horn. Think of cupping your hands around your mouth to yell to a friend across the room. We wanted to do the same thing with a piece of cardboard.',
        ],
      },
    ],
    cover: 'assets/projects/speaker.webp',
    thumbnail: 'assets/projects/thumbs/speaker.webp',
    alt: 'A handmade cardboard speaker with a grinning face and long eyebrows',
    summary:
      'We had one day and a limited supply of cardboard to make the loudest speaker we could.',
  },
  {
    id: 'music-playing-controller',
    title: 'Music Playing Controller',
    instrument: 'music',
    photos: [
      {
        image: 'assets/projects/controller/prototype.webp',
        width: 1600,
        height: 1200,
        alt: 'Jumper wires connecting the Arduino Uno to the controller electronics on a workbench',
      },
      {
        image: 'assets/projects/controller/breadboard.webp',
        width: 1200,
        height: 1600,
        alt: 'Close-up of the buzzers and colour-coded jumper wires on the breadboard',
      },
    ],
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
    thumbnail: 'assets/projects/thumbs/music.webp',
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
