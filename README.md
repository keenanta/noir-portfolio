# Noir Portfolio by KVLAR with Swarm Rebuild
 
A dark, editorial portfolio website with a red accent. When the page opens, a swarm of animated cursors draws Figma-style selection boxes around every block and builds the whole page while it scrolls down by itself.
 
Built with plain HTML, CSS and JavaScript. No framework and no build step.
 
## Features
 
- **Agent build intro.** Ten cursors with spring physics fly in, drag selection boxes over each block, and reveal its content (glitch title, text wipe, grayscale-to-red photo).
- **Auto-scroll tour.** The page pauses on the header first, then drifts down at a steady speed while the cursors build whatever enters the screen. It returns to the top when everything is built.
- **Status bar.** Shows agent count, a layer counter that climbs to 252, and the current mode, with **Skip** and **Replay** buttons.
- **Outlined hero title.** The giant "PORTFOLIO" text fits itself to the column width, whatever font is loaded.
- **Interactive flagship section.** Click a layer tab to read its details.
- **Project matrix.** Project cards are generated from a single config object.
- **Particle contact section.** A canvas of particles reacts to the pointer.
- **Smooth wheel scrolling** with [Lenis](https://github.com/darkroomengineering/lenis).
- **Responsive.** Works on desktop and phones.
- **Reduced motion.** Visitors who ask for reduced motion see the finished page without the tour.
 
## Tech stack
 
| Area | Tools |
| --- | --- |
| Markup and styles | HTML5, CSS3 (custom properties, grid, flexbox) |
| Logic | Vanilla JavaScript (ES2020) |
| Smooth scrolling | Lenis 1.1.20 (loaded from jsDelivr) |
| Fonts | Anton, Manrope, JetBrains Mono, Caveat (Google Fonts) |
| Effects | Canvas 2D (particles), requestAnimationFrame spring physics |
 
## Project structure
 
Adjust the paths below to match your repository.
 
```
.
├── index.php               # page markup (index.php if you serve it with PHP)
├── assets/
│   ├── css/                # styles
│   ├── js/
│   │   └── main.js         # CONFIG, agent tour, particles, smooth scroll
│   └── img/
│       └── profile.jpeg    # your photo
└── README.md
```
 
## Getting started
 
1. Clone the repository:
 
   ```bash
   git clone https://github.com/keenanta/noir-portfolio.git
   cd noir-portfolio
   ```
 
2. Open `index.php` in a browser, or serve the folder locally:
 
   ```bash
   # any static server works, for example:
   npx serve .
   # or
   python3 -m http.server 8000
   ```
 
3. Load order matters. Lenis must be loaded **before** `main.js`:
 
   ```html
   <script src="https://cdn.jsdelivr.net/npm/lenis@1.1.20/dist/lenis.min.js"></script>
   <script src="assets/js/index.js"></script>
   ```
 
4. In your CSS, keep `html { scroll-behavior: auto; }`. Lenis and the auto-scroll tour handle smoothness themselves.
 
## Customize
 
All content lives in the `CONFIG` object at the top of `main.js`:
 
| Key | What it controls |
| --- | --- |
| `name`, `brand`, `initials` | Name block, logo text, logo initials |
| `role`, `tag` | Role label and availability line |
| `email` | Contact email, also used by the copy button |
| `photo` | Path to your photo, for example `assets/img/profile.jpeg`. Leave empty to show a silhouette |
| `stats` | The three numbers under the intro text |
| `focus` | The three cards beside the photo |
| `kpis` | Numbers in the flagship project |
| `layers` | Tabs and details of the flagship project |
| `projects` | Cards in the project matrix |
 
For best results with the red duotone effect, use a photo with a light or plain background.
 
### Animation settings
 
These constants sit right below `CONFIG`:
 
| Constant | Default | Effect |
| --- | --- | --- |
| `STAGGER` | `50` | Delay in ms between cursors starting in the same batch |
| `HOLD` | `120` | How long a selection box lingers. It does not delay the next block |
| `HERO_PAUSE` | `3000` | Time in ms to stay on the header before scrolling starts |
| `SCROLL_SPEED` | `260` | Auto-scroll speed in px per second. Lower is slower |
| `RESPECT_REDUCED_MOTION` | `true` | Skip the tour for visitors who prefer reduced motion |
 
## Notes
 
- **Skip and Replay.** The bar at the bottom lets visitors skip the tour or watch it again.
- **Safety net.** If a browser refuses to scroll programmatically, the tour stops after about two seconds and shows the full page instead of leaving it half built.
- **Reduced motion on phones.** Android's "Remove animations" and battery saver can turn on reduced motion. In that case the tour is skipped on purpose.
 
## Browser support
 
Current versions of Chrome, Edge, Firefox and Safari, on desktop and mobile.
 
## Credits
 
- [Lenis](https://github.com/darkroomengineering/lenis) by Darkroom Engineering (MIT)
- Fonts from [Google Fonts](https://fonts.google.com)
 
## Contact

- [KVLAR TEAM](https://kvlarteam.site) | Email : [kvlarteam@gmail.com](mailto:kvlarteam@gmail.com)
- Handryansyah Purba — Web Developer & UI/UX Designer | Email: [handryansyah1@gmail.com](mailto:handryansyah1@gmail.com)
