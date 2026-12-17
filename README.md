# Justin’s World

A static site for GitHub Pages. The four main sections share one scrollable page.
Each project has a shareable URL such as `project.html?project=robotic-arm`.

## Preview locally

Run `python3 -m http.server 3000 --bind 127.0.0.1` in the repository root and
visit `http://127.0.0.1:3000/`. No package installation or build step is needed.

## Start screen and navigation

Open the root URL for the CRT intro. Press Enter or click the Enter button
to start. Section links like `index.html#projects` skip the intro. Open the
three-line menu in the upper right to replay the intro, toggle sound effects,
or reduce motion. The same menu contains section links on small screens.

Sound starts off. The site respects the system reduced-motion preference by
default. The reveal and project transitions use native browser animation
features. Browsers without scroll timelines or cross-document view transitions
display the same content with ordinary scrolling and links.

## Personalize before publishing

The biography, location, employment, education, and projects are samples.

1. Edit `profile` in [content.js](content.js). Replace the example email and
   LinkedIn homepage with your contact details and check the GitHub link.
2. Replace the entries in `experience`. Both the timeline and printable résumé
   use these entries. To use a finished PDF instead, add it to `assets/` and
   set `profile.resume` to its relative path. Replace the sample résumé data
   even if using a PDF, since `resume.html` will still be accessible.
3. Edit `projects` in the same file. Their order controls the homepage sketches,
   cards, and next-project links. The first two also appear in the printable
   résumé. Give each project a unique, permanent ID. Supply an image path and
   descriptive alt text. Square images work best.
4. The planet in `assets/world.png` doubles as the logo and site icon.
   Edit the intro title in `index.html`, the CRT and animation styles in
   `startup.css`, and the moving signal in `startup.js`.

Use trusted content in `content.js` because the page templates render it as HTML.
Keep the quotes around strings and escape any matching quotes inside them.
Colors, typography, and responsive layouts live in `style.css`. The local
DM Sans, IBM Plex Mono, Press Start 2P, and VT323 fonts include their licenses
in `assets/fonts/`.

## Check the site

- Navigate to each section on a narrow and a wide screen.
- Cycle through the five sketches, open each case study, and follow the next
  project and all projects links.
- Verify the social links, contact email, and résumé link in Experience.
- Check print preview after editing the résumé.
