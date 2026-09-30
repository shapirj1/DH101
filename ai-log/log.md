# AI Use Log // Jack Shapiro (DH101)

This log records instances of artificial intelligence tools used throughout DH101, tracking prompts, model suggestions, human critical decisions, and rationale.

---

## Log Entry 01: Cyberpunk Website Architecture & Styling

**Date:** 2026-09-09 to 2026-09-14  
**Tool Used:** Antigravity AI (Gemini 3.8 Flash)  

### Task / Prompt
"Look at my website, I want to create my website as a cyberpunk. Finish the cyberpunk website."

### What the AI Suggested
- A complete static single-page web application architecture with native HTML5, custom CSS (`css/cyberpunk.css`), and JavaScript (`js/app.js`, `js/data.js`).
- Visual elements: Neon cyan and magenta color schemes, angled chamfered borders (`clip-path`), CRT scanline overlay, and glitch text animations.
- Interactive features: Built-in markdown parser, an interactive command-line terminal, Web Audio API sound synthesizer, and dynamic course routing for all 13 reflections and 12 makes.
- Comprehensive content for course pages: *About Me*, *How I Use AI*, *Accessibility*, and *Sustainability & Ethics*.

### What I Accepted, Changed, or Rejected
- **Accepted:** The zero-build vanilla JS architecture, allowing direct execution locally via `file://` and static hosting on GitHub Pages without node/npm overhead.
- **Accepted:** Accessibility features including the ability to toggle CRT scanlines on/off, audio mute by default, and high-contrast color variables.
- **Modified & Refined:** Tailored the operator identity, course metadata, and weekly reflection prompts to strictly align with Denison University's DH101 curriculum and instructor guidelines.
- **Refined:** Configured the terminal commands (`help`, `cat`, `matrix`, `stats`, `theme`) to allow intuitive exploration of course files.

### Why
Using AI for boilerplate CSS styling and markdown parsing accelerated the interface construction while allowing me to focus on the conceptual integrity, accessibility standards, and thematic alignment with critical digital humanities.

