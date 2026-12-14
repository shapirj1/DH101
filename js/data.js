/**
 * DH101 // NETRUNNER DATA REPOSITORY & MANIFEST
 * Preloaded course data, prompts, and local fallbacks for Jack Shapiro's DH101 Portfolio.
 */

window.DH_DATA = {
  course: {
    title: "DH101: Critical Making in the Age of AI",
    operator: "Jack Shapiro",
    role: "Critical Maker / Netrunner",
    institution: "Denison University",
    term: "Spring 2026",
    systemVersion: "v2.6.0-CYBER",
    mission: "Hello, DH — this site will document my critical making this semester.",

    // ===== HOMEPAGE INTRODUCTION =====
    // introTitle: your thesis as a title (one line).
    // intro: your introduction, one paragraph per "quotes", separated by commas.
    // Write these yourself — this is where your central argument goes.
    introTitle: "AI Is Built on Human Choices",
    intro: [
      "Artificial intelligence is often presented as technology that works independently, but many people are involved in making it function. Across this semester, every make I built showed me the same thing: AI can recognize patterns, but it can't explain why they matter. AI can study how we behave and communicate, but it can never understand why we behave in certain ways or what it means to us. A human still has to provide the meaning.",
      "That is my argument about being human in the age of AI: being human means making the choices a machine can't, deciding what to keep, what to change, what it means, and who gets credit. In my selfie, comic, GIF, and Tracery generator, AI or other sources produced material, but my choices about selection, timing, and revision made the final work my own. In my map, network, infographic, and water-use chart, I traced AI back to the people and places it hides: the workers who label data and review content, and the towns whose water cools data centers. Companies receive much of the financial benefit, while the people who make the technology possible often remain invisible.",
      "This site collects my twelve makes and thirteen reflections. Together they argue that machines amplify and organize human work rather than replacing it, and that the real risk is not AI thinking for us, but us forgetting the humans behind it, including ourselves."
    ]
  },

  pages: [
    {
      id: "about",
      title: "About Me",
      file: "pages/about.md",
      icon: "👤",
      subtitle: "Operator Dossier & Critical Making Philosophy",
      fallback: `# About Me\n\n**Operator:** Jack Shapiro  \n**Field:** Digital Humanities & Critical Making  \n**Institution:** Denison University  \n**Term:** Spring 2026  \n\nWelcome to my critical making cyberdeck. In this space, I document weekly laboratory builds, philosophical reflections on artificial intelligence, and physical/digital computational artifacts.\n\n### Critical Interests\n- Human-AI Co-creation & Agency\n- Algorithmic Remix Culture\n- Digital Ethics & Environmental Costs of Computing\n- Cyberpunk UI/UX & Speculative Computation`
    },
    {
      id: "how-i-use-ai",
      title: "How I Use AI",
      file: "pages/how-i-use-ai.md",
      icon: "⚡",
      subtitle: "Heuristics & Protocols for Machine Collaboration",
      fallback: `# How I Use AI\n\n> "AI is neither an oracle nor a replacement for human intent—it is a mirror, a friction engine, and a computational synthesizer."\n\n### 1. Collaborative Prototyping\nI treat large language models and generative models as conversational interlocutors, brainstorming partners, and code scaffolding engines.\n\n### 2. Radical Transparency & Attribution\nEvery artifact that leverages machine intelligence includes full prompt transparency, tools declared, and explicit documentation of human editorial decisions.\n\n### 3. Critical Resistance\nI actively test where models fail, where algorithmic bias surface, and maintain human authorship at every conceptual junction.`
    },
    {
      id: "accessibility",
      title: "Accessibility",
      file: "pages/accessibility.md",
      icon: "👁️",
      subtitle: "Inclusive Design & Assistive UX Telemetry",
      fallback: `# Accessibility\n\n### Universal Design in High-Tech Aesthetics\nWhile this terminal adopts a cyberpunk visual identity, accessible computing remains non-negotiable:\n\n- **High-Contrast Typography:** Text maintains crisp contrast against obsidian backdrops.\n- **CRT / Glitch FX Toggles:** Users sensitive to motion or flicker can instantly disable CRT scanlines and glitch animations via the telemetry bar.\n- **Keyboard Navigation:** Full terminal accessibility and semantic HTML structure.\n- **Screen Reader Readiness:** Semantic tags, structured headings, and descriptive alt attributes on all media constructs.`
    },
    {
      id: "sustainability",
      title: "Sustainability & Ethics",
      file: "pages/sustainability.md",
      icon: "🌱",
      subtitle: "Ecological Footprints of High-Compute Systems",
      fallback: `# Sustainability & Ethics\n\n### The Materiality of the Cloud\nComputing is not ephemeral. High-parameter model training and inference consume significant freshwater for data center cooling and high electrical wattage.\n\n### Ethical Commitments\n- Minimalist compute footprints where possible\n- Questioning extractivist supply chains behind GPU hardware\n- Documenting environmental trade-offs in weekly reflections`
    },
    {
      id: "markdown-guide",
      title: "Markdown Guide",
      file: "pages/markdown-guide.md",
      icon: "📝",
      subtitle: "Syntax Architecture & Documentation Protocols",
      fallback: `# Markdown Guide\n\nQuick reference for writing course pages, constructs, and weekly reflections.\n\n### Headings\n\`\`\`markdown\n# Title (H1)\n## Section (H2)\n### Subsection (H3)\n\`\`\`\n\n### Emphasis\n- *Italic* or _Italic_\n- **Bold** or __Bold__\n- \`Inline Code\`\n\n### Blockquotes & Notes\n\`\`\`markdown\n> Critical reflection or citation goes here.\n\`\`\``
    },
    {
      id: "ai-log",
      title: "AI Use Log",
      file: "ai-log/log.md",
      icon: "📊",
      subtitle: "Audit Trails & Iteration Records",
      fallback: `# AI Use Log\n\nComprehensive ledger of model queries, generation parameters, and iterative modifications across all DH101 modules.\n\n| Date | Model / Tool | Objective | Model Output Summary | Human Modification / Decision |\n| :--- | :--- | :--- | :--- | :--- |\n| 2026-09-09 | Antigravity AI | Cyberpunk HUD Architecture | Static CSS/JS scaffolding | Customized theme variables, sound synth, markdown engine |\n| Semester | Ongoing | Weekly Makes & Studies | Pending documentation | In progress |`
    }
  ],

  reflections: [
    {
      week: 1,
      id: "week01",
      title: "Week 1: What Counts as Making?",
      prompt: "What counts as “making” in the age of AI? What might be gained/lost when machines participate in making?",
      file: "reflections/week01.md",
      status: "ready",
      summary: "Inquiry into human intentionality vs. automated output."
    },
    {
      week: 2,
      id: "week02",
      title: "Week 2: Defining the Human",
      prompt: "Can AI help us define what it means to be human, or does it reduce us to patterns?",
      file: "reflections/week02.md",
      status: "ready",
      summary: "Pattern recognition versus existential subjective consciousness."
    },
    {
      week: 3,
      id: "week03",
      title: "Week 3: Authenticity & Identity",
      prompt: "What does “authenticity” mean when identity is co-constructed with AI?",
      file: "reflections/week03.md",
      status: "ready",
      summary: "Self-presentation, avatars, and algorithmic subjectivity."
    },
    {
      week: 4,
      id: "week04",
      title: "Week 4: Collaborator, Tool, or Plagiarist?",
      prompt: "Is AI a collaborator, tool, or plagiarist in storytelling?",
      file: "reflections/week04.md",
      status: "ready",
      summary: "Narrative agency and statistical recombination of human tales."
    },
    {
      week: 5,
      id: "week05",
      title: "Week 5: Authorship & Remix Culture",
      prompt: "How does AI alter authorship and remix culture? Who owns AI-made art?",
      file: "reflections/week05.md",
      status: "ready",
      summary: "Copyright, appropriation, and latent space collages."
    },
    {
      week: 6,
      id: "week06",
      title: "Week 6: Machine Distant Reading",
      prompt: "What do we gain/lose when machines “read” literature for us?",
      file: "reflections/week06.md",
      status: "ready",
      summary: "Macro-analysis vs. close qualitative reading."
    },
    {
      week: 7,
      id: "week07",
      title: "Week 7: Geographies of Power & Labor",
      prompt: "How does AI reshape global geographies of power, labor, and environment?",
      file: "reflections/week07.md",
      status: "ready",
      summary: "Global ghost work, data annotators, and silicon supply networks."
    },
    {
      week: 8,
      id: "week08",
      title: "Week 8: Visibility in AI Networks",
      prompt: "Who is visible/invisible in AI networks? How does visualization reveal or obscure power?",
      file: "reflections/week08.md",
      status: "ready",
      summary: "Network topology, surveillance optics, and hidden nodes."
    },
    {
      week: 9,
      id: "week09",
      title: "Week 9: Creativity & Infinite Generation",
      prompt: "What is creativity when AI can generate endlessly? Where is the human in generative work?",
      file: "reflections/week09.md",
      status: "ready",
      summary: "Curation as authorship in an ocean of infinite synthesis."
    },
    {
      week: 10,
      id: "week10",
      title: "Week 10: Play, Rules, and Narrative",
      prompt: "How does AI change our relationship to play, rules, and narrative?",
      file: "reflections/week10.md",
      status: "ready",
      summary: "Procedural generation, dynamic rule-making, and ludic freedom."
    },
    {
      week: 11,
      id: "week11",
      title: "Week 11: The Invisible Labor of AI",
      prompt: "Who does the invisible work of AI, and who profits from it?",
      file: "reflections/week11.md",
      status: "ready",
      summary: "Content moderation, RLHF workers, and corporate extraction."
    },
    {
      week: 12,
      id: "week12",
      title: "Week 12: Ecological Trade-offs",
      prompt: "Is AI sustainable? What ecological trade-offs are we willing to accept?",
      file: "reflections/week12.md",
      status: "ready",
      summary: "Gigawatt datacenter clusters and carbon realities."
    },
    {
      week: 13,
      id: "week13",
      title: "Week 13: Futures of AI & Humanity",
      prompt: "Do we imagine AI futures as utopian, dystopian, or something in between? What do those visions reveal about us?",
      file: "reflections/week13.md",
      status: "ready",
      summary: "Speculative horizons, cyberpunk visions, and digital agency."
    }
  ],

  makes: [
    {
      week: 1,
      id: "week01",
      title: "Week 1 – Reverse Engineering",
      file: "makes/week01.md",
      focus: "Deconstruction & Artifact Analysis",
      status: "complete"
    },
    {
      week: 3,
      id: "week03",
      title: "Week 3 – Selfie & Identity",
      file: "makes/week03.md",
      focus: "Synthetic Portraits & Algorithmic Self",
      status: "complete"
    },
    {
      week: 4,
      id: "week04",
      title: "Week 4 – Comic & Storytelling",
      file: "makes/week04.md",
      focus: "Sequential Art & Hybrid Narrative",
      status: "complete"
    },
    {
      week: 5,
      id: "week05",
      title: "Week 5 – GIF & Remix Culture",
      file: "makes/week05.md",
      focus: "Looping Media & Meme Forensics",
      status: "complete"
    },
    {
      week: 6,
      id: "week06",
      title: "Week 6 – Text & Distant Reading",
      file: "makes/week06.md",
      focus: "Corpus Mining & Sentiment Analysis",
      status: "complete"
    },
    {
      week: 7,
      id: "week07",
      title: "Week 7 – Mapping AI Worlds",
      file: "makes/week07.md",
      focus: "Geospatial Data & Extraction Maps",
      status: "complete"
    },
    {
      week: 8,
      id: "week08",
      title: "Week 8 – Networks of Knowledge & Power",
      file: "makes/week08.md",
      focus: "Graph Theory & Visualizing Ties",
      status: "complete"
    },
    {
      week: 9,
      id: "week09",
      title: "Week 9 – Bots & Generators",
      file: "makes/week09.md",
      focus: "Grammars, Markov Chains & Agents",
      status: "complete"
    },
    {
      week: 10,
      id: "week10",
      title: "Week 10 – Games & Play",
      focus: "Interactive Mechanics & Rule Systems",
      file: "makes/week10.md",
      status: "complete"
    },
    {
      week: 11,
      id: "week11",
      title: "Week 11 – AI & Labor",
      file: "makes/week11.md",
      focus: "Worker Interfaces & Mechanical Turk Probes",
      status: "complete"
    },
    {
      week: 12,
      id: "week12",
      title: "Week 12 – AI & Ecology",
      file: "makes/week12.md",
      focus: "Carbon Accounting & Bio-digital Media",
      status: "complete"
    },
    {
      week: 13,
      id: "week13",
      title: "Week 13 – Futures of AI & Humanity",
      file: "makes/week13.md",
      focus: "Speculative Design & Cyber Prototyping",
      status: "complete"
    }
  ]
};

