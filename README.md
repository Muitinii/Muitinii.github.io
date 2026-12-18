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
- **Experience** opens the TV. Choose an employer or press CH− or CH+ to read a role. Longer entries scroll inside the screen. **All roles** or Escape returns to the directory. **Skills** works from both the TV and the side menu. **Résumé** opens the original PDF in a new tab. The download arrow beside it saves a copy.
- **Contact** displays the summer 2027 co-op message. Select the address to open a mail app or use the copy control. Close the message or scroll up to return to the TV.

The side menu jumps to any section. Sound can be muted on the entry screen or in the header. System reduced motion settings turn off the transitions and automatic carousel movement.

## Editing the site

Edit [content.js](content.js) to change the introduction, contact links, skills, employers and project summaries. The contact message lives in [index.html](index.html).

Project order follows the array in `content.js`. Each entry has a stable ID, a title, a summary and an image in [assets/projects](assets/projects/). Use square WebP covers and keep important details clear of the rounded corners. The five open projects currently use preview images recreated from inline references. Replace them with the original exports for exact photographic details.

Set `locked: true` to add the boards and tape and exclude a project from page navigation. To release it, remove the flag and add descriptive alt text.

- [Select the chess robot](index.html#slot-xy-gantry-chess-robot)
- [Open its project page](project.html?project=xy-gantry-chess-robot)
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
