# Accessibility Statement

Universal access and inclusive design are fundamental requirements for digital humanities projects. While this cyberdeck embraces an immersive, retro-futuristic Cyberpunk aesthetic, aesthetic choices must never compromise usability or exclude users with diverse physical, cognitive, or sensory capabilities.

---

## 1. High-Contrast Typography & Visual Hierarchy

- **Color Contrast:** The primary neon accents (`#00f0ff` Cyan, `#fcee0a` Yellow, and `#ffffff` Bright White) are paired against deep obsidian backgrounds (`#06070a` and `#0d101a`), meeting WCAG AA standards for contrast ratios on textual content.
- **Font Legibility:** Text is rendered using clear monospaced and modern sans-serif fonts (`Share Tech Mono`, `Chakra Petch`) with scalable rem units to allow browser zooming up to 200% without breaking layouts.
- **Visual Structure:** All pages adhere to a strict heading hierarchy (`H1` to `H3`) without skipped levels, facilitating quick scanning and screen-reader indexing.

---

## 2. Sensory Controls & Motion Sensitivity

To protect individuals susceptible to motion sickness, visual fatigue, or vestibular disorders, the cyberdeck includes explicit user controls:

- **CRT Scanline & Phosphor Overlay Toggle:** Users can instantly enable or disable the CRT scanline raster effect via the `CRT: ON / OFF` button in the top telemetry bar. Preferences are saved locally across visits.
- **Reduced Motion Support:** CSS animations respect the user's operating system preferences (`@media (prefers-reduced-motion: reduce)`), automatically dampening or eliminating glitch animations.
- **Muted Audio by Default:** All Web Audio UI blips and synthetics are muted by default. Sound can only be triggered after deliberate activation via the `SFX: ON / OFF` button.

---

## 3. Keyboard Navigation & Assistive Technology

- **Full Keyboard Operability:** Every interactive component—including navigation tabs, week selectors, and buttons—is accessible via standard keyboard navigation (`Tab`, `Shift+Tab`, `Enter`, `Space`).
- **Terminal Hotkey:** The cyber console can be opened from anywhere on the site by pressing the backtick key (<kbd>`</kbd>). Focus automatically shifts to the input field, and users can exit by navigating back or switching views.
- **Semantic HTML5:** Built using semantic elements (`<header>`, `<nav>`, `<main>`, `<footer>`, `<section>`) rather than arbitrary division tags, enabling screen readers to parse layout regions accurately.
- **Descriptive Media Alt Text:** All images embedded within weekly makes and reflections require descriptive alternative text explaining the visual artifact for those using assistive screen readers.

---

## Continuous Improvement

If you encounter any accessibility barriers while browsing this site, please let me know or submit an issue on the [GitHub repository](https://github.com/shapirj1/DH101).