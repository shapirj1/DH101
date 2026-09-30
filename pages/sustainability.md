# Sustainability & Ethics

> "The cloud is not weightless; it is made of steel, silicon, wire, water, and burning coal."

In critical making, we must examine not only what digital tools can create, but also what resources they consume and who bears the environmental cost of computational progress.

---

## 1. The Physicality of Computation

Artificial intelligence and large language models are frequently marketed as ephemeral, frictionless systems. However, contemporary AI relies on expansive physical infrastructures that exert substantial pressures on global ecosystems:

- **Energy Consumption:** Training and fine-tuning frontier foundation models require hundreds of megawatt-hours of electricity, frequently supplied by regional energy grids reliant on fossil fuels.
- **Cooling Water Depletion:** High-density GPU server clusters generate immense thermal loads. Data centers consume millions of gallons of potable municipal water annually for evaporative cooling towers, often in arid or water-stressed regions.
- **Hardware Lifecycle & E-Waste:** The rapid obsolescence of AI-specific accelerators (such as specialized tensor processors) accelerates electronic waste and deepens the demand for raw mineral extraction.

---

## 2. Supply Chains & Extraction Realities

Beyond data center operations, the hardware foundation of modern computing is anchored in extractive global supply chains:

- **Critical Minerals:** Lithium, cobalt, tantalum, and rare earth elements required for advanced microelectronics involve hazardous mining conditions, labor exploitation, and ecological disruption across the Global South.
- **Labor Precarity:** AI models rely on millions of underpaid data annotators, content moderators, and reinforcement learning workers who filter harmful outputs under precarious conditions.

---

## 3. Minimalist Web Design as an Ecological Practice

To mitigate the environmental footprint of this project, this website adheres to lightweight digital humanities principles:

- **Zero Heavy Frameworks:** Rather than deploying resource-intensive JavaScript frameworks (e.g., React, Next.js) that require continuous bundle downloads and high client-side CPU cycles, this site is built with vanilla HTML5, lightweight CSS, and native ES6 JavaScript.
- **Minimal Asset Payloads:** No large external font libraries or uncompressed graphic assets are loaded unnecessarily. All sound effects are generated algorithmically on-the-fly using the native Web Audio API (zero audio file downloads).
- **Static Hosting:** Hosted via GitHub Pages, leveraging existing static caching infrastructures with minimal server computation per page view.

---

## Ongoing Critical Commitment

Throughout each weekly make and reflection in DH101, I will continue to interrogate the ecological trade-offs of the technologies we test, documenting our computational footprint in the course [AI Use Log](../ai-log/template-ai-log.md).