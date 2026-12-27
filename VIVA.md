# VIVA Guide — Aintinai: One State, Five Worlds

A pure **HTML5 + CSS3 + Vanilla JavaScript** Tamil Nadu travel vlog website inspired by the five classical Sangam landscapes (*Aintinai*): **Kurinji, Mullai, Marutham, Neithal, and Palai**.

---

## 1. 3-Minute Classroom Demo Script

1. **0:00 – 0:25 · Intro & Concept**  
   Refresh the page to show the self-drawing **SVG Kolam intro** (and point out the **Skip Intro** button). Explain the concept: *"One State, Five Worlds"*—each Sangam landscape gets its own sky palette, flower, diary entry, heritage, and local food.
2. **0:25 – 0:55 · Hero Controls**  
   Show the slow-zooming hero slideshow with drifting clouds. Drag the **Day-to-Night slider** to shift morning into starlit night. Toggle **தமிழ் / EN** headings and **Dark / Light** mode in the navbar. Click the **Audio (🔇)** button to briefly demonstrate the optional Web Audio tanpura-style drone (off by default).
3. **0:55 – 1:35 · Scrolling Worlds & Bus Route**  
   Scroll slowly through **Five Worlds**: point out how the ambient background sky shifts smoothly from Kurinji midnight blue → Mullai emerald (with fireflies!) → Marutham dawn gold → Neithal coral/teal (waves) → Palai sand/rust (blowing sand). Highlight the **small bus moving along the curved SVG path**. Click a **temple-arch photo** for the Lightbox, then click **Read Diary →** for the Detail Modal.
4. **1:35 – 2:15 · Interactive Tools**  
   - Click two pins on the **Tamil Nadu SVG Map**.
   - Click dishes on the **Banana-Leaf Food Explorer**.
   - Adjust the **Trip Planner** sliders and show the day-by-day plan with clearly *approximate* budget.
   - Quickly answer one or two questions in **"Which Thinai Are You?"**.
5. **2:15 – 2:45 · Passport, Postcard & Vlogs**  
   Show the **Postcard Maker** live canvas preview. Scroll to **Travel Passport**, click **Demo: Stamp All** (or stamp cards manually), and show the unlocked **Explorer Certificate** ready to download as PNG. Show an editable YouTube ID field in the **Vlogs** section.
6. **2:45 – 3:00 · Wrap-Up & Credits**  
   Mention the validated demo **Contact Form**, open the **Credits** table showing all **27 verified Wikimedia Commons CC-licensed photos**, and mention the site works **offline via double-click** and on **GitHub Pages** using only relative paths.

> **Bonus Tip:** Click **▶ Tour** in the top navbar for automatic guided scrolling during your presentation!

---

## 2. Feature-to-Code Map

| Feature | File(s) | Function / Section |
|---|---|---|
| Kolam self-drawing intro & Skip | `index.html`, `css/style.css`, `js/app.js` | `#kolam-intro`, `@keyframes drawKolam`, `initKolamIntro()` |
| Hero slideshow & Day-to-Night slider | `index.html`, `js/app.js` | `#hero-slides`, `#daynight-slider`, `initHero()` |
| Ambient sky shift on scroll | `css/style.css`, `js/app.js` | `:root` CSS variables, `window.__thinaiObserver` |
| Bus moving along curved SVG route | `index.html`, `js/app.js` | `#bus-route-path`, `getPointAtLength()`, `initScrollMagic()` |
| Five Thinai chapters & temple-arch cards | `js/data.js`, `js/app.js`, `css/style.css` | `THINAI_DATA`, `DESTINATIONS`, `.arch-frame`, `renderChapters()` |
| Search & Thinai filters | `index.html`, `js/app.js` | `#thinai-filters`, `#dest-search`, `initFiltersAndSearch()` |
| Fireflies, waves & blowing sand FX | `css/style.css`, `js/app.js` | `buildFxHtml()`, `.firefly`, `.sand-streak`, `.coast-shimmer` |
| Detail modal & Gallery lightbox | `index.html`, `js/app.js` | `openDetailModal()`, `openLightbox()`, keyboard handler |
| Interactive Tamil Nadu SVG map | `index.html`, `js/app.js` | `#map-pins`, `initMap()` |
| Banana-Leaf Food Explorer | `js/data.js`, `js/app.js`, `css/style.css` | `FOODS`, `.banana-leaf`, `initFoodExplorer()` |
| Trip Planner & approx. budget | `index.html`, `js/app.js` | `#planner-form`, `initTripPlanner()` |
| "Which Thinai Are You?" 5-Q quiz | `js/data.js`, `js/app.js` | `QUIZ_QUESTIONS`, `initQuiz()` |
| Postcard Maker (Canvas + PNG) | `index.html`, `js/app.js` | `#postcard-canvas`, `initPostcardMaker()` |
| Editable YouTube Vlog section | `js/data.js`, `js/app.js` | `DEFAULT_VLOGS`, `renderVlogs()` |
| Travel Passport & Canvas Certificate | `index.html`, `js/app.js` | `localStorage`, `collectStamp()`, `drawCertificate()` |
| Optional Web Audio ambient sound | `js/app.js` | `initAudio()` (AudioContext oscillators, off by default) |
| Presentation Mode auto-tour | `index.html`, `js/app.js` | `#tour-btn`, `#tour-hud`, `initPresentationTour()` |
| Dark/Light theme & EN/TA toggle | `css/style.css`, `js/app.js` | `data-theme`, `data-en`/`data-ta`, `initHeaderControls()` |
| Validated demo Contact Form | `index.html`, `js/app.js` | `#contact-form`, `initContactForm()` |
| Photo Credits (27 CC photos) | `js/data.js`, `index.html`, `js/app.js` | `CREDITS_DATA`, `renderCredits()` |
| Accessibility & Reduced Motion | `css/style.css`, `index.html` | `@media (prefers-reduced-motion: reduce)`, `:focus-visible`, ARIA |

