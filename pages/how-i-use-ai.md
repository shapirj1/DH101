# How I Use AI

This page lists every AI tool I used in this portfolio, shows concrete examples of what AI produced and what I kept, changed, or rejected, and explains the limits I ran into. Each make page also has its own Attribution & AI Use section, and longer notes are in my [AI Use Log](../ai-log/log.md).

---

## Tools I Used

| Tool | Where I used it | What it did |
|---|---|---|
| ChatGPT / DALL·E | Weeks 3, 4, 6, 8, 10, 11, 12 | Stylized my selfie, drew my comic panels, wrote a literary analysis of "The Raven," helped research my supply-chain network, checked Twine syntax, helped lay out my infographic, built my water-use page |
| Claude | Weeks 9 and 13, website | Built the embeddable page for my Tracery generator, designed the newspaper layout for my article, helped me fix and document the site |
| Antigravity (Gemini) | Website | Generated the original cyberpunk site template and later switched it to the Boston theme |
| No AI | Weeks 1, 5, 7 | My Week 5 GIF is real game footage clipped in GIPHY, on purpose |

---

## Concrete Examples

### Example 1: Making ChatGPT revise its analysis (Week 6)

I asked ChatGPT for a "literary and rhetorical analysis" of Poe's "The Raven." Instead of accepting the first answer, I followed up: "Consider historical context and symbolism and note literal vs. figurative readings and revise your answer." Even then, I did not take the revision as the final word. I compared it with my Voyant results, which showed *nevermore*, *door*, and *chamber* clustering in particular sections. ChatGPT could explain meaning but could not show patterns. Voyant could show patterns but could not interpret them. Connecting the two was my job.

### Example 2: Correcting DALL·E's version of me (Week 3)

When DALL·E stylized my selfie, it changed details about me that I had not asked it to change. It removed my hat, changed my shirt, and "enhanced" my face. I had it restore the hat and shirt and asked it to enhance my face less. The AI's default was a more polished, generic version of me, and keeping it accurate took deliberate correction.

### Example 3: Disclosing what AI filled in (Week 9)

I wrote my Tracery grammar in the tracery.io editor but never saved it, so I only had a screenshot. Claude rebuilt the generator from that screenshot, but parts of the grammar were cut off. The AI wrote the replacement lines: the entire *crowd* and *sportphrase* lists, "the record books will never be the same," and "Even the replay can't believe it." Those lines are AI-generated, not mine. The structure of the grammar, the sports theme, and the rest of the vocabulary are my original work.

### Example 4: Verifying the website instead of trusting it (Website)

When I asked Antigravity to switch my site from cyberpunk to Boston, the first result had stat boxes with text I could barely read, and a later change broke the stylesheet so the whole page lost its design. I caught both by checking the preview myself and had them fixed. I also found that the AI-written version of my Accessibility page claimed the site respected "reduce motion" settings when that code did not exist. I rewrote that page to describe only what is actually true (see [Accessibility](../pages/accessibility.md)).

### Example 5: An ethical line in my Week 13 article

For my speculative newspaper article, I asked for a Denison-themed newspaper name. Claude suggested not using *The Denisonian*, the real student paper, because a fake story under a real paper's name could be mistaken for real news. I agreed and named it *The Denison Ledger*. The article text, the 2050 premise, and the company and people in it are my own invention.

---

## Limits, Bias, and Ethics

- **AI defaults to the generic.** In both the selfie and the Raven analysis, the AI's first output was smoother and more average than what I wanted. Without pushback, AI tools flatten things toward what is most common in their training data.
- **AI hides its own labor and materials.** My Week 7 map, my Week 8 network, and my Week 11 infographic all traced AI back to data centers, mines, and underpaid data labelers, following Kate Crawford's *Atlas of AI* and Lilly Irani's work on crowd workers. Every prompt I wrote depended on that hidden infrastructure.
- **Data is never neutral.** D'Ignazio and Klein's *Data Feminism* and Mar Hicks's history of computing both show that technical systems reflect the choices and power of the people who build them. That shaped how I read AI output: as something produced by particular choices, not as an objective answer.
- **AI is confidently wrong.** The false "reduce motion" claim was written in a confident, professional tone. That is exactly why I verify AI output against what I can actually see and test.

---

## My Rules for Using AI

- My reflections are written by me. I do not use AI to write them.
- I disclose every place AI produced text, images, or code, including lines I kept.
- I check AI output against the actual result before I publish it.
- When AI changes something about a real person, place, or organization, I decide whether that change is honest.
