# Accessibility

This page documents the specific accessibility problems I found on my site and what I changed to fix them. My site started as an AI-generated cyberpunk template, and an earlier version of this page claimed features the site did not actually have. So instead of a general statement, this page lists what I tested, what failed, and what I fixed.

---

## How I Tested

- **axe accessibility checker** (the same engine behind axe DevTools and Lighthouse), run on the homepage, a reflection, and several make pages.
- **Color contrast measurements** of every text color in my theme against its background, using the WCAG AA minimum of 4.5:1 for normal text.
- **Keyboard-only navigation**: using Tab, Shift+Tab, and Enter without a mouse.

---

## What I Changed and Why

### 1. Switched from the cyberpunk theme to a Boston theme

The original theme used neon text, glitch animations, scanlines, and digital rain on a black background. It looked dramatic, but the effects made long reflections tiring to read and the flickering motion could be a problem for visitors with motion sensitivity. I switched to a cream, harbor-green, and brick-red Boston theme with a serif display font and turned the glitch, scanline, and rain effects off.

### 2. Fixed low-contrast text

When I first switched themes, several parts of the page had dark green text on gray boxes and labels that were almost invisible. I fixed those, then measured every color in the theme:

| Text | Contrast before | Contrast after |
|---|---|---|
| Body text on cream | 12.0:1 | 12.0:1 (passes) |
| Green links and headings | 7.3:1 | 7.3:1 (passes) |
| White text on the green top bar | 7.9:1 | 7.9:1 (passes) |
| Small gray "dim" text | 2.9:1 (fails) | 5.5:1 (passes) |
| Gold labels | 3.0:1 (fails) | 5.0:1 (passes) |

### 3. Added descriptive alt text to every image

Every image on my make pages has alt text that describes what it shows, not just a file name. For example, my Week 4 comic's alt text describes all six panels, and my Week 11 infographic's alt text summarizes its main point about hidden data labor.

### 4. Added titles to every embedded tool

My makes embed eight interactive pieces: two Voyant tools, Google My Maps, Kumu, my Tracery generator, my Twine game, my water-use chart, and my newspaper article. The accessibility checker flagged that these frames had no names, so a screen reader would only announce "frame." I gave each one a descriptive title, like "Interactive Kumu network map of the AI supply chain."

### 5. Made the week cards work with a keyboard

The reflection and make cards on the main pages only worked with a mouse click. With a keyboard, you could not reach them at all. I changed them into real links so they can be reached with Tab and opened with Enter.

### 6. Added visible focus outlines

Keyboard users need to see where they are on the page. Every link, button, and text box now shows a gold outline when it is selected with the keyboard.

### 7. Respected "reduce motion" settings

The old version of this page said the site respected the "reduce motion" setting, but that code did not exist. I added it: if a visitor has turned on Reduce Motion on their computer, the site turns off animations and transitions.

### 8. Fixed page structure for screen readers

The checker found two "banner" regions and no main heading on the homepage, which makes the page harder to navigate with a screen reader. I gave the top status bar its own label, labeled the main navigation, and added a main heading (H1) to the homepage so every page follows an H1 → H2 → H3 order.

---

## What Still Needs Work

- **Embedded tools are not fully in my control.** Voyant, Kumu, and Google My Maps have their own accessibility, and some of their controls are hard to use without a mouse. I link to each one full screen as a backup.
- **The GIF in Week 5 plays automatically.** It is short, but it cannot be paused.
- **The terminal page** is a novelty feature and is not designed for screen readers.

If something on this site is hard for you to use, please let me know through the [GitHub repository](https://github.com/shapirj1/DH101).
