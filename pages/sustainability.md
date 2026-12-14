# Sustainability & Ethics

> AI "is neither artificial nor intelligent." It is made from "natural resources, fuel, human labor, infrastructures, logistics, histories, and classifications." — Kate Crawford, *Atlas of AI* (2021)

## Why This Matters for a Website

In my Week 7 map, I traced AI to data centers, cobalt mines, and data-labeling sites around the world. Crawford's *Atlas of AI* argues that AI looks weightless to users but depends on physical extraction: minerals, electricity, water, and human labor. The same is true, on a much smaller scale, for an ordinary website. Every time someone loads a page, files travel from servers through networks to their device, and all of that uses energy. Large files cost more every single time they load. My portfolio is small, but I wanted it to practice what my Week 7 and Week 8 makes argued instead of only describing the problem.

---

## Concrete Steps I Took

### 1. Compressed my images and GIF (about 77% smaller)

My make images were uploaded at full size straight from my phone and from AI image tools. I compressed them without visibly changing how they look:

| File | Before | After |
|---|---|---|
| Week 3 original selfie | 3.5 MB (PNG) | 0.27 MB (JPG) |
| Week 3 AI-stylized selfie | 3.2 MB (PNG) | 0.22 MB (JPG) |
| Week 4 comic | 3.6 MB (PNG) | 0.36 MB (JPG) |
| Week 5 GIF | 7.8 MB | 3.4 MB |
| **Total** | **18.2 MB** | **4.3 MB** |

For the GIF, I lowered the frame rate from 15 to 12 frames per second, reduced its width from 480 to 400 pixels, and limited it to 96 colors. It still plays the full clip.

### 2. Deleted files nobody uses

I removed a 2.9 MB duplicate image (`image-1.png`) that was left over from my Week 3 upload and was not shown anywhere on the site.

### 3. Turned off decorative effects

The original cyberpunk template ran a constantly animating "digital rain" canvas, scanlines, and glitch effects on every page. Those make the visitor's computer keep redrawing the screen the whole time the page is open. My Boston theme turns them off, and the site now also stops animations for anyone with "reduce motion" turned on.

### 4. Kept the site simple and static

The site is plain HTML, CSS, and JavaScript hosted on GitHub Pages. There are no analytics trackers, ads, or heavy frameworks, and nothing has to be computed on a server when someone visits.

---

## Trade-offs I Chose to Accept

- **Embedded tools.** Voyant, Kumu, and Google My Maps load their own code from outside servers, which adds weight to those pages. I kept them because my professor required live embeds and because being able to explore the data is part of the argument of those makes. To limit the cost, each one only loads on its own make page, never on the homepage.
- **AI tools themselves.** I used ChatGPT, DALL·E, Claude, and Antigravity to make parts of this portfolio (see [How I Use AI](../pages/how-i-use-ai.md)). Each of those requests ran on the kind of data centers I mapped in Week 7. Compressing a few images does not cancel that out. It is a small, honest step, not a solution.

---

## The Ethical Point

Crawford's main argument is that the costs of AI are pushed out of sight: onto mining communities, onto underpaid workers, and onto the environment. My Week 11 infographic made the same point about data labelers. Taking responsibility for even the small, visible costs of my own site is a way of not pretending that digital work is free.