---

## 3. 20 Viva Questions & Simple Answers

1. **What does *Aintinai* mean?**  
   *Aintinai* (ஐந்திணை) refers to the five classical Sangam poetic landscapes of Tamil Nadu: Kurinji (mountains), Mullai (forest), Marutham (farmland), Neithal (coast), and Palai (arid land).

2. **Why did you use only HTML, CSS, and Vanilla JS with no frameworks?**  
   The assignment requires zero frameworks or libraries. Pure web standards keep the site lightweight, fast, readable, and able to run offline by double-clicking `index.html`.

3. **How does the Kolam intro draw itself?**  
   Each SVG `<path>` has `stroke-dasharray` and `stroke-dashoffset` set to the path length. A CSS `@keyframes` animation smoothly transitions `stroke-dashoffset` to `0`, making the line draw itself.

4. **How does the website change sky colours as you scroll?**  
   An `IntersectionObserver` watches which Thinai chapter is currently in view and updates CSS custom properties (`--sky-top`, `--sky-bottom`, `--accent`, `--accent-2`, `--glow`) on `:root`. CSS transitions blend the colours smoothly.

5. **How does the bus move along the curved route?**  
   JavaScript calculates how far the user scrolled inside `#chapters`, then calls `routePath.getPointAtLength(distance)` on the SVG path to get exact `(x, y)` coordinates and updates the bus `<g>` element’s `transform`.

6. **How did you achieve the glassmorphism effect safely?**  
   Using translucent backgrounds (`rgba`), subtle borders, and `backdrop-filter: blur(14px)` wrapped inside `@supports` with a solid colour fallback so older browsers stay readable.

7. **What makes the image cards look inspired by temple architecture?**  
   The `.arch-frame` class uses elliptical `border-radius: 48% 48% 12px 12px / 28% 28% 12px 12px` to echo South Indian *gopuram* and archway silhouettes.

8. **How is user progress saved without a backend database?**  
   Collected Passport stamps, theme, language, traveler name, and custom YouTube IDs are stored in the browser’s `localStorage` as JSON.

9. **How is the downloadable Certificate generated?**  
   Using the HTML5 **Canvas 2D API** (`#cert-canvas`), JavaScript draws the gradient border, title, traveler’s name, and date, then exports it with `canvas.toDataURL('image/png')`.

10. **Why might Postcard download show a warning when opened via `file://`?**  
    Browsers treat local `file://` images as cross-origin for security, which can taint the canvas on export. Serving via GitHub Pages or a local HTTP server (like Live Server) avoids that restriction.

11. **How does the optional ambient sound work with zero MP3 files?**  
    It uses the built-in **Web Audio API** to generate three soft sine-wave oscillators tuned like a calm drone (130.8 Hz, 196 Hz, 261.6 Hz) routed through a low-volume `GainNode`. It starts OFF by default.

12. **How are the 27 photographs legally sourced?**  
    Every image was fetched via the **Wikimedia Commons API** with a descriptive `User-Agent`, filtered strictly to **CC0, CC BY, or CC BY-SA** licences, downloaded locally into `images/`, visually checked, and credited with author, licence, and source link.

13. **How do you make the site accessible?**  
    Semantic HTML5 tags (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`), one `<h1>`, descriptive `alt` text, keyboard navigation (`Escape` and arrow keys for modal/lightbox, `Enter` on map pins), visible `:focus-visible` outlines, and `aria-label`s.

14. **How do you respect users who get motion sickness?**  
    A `@media (prefers-reduced-motion: reduce)` CSS rule dramatically shortens animations/transitions and immediately shows `.reveal` elements without sliding.

15. **How does the English / Tamil toggle work?**  
    Translatable elements carry `data-en` and `data-ta` attributes. Clicking the language button swaps `textContent` between the two and re-renders the dynamic Thinai chapters.

16. **How is the site responsive on 360px phones, 768px tablets, and 1440px desktops?**  
    Using CSS Grid with `minmax()`, `clamp()` fluid typography, `min()` container widths, and media queries at `960px`, `860px`, and `600px`. No fixed pixel widths cause horizontal overflow.

17. **What happens if a user searches for something that doesn’t exist?**  
    `renderChapters()` filters destinations dynamically across name, region, summary, culture, heritage, and food, and shows a friendly `#no-search-results` message when zero cards match.

18. **How does the Contact Form validate input?**  
    On submit, `novalidate` disables harsh native popups so custom JavaScript checks name length (≥ 2), email format regex, and message length (≥ 15), displaying clear inline errors or a demo success banner.

19. **Why is `data.js` separated from `app.js`?**  
    Separation of concerns: `data.js` holds all structured content (Thinais, Destinations, Foods, Quiz, Vlogs, Credits), making it super easy to edit facts or add new destinations without touching rendering logic in `app.js`.

20. **How do you ensure there are no broken paths on GitHub Pages?**  
    Every asset (`css/style.css`, `js/data.js`, `js/app.js`, `images/*.jpg`) uses clean **relative paths** with no leading slash `/`. This works identically both offline and inside a GitHub Pages repository subfolder.
