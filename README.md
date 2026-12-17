# Justin Tam — Mechatronics Engineering

Justin Tam’s mechatronics portfolio is a static site for GitHub Pages.
Run `python3 -m http.server 3000 --bind 127.0.0.1` from this directory and
visit `http://127.0.0.1:3000/`. No package installation or build step is needed.

## Explore the portfolio

- Press Enter or tap the striped button on the TAM opening screen to reveal the introduction.
  The icons below the biography link to GitHub, LinkedIn and email.
- Scroll down to tune the CRT to Channel 02. A TAM cartridge appears
  while the project library comes into view. The covers drift left at one
  cover every nine seconds and pause when you point at one or focus it
  with the keyboard.
  Click any cover to read its case study. The dots and horizontal swipes
  move the row to a specific project. Enter opens the featured project
  when browsing the section. Scroll back up to tune to Channel 01 and
  return to **About Me**.
- Scroll again to pull back through the workshop window. The TV drops
  onto its stand and boots. Select a role on the screen,
  or use CH− and CH+ to change roles. **All roles** and Escape return to
  the list. The red button switches the TV off and on. **Résumé** opens
  the printable résumé. Scrolling up to Projects makes the gantry grip the
  TV and lift it clear before the covers reappear.
- Scroll down again to lift the TV and open **Get in touch**. Scroll back
  up or close the message to return to the same role.
- The three-line menu connects **About Me** to the introduction. Choosing
  **Projects** plays the cartridge loader, including from a case study.
  Choose **Contact** to go straight to the
  message. The same shortcut works from a case study or a direct link to
  `index.html#contact`. Scrolling up from the message brings the TV back.
- Sound effects start with the first interaction. Mute them on the opening
  screen or with the speaker button. The choice lasts for the browser session.
  System reduced motion disables the automatic carousel and skips animations.

Section links such as `index.html#projects` skip the intro. A project has both
a selection link such as `index.html#slot-terrain-rover` and a detail link
such as `project.html?project=terrain-rover`.

## Personalize before publishing

The biography, location, work history, education and projects are samples.
Edit the trusted HTML and text in [content.js](content.js).

1. Update `profile`, including the example email and LinkedIn destination.
   Check the GitHub link, education, skills and `profile.intro`. The older
   sample paragraphs in `profile.about` are unused.
2. Update `experience` for both the workshop and the résumé. To use an
   existing PDF, add it to `assets/` and change `profile.resume` to its path.
   Update the example data even then, since `resume.html` is directly accessible.
3. Edit `projects`. Keep IDs unique and stable. The array order sets the
   carousel order and next-project links. The first two projects also appear
   in the printable résumé.
4. Each project's `image` and `alt` describe its detail illustration.
   Its `cover` is a zero-based index into `assets/cartridges.webp`, a sheet
   of three columns and two rows. The first row shows the arm, rover and fan.
   The second shows the bike, plotter and a spare workshop illustration.

## Files

- `index.html`, `startup.css` and `startup.js` contain the intro.
- `library.js` controls the project carousel and scrolling between sections.
- `workshop.js` controls the TV, claw and contact message. The animation
  runs forward or backward from the current frame when a scroll changes
  the destination. `workshop.css` styles the TV and contact screen.
- `site.js` renders the profile, navigation, detail pages and résumé.
  It synthesizes all audio effects locally with the Web Audio API.
- `transitions.css` controls the CRT shutter, cartridge and progress bar.
- `assets/sunset.webp`, `sunset-mid.webp` and `sunset-tall.webp` frame the
  introduction for wide, square and narrow screens. `assets/grid.webp`
  provides the perspective grid for Projects.
- `assets/tam.svg` is the shared badge on the opening screen, header, menu,
  cartridge, TV and browser tab.
- `assets/stand.svg` is the illustrated TV stand and cutting mat.
- `style.css` defines the console layout, transitions and print styles.
- `assets/fonts/` contains the local fonts and their licenses. Oxanium
  is used for reading text, with Jersey 10, Press Start 2P and VT323 for
  headings and display elements.

## Check after editing

1. Try the full route with a wheel, keyboard and touch. Reverse direction
   during the claw pickup and check that the TV returns to the desk.
2. Open each project and check **All projects**, browser Back and
   **Next project**. Test the selection and detail links directly.
3. Check the menu, social links, copy email, audio, reduced motion and About me.
4. Read each role on a phone-sized screen, try the channel and power buttons
   and check the résumé print preview.
