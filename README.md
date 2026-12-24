# Justin Tam’s engineering portfolio

This is a static site for GitHub Pages. Serve the files directly over HTTP for local development. The project demos load on their own pages. The external players load on their own detail pages so they are ready to play sooner.

Start a local server from the repository root.

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

Open [the portfolio](http://127.0.0.1:3000/). Scroll down from the introduction to bring the project covers into view.

## Navigation

- **About Me** opens a short introduction on the homepage. The envelope takes you to the contact message. On both screens, the Discord icon copies the username, and Instagram and LinkedIn open in new tabs.
- **Projects** cycles through six covers. Use the arrows beside the dots or the left and right arrow keys to move one cover at a time. The dots, horizontal swipes and trackpad gestures also work. Hover over a cover or the controls, or focus them with the keyboard, to pause the automatic movement. Click a project tile to open its page. Press Enter to open the featured tile from the keyboard. Choose **All projects** or press Escape to return. The robotic arm stays on the shelf while it’s in progress.
- **Games** opens six covers in three columns on desktop and two on phones in portrait mode. Click or tap a cover, or focus a tile and use the arrow keys and Enter. Azile is marked in progress and cannot be opened. Choose **All games** or press Escape to return to the grid.
- **Experience** opens the TV. Choose an employer or press CH− or CH+ to read a role. Longer entries scroll inside the screen. **All roles** or Escape returns to the directory. **Skills** works from both the TV and the side menu. **Résumé** opens the original PDF in a new tab. The download arrow beside it saves a copy.
- **Contact** displays the summer 2027 co-op message. Select the address to open a mail app or use the copy control. Close the message or scroll up to return to the TV.

The header on each page includes LinkedIn, Instagram, Discord and the contact envelope beside the menu. The side menu jumps to any section. System reduced motion settings turn off the transitions and automatic carousel movement.

## Interactive projects

- [XY Gantry Chess Robot](project.html?project=xy-gantry-chess-robot) takes manual input for both sides. Move White directly, then enter Black’s move for the gantry. Choose a piece and a highlighted destination, use the arrow keys and Enter, or type coordinates such as `e2 e4` and press Enter. Escape cancels your selection. The carriage clears a captured piece before moving Black. The paths and timings are illustrative. [chess.js](assets/vendor/chess.LICENSE.txt) handles the rules.
- [WARG Designs](project.html?project=warg-designs) shows two assemblies converted from SolidWorks to GLB for [Three.js](assets/vendor/three.LICENSE.txt). Both use [Meshoptimizer](assets/vendor/meshoptimizer.LICENSE.txt) compression. Edit `intro` for the caption beneath the title and `descriptions` for each assembly in [content.js](content.js). The drone cover and `summary` appear in the project carousel. Drag or use the arrow keys to rotate, use plus and minus to zoom, and choose **Separate** or **Assemble** to move the parts. Press Home with the viewer focused to restore the initial view. The [model files](assets/models/) include a WebP preview for browsers without WebGL. The part names in [js/warg.js](js/warg.js) match the nodes in each GLB and control how they move apart.
- [Speaker Challenge](project.html?project=speaker-challenge) plays a short sequence of synthesised tones. Press the centre of the 2D speaker or use Space to start and stop. The animation illustrates the tones. It does not measure the prototype’s volume.
- [Music Playing Controller](project.html?project=music-playing-controller) uses the left joystick for the octave and the right for the note. Slide up or down or tap the triangles. Press the right stick to play, or hold it while changing the pitch. On a keyboard, use Left and Right for the octave, Up and Down for the note and Space to play. Drag the box horizontally to turn it over. The wiring is an illustration.
- [CHROMA*](project.html?project=games&game=chroma) opens the itch.io player inline. Select **Full screen** to expand it. [TLWLB](project.html?project=games&game=tlwlb) opens the YouTube playthrough. Direct links below each player stay available if a browser blocks embedded content. The Pages build imports the public descriptions, instructions and gallery screenshots from itch.io. Click a screenshot to enlarge it. Use the arrows to browse and Escape to close the viewer. It keeps the saved sections if itch.io is unavailable. Running the publishing workflow manually also checks for updated player IDs.

## Editing the site

Edit [content.js](content.js) to change the introduction, contact links, skills, employers and project summaries. Update the About Me paragraph in `profile.about` and set `profile.portrait` to an image path to replace the camera placeholder. The contact message lives in [index.html](index.html).

The `projects` and `games` arrays determine the order of the covers. Keep each `id` stable so existing links keep working. Covers in [assets/projects](assets/projects/) and [assets/games](assets/games/) are square WebP recreations of the supplied images. You can replace them with original exports under the same filenames.

Use `inProgress: true` to show TV static and tape while keeping a page accessible. Use `locked: true` for projects or games with no public page yet, like the robotic arm and Azile. To release either, remove the flag and add a `cover` path and descriptive `alt` text.

### Adding details and game previews

Find the project or game by title in [content.js](content.js). Each project’s `summary` appears on the carousel. Use `intro` for a longer introduction on its own page, as in Games and WARG Designs. Individual games use `summary` beneath the title.

Prairie Jumper and The Time Drifter use the `youtube` field for their gameplay previews. Set it to the video ID after `watch?v=` to update the embedded player and the **Watch on YouTube** link together.

[Prairie Jumper](assets/games/prairie-jumper/) and [The Time Drifter](assets/games/the-time-drifter/) have a `story` below the video. Their `sections` pair development notes with the Unreal Engine screenshots. A section with a `screenshot` moves the write-up below both columns. Each `closeups` entry is a rectangle in the original PNG, given as `[left, top, width, height]` in pixels. An optional fifth value sets the maximum magnification for small details. The page reuses the same image for the details and the full view.

[Biome Run](assets/games/biome-run/) uses a `gallery` array for large, uncaptioned screenshots above the Roblox link. Each entry provides an image path, its original width and height, and alternative text for screen readers.

CHROMA* and TLWLB each have a `story` array for the paragraphs below the player. In `sections`, use `paragraphs` for the local game description and `steps` for numbered instructions. These also serve as a fallback for the itch.io import. The `itch` URL appears beneath the game details and in the player controls. Biome Run uses `roblox` for the link below its details. Both types of links open in a new tab.

The Pages import saves the original screenshots under `public/assets/games/<game id>/` and lists them in the built copy of `content.js`. If itch.io is unavailable, the build tries to recover the last published gallery. For a local gallery, give the game a `screenshots` array of image paths in display order.

Keep the `instrument` fields on the controller and speaker entries to load their interactive demos. Add entries to any project or game’s `sections` array for longer text and media.

The chess robot write-up beneath the simulator lives in [js/gantry-report.js](js/gantry-report.js). The [photos, flowchart and C++ listing](assets/projects/gantry/) come from the team’s MTE 100/121 report. Select a figure to enlarge it. **View full VEX program** opens Appendix A with a function selector and a download link for `main.cpp`. The listing preserves the original code and comments with the PDF page numbers removed and the formatting restored.

To put photos or clips beside the introduction, add a `media` array next to `summary` on an individual project or game. The right column shows the demo, sections and media. Pages without demos, sections or media show an “Add description” placeholder. On phones the details stack below the summary. The Games menu uses that column for the six game tiles.

```js
media: [
  { image: 'assets/projects/assembly.webp', alt: 'The gantry mounted on its frame' },
  { video: 'assets/projects/demo.mp4', alt: 'Moving a chess piece' },
],
```

Use `sections` for images or videos that belong inside the text. Replace these example paths with your own files.

```js
sections: [
  {
    title: 'Gameplay',
    paragraphs: ['Describe the objective and how the controls work.'],
    media: [
      { image: 'assets/games/level.webp', alt: 'The first level' },
      { video: 'assets/games/preview.mp4', alt: 'Gameplay preview', caption: 'A full playthrough' },
    ],
  },
],
```

Omit `media` for text alone. Captions are optional.

### Local links

- [Select the chess robot](index.html#slot-xy-gantry-chess-robot)
- [Open its project page](project.html?project=xy-gantry-chess-robot)
- [Open the game grid](project.html?project=games)
- [Open Prairie Jumper](project.html?project=games&game=prairie-jumper)
- [Open The Time Drifter](project.html?project=games&game=the-time-drifter)
- [Open Biome Run](project.html?project=games&game=biome-run)
- [Play CHROMA*](project.html?project=games&game=chroma)
- [Watch the TLWLB walkthrough](project.html?project=games&game=tlwlb)
- [Inspect the WARG models](project.html?project=warg-designs)
- [Open the skills screen](index.html#skills)
- [Open the contact message](index.html#contact)

Replace [Justin-Tam-Resume.pdf](assets/Justin-Tam-Resume.pdf) with a public copy to update the résumé. Check the selectable text, links and metadata before committing. The older [résumé URL](resume.html) forwards to this file. The PDF and the experience text are maintained separately.

## Publishing safely

The repository and its history are public. Keep private documents and credentials outside the repository. Anyone can save the files used in the interactive demos, including the 3D models and the VEX program. Check that teammates have approved any shared work before adding it.

Only pushes to `main` and manual runs on `main` publish to GitHub Pages. The build collects the three HTML pages, site code and public assets. Only the deployment job can publish. A separate job compares the live files with the build and checks the site in Chrome.

The site loads its own code and fonts. The project page permits WebAssembly for the 3D models and embeds players from itch.io and YouTube. Keep external players in sandboxed frames and review any changes to the content security policies in the HTML files.

## Files

- `index.html` contains the four main screens. `project.html` hosts the detail pages and game grid.
- [js/site.js](js/site.js) sets up shared navigation and links.
- [js/portfolio.js](js/portfolio.js) handles the intro, contact controls and section changes.
- [js/carousel.js](js/carousel.js) moves the project covers. [js/project.js](js/project.js) renders individual projects and games.
- [js/warg.js](js/warg.js) handles the model controls. [js/warg-renderer.js](js/warg-renderer.js) draws the 3D views in a worker when the browser supports it and on the main thread otherwise.
- [js/instruments.js](js/instruments.js) manages the two sound demos. [js/sound.js](js/sound.js) creates Web Audio tones after a user action. [js/controller.js](js/controller.js), [js/speaker.js](js/speaker.js) and [js/circuits.js](js/circuits.js) draw the prototypes and handle the controls.
- [js/workshop.js](js/workshop.js) controls the TV, gantry, skills screen and contact window.
- [css](css/) contains the shared layout and styles for each screen.
- [assets/scenes](assets/scenes/) contains the pixel backgrounds. [assets/lakeside.svg](assets/lakeside.svg) draws the robot and dock.
- [assets/fonts](assets/fonts/) contains the local fonts and their licenses.
