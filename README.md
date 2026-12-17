# Justin’s World

Justin Tam’s mechatronics portfolio is a static site for GitHub Pages.
Run `python3 -m http.server 3000 --bind 127.0.0.1` from this directory and
visit `http://127.0.0.1:3000/`. No package installation or build step is needed.

## Explore the portfolio

- Press Enter on the CRT screen to open the welcome message. Scroll down,
  close the message or choose **Scroll to explore** to enter the project library.
- Scroll down through five project covers. Use the arrows, swipe sideways
  or select a neighboring cover to change the selection. Open the highlighted
  cover with a click, the **Open project** button or the A key.
- Scroll past the last project to enter the workshop. Expand each job to
  read about it. **View résumé** opens the printable résumé.
- Use the three-line menu for direct navigation, the About me panel,
  reduced motion and replay. The speaker button toggles sound effects.
  Sound starts off. Motion follows the system setting by default.

Section links such as `index.html#projects` skip the intro. A project has both
a selection link such as `index.html#slot-terrain-rover` and a detail link
such as `project.html?project=terrain-rover`.

## Personalize before publishing

The biography, location, work history, education and projects are samples.
Edit the trusted HTML and text in [content.js](content.js).

1. Update `profile`, including the example email and LinkedIn destination.
   Check the GitHub link, education, skills and About me story.
2. Update `experience` for both the workshop and the résumé. To use an
   existing PDF, add it to `assets/` and change `profile.resume` to its path.
   Update the example data even then, since `resume.html` is directly accessible.
3. Edit `projects`. Keep IDs unique and stable. The array order sets the
   scroll order and next-project links. The first two projects also appear
   in the printable résumé.
4. Each project's `image` and `alt` describe its detail illustration.
   Its `cover` is a zero-based index into `assets/cartridges.webp`, a sheet
   of three columns and two rows. The first row shows the arm, rover and fan.
   The second shows the bike, plotter and a spare workshop illustration.

## Files

- `index.html`, `startup.css` and `startup.js` contain the intro.
- `library.js` maps scroll positions and input to the selected project.
- `site.js` renders the profile, navigation, detail pages and résumé.
- `style.css` defines the console layout, transitions and print styles.
- `assets/fonts/` contains the local fonts and their licenses.

## Check after editing

1. Try the full route with a wheel, keyboard and touch. Scroll back from
   Experience and check that the last project is selected.
2. Open each project and check **All projects**, browser Back and
   **Next project**. Test the selection and detail links directly.
3. Check the menu, social links, audio, reduced motion and About me dialog.
4. Expand each job on a phone-sized screen, then check the résumé print preview.
