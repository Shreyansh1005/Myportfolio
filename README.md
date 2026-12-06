# Shreyansh Dubey — Portfolio v3

Interactive portfolio built with **React 18** and **Three.js**, hosted as a static site on GitHub Pages.

## 3D and motion

| Where | What |
|---|---|
| Hero | Tech Earth: real coastlines (world-atlas data), dotted land, atmosphere glow, animated data arcs from India to 10 cities, pulsing markers, 3 orbits with satellites. Drag to spin. |
| About | Liquid iridescent blob (custom noise shader) inside a chrome torus with orbiting orbs. Ripples more when the pointer is over it. |
| Work | CSS device mockups of each featured project (browser and phone) with 3D tilt and light sheen |
| Skills | Rotating 3D sphere of skill tags — follows the pointer, drag to throw |
| Everywhere | Scroll reveals, counters, scroll-filled timeline, cursor glow, marquee, progress bar |

All three scenes pause when off screen and respect `prefers-reduced-motion`.

## Run and deploy

```bash
npm install
npm start          # local dev at http://localhost:3000
npm run deploy     # build + push to the gh-pages branch
```

## Edit your content — one file

Everything (projects, experience, services, skills, email, links) is in **`src/data.js`**.

Before deploying, replace:
1. `email` in `PROFILE` (currently `shreyansh@example.com`)
2. `[Your Company]` in `EXPERIENCE`
3. The `links: { live, code }` values (`'#'`) in `FEATURED`
4. The Zoho project names and details, so they match your real Creator apps

## Files

```
src/
  data.js              ← all content
  App.js
  styles.css           ← colours/fonts in the :root block
  three/TechGlobe.js   ← hero Earth
  three/LiquidScene.js ← iridescent blob + chrome ring
  three/TagSphere.js   ← skills sphere
  components/          ← NavBar, Hero, Marquee, About, Experience, Work, Mockups, Skills, Contact, Footer
  hooks/useReveal.js   ← reveal, counters, tilt, cursor glow, timeline fill
```

## Contact form

GitHub Pages has no server, so the form opens the visitor's mail app. To receive submissions directly,
create a free form at formspree.io and paste its endpoint into `FORMSPREE` in `src/components/Contact.js`.
