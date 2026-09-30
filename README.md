# DH101 // Cyberpunk Critical Making Cyberdeck

Hello, DH — this site will document my critical making this semester.

**Operator:** Jack Shapiro  
**Course:** Digital Humanities 101: Critical Making in the Age of AI  
**Institution:** Denison University  
**Term:** Spring 2026  

---

## ⚡ Live Cyberpunk Web Interface

This repository is powered by a custom **Cyberpunk Netrunner HUD & Terminal** web application:
- **Neon HUD Aesthetics:** Cyberpunk typography, chamfered clip-paths, CRT scanline overlay, and glitch animations.
- **Dynamic Course Manifest:** Interactive access to all 13 weekly reflections, 12 laboratory construct dossiers, and databank pages.
- **Interactive Cyber Terminal (CLI):** Built-in command line interface (`help`, `cat`, `matrix`, `stats`, `theme`).
- **Web Audio FX:** Synthesized sci-fi UI beeps and hums (toggleable, default muted).

### Local Preview
To run the website locally on your machine, open a terminal in this directory and launch a lightweight web server:

```bash
# Python 3
python3 -m http.server 8000
```
Then visit: [http://localhost:8000](http://localhost:8000) (or double-click `index.html` to open directly in your browser).

---

## 🌐 GitHub Pages Deployment

To publish this website live on GitHub Pages:
1. Navigate to your repository settings: **Settings** → **Pages**.
2. Under **Build and deployment** → **Source**, select **Deploy from a branch**.
3. Under **Branch**, select `main` and `/ (root)`.
4. Click **Save**. Your cyberpunk site will be live at `https://shapirj1.github.io/DH101/`.

---

## 📁 Repository Structure

```
├── index.html              # Main Cyberpunk HUD application
├── css/
│   └── cyberpunk.css       # Neon variables, CRT scanlines, glitch FX, HUD styling
├── js/
│   ├── data.js             # Course manifest, metadata, prompts, and local fallbacks
│   └── app.js              # SPA router, markdown parser, terminal CLI & sound engine
├── makes/                  # Weekly critical making construct documentation (01-13)
├── reflections/            # Weekly course reflections and theoretical inquiries (01-13)
├── pages/                  # Course pages (About Me, AI Usage, Accessibility, Sustainability, etc.)
└── ai-log/                 # Generative AI audit logs and prompt ledgers
```
