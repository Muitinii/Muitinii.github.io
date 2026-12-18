# Justin Tam’s engineering portfolio

This is a static site for GitHub Pages. It runs without a build step or external scripts.

Start a local server from the repository root.

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

Open [the portfolio](http://127.0.0.1:3000/) and press Enter.

## Navigation

- **About Me** shows Justin’s introduction. The envelope opens the contact message directly. The LinkedIn icon opens his profile in a new tab.
- **Projects** cycles through six covers. Hover or focus a cover to pause. Use the dots, a horizontal swipe or a horizontal trackpad gesture to choose one. Click a cover or the featured title, or press Enter to open the featured project page. Choose **All projects** or press Escape to return. The robotic arm stays on the shelf while it’s in progress.
- **Games** opens a two-by-two grid. Click or tap a cover, or focus a tile and use the arrow keys and Enter. Each game has a page with a **Next game** link. Choose **All games** or press Escape to return to the grid.
- **Experience** opens the TV. Choose an employer or press CH− or CH+ to read a role. Longer entries scroll inside the screen. **All roles** or Escape returns to the directory. **Skills** works from both the TV and the side menu. **Résumé** opens the original PDF in a new tab. The download arrow beside it saves a copy.
- **Contact** displays the summer 2027 co-op message. Select the address to open a mail app or use the copy control. Close the message or scroll up to return to the TV.

The side menu jumps to any section. Sound can be muted on the entry screen or in the header. System reduced motion settings turn off the transitions and automatic carousel movement.

## Editing the site

Edit [content.js](content.js) to change the introduction, contact links, skills, employers and project summaries. The contact message lives in [index.html](index.html).

The `projects` and `games` arrays determine the order of the covers. Keep each `id` stable so existing links keep working. Covers in [assets/projects](assets/projects/) and [assets/games](assets/games/) are square WebP recreations of the supplied images. You can replace them with original exports under the same filenames.

Set `locked: true` to show TV static and tape and exclude a project from navigation. To release it, remove the flag and add a `cover` path and descriptive `alt` text.

### Adding details and game previews

In [content.js](content.js), edit the `summary` for the short introduction. Add entries to that project or game’s `sections` array for longer text and media. The chess robot has two sections you can edit directly. On game pages, adding a summary or a section automatically replaces the coming-soon message.

For example, after saving a screenshot and video in `assets/games`, replace an empty `sections` array with the following and use your own filenames and descriptions.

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
- [Open The Time Drifter](project.html?project=games&game=the-time-drifter)
- [Open the skills screen](index.html#skills)
- [Open the contact message](index.html#contact)

Replace [Justin-Tam-Resume.pdf](assets/Justin-Tam-Resume.pdf) to update the résumé. The older [résumé URL](resume.html) forwards to this file. The PDF and the experience text are maintained separately.

## Code

- `startup.js` and `startup.css` draw the opening TV signal and animate the entrance.
- `site.js` renders the shared navigation, contact controls and project pages. It also generates the sound effects with Web Audio.
- `library.js` handles the carousel, screen changes and navigation history.
- `workshop.js` and `workshop.css` control the TV, gantry, skills screen and contact message.
- `style.css` and `transitions.css` define the responsive layout and cartridge transition.
- [assets/fonts](assets/fonts/) contains the locally hosted fonts and their licenses.
