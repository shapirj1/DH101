/**
 * DH101 // CYBERPUNK HUD & NETRUNNER PORTFOLIO SYSTEM
 * Main Application Controller, Router, Markdown Engine & Interactive Terminal
 * Operator: Jack Shapiro | Denison University DH101
 */

(function () {
  'use strict';

  // Available Color Themes
  const THEMES = ['cyberpunk', 'matrix', 'amber', 'crimson', 'synthwave'];

  // State Management
  const state = {
    currentRoute: 'home',
    sfxEnabled: localStorage.getItem('dh_sfx') === 'true',
    scanlinesEnabled: localStorage.getItem('dh_scanlines') !== 'false',
    currentTheme: localStorage.getItem('dh_theme') || 'cyberpunk',
    audioCtx: null,
    terminalHistory: [],
    historyIdx: 0,
    searchQuery: ''
  };

  // Quotes on Critical Making & Artificial Intelligence
  const CYBER_QUOTES = [
    { text: "The boundary between science fiction and social reality is an optical illusion.", author: "Donna Haraway" },
    { text: "The future is already here — it's just not evenly distributed.", author: "William Gibson" },
    { text: "We shape our tools and thereafter our tools shape us.", author: "John Culkin / Marshall McLuhan" },
    { text: "Artificial intelligence is neither artificial nor intelligent. It is made from natural resources, fuel, and human labor.", author: "Kate Crawford" },
    { text: "Metaphors are tools of thought, but they can also become cages.", author: "Ted Chiang" },
    { text: "To write history means giving dates their significance through critical deconstruction.", author: "Walter Benjamin" }
  ];

  // =========================================================================
  // AUDIO SYNTHESIZER (Native Web Audio API - Zero External Assets)
  // =========================================================================
  function initAudio() {
    if (!state.audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      state.audioCtx = new AudioCtx();
    }
    if (state.audioCtx && state.audioCtx.state === 'suspended') {
      state.audioCtx.resume();
    }
  }

  function playCyberBlip(freq = 880, duration = 0.05, type = 'sine') {
    if (!state.sfxEnabled) return;
    try {
      initAudio();
      if (!state.audioCtx) return;
      const osc = state.audioCtx.createOscillator();
      const gain = state.audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, state.audioCtx.currentTime);
      gain.gain.setValueAtTime(0.04, state.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, state.audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(state.audioCtx.destination);
      osc.start();
      osc.stop(state.audioCtx.currentTime + duration);
    } catch (e) {
      console.warn('Audio synthesis error:', e);
    }
  }

  function playCyberChirp() {
    if (!state.sfxEnabled) return;
    playCyberBlip(750, 0.04, 'square');
    setTimeout(() => playCyberBlip(1200, 0.05, 'sine'), 45);
  }

  function playCyberAlert() {
    if (!state.sfxEnabled) return;
    playCyberBlip(440, 0.08, 'sawtooth');
    setTimeout(() => playCyberBlip(330, 0.1, 'sawtooth'), 80);
  }

  // =========================================================================
  // TOAST NOTIFICATION SYSTEM
  // =========================================================================
  function showCyberToast(message, icon = '⚡') {
    const container = document.getElementById('cyber-toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'cyber-toast';
    toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
    container.appendChild(toast);

    playCyberBlip(980, 0.04, 'sine');

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }

  // =========================================================================
  // TELEMETRY CLOCK
  // =========================================================================
  function startTelemetryClock() {
    const clockEl = document.getElementById('telemetry-clock');
    if (!clockEl) return;

    function update() {
      const now = new Date();
      const yr = now.getFullYear();
      const mo = String(now.getMonth() + 1).padStart(2, '0');
      const da = String(now.getDate()).padStart(2, '0');
      const hr = String(now.getHours()).padStart(2, '0');
      const mi = String(now.getMinutes()).padStart(2, '0');
      const se = String(now.getSeconds()).padStart(2, '0');
      const ms = String(Math.floor(now.getMilliseconds() / 10)).padStart(2, '0');
      clockEl.textContent = `${yr}.${mo}.${da} // ${hr}:${mi}:${se}.${ms}`;
      requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  // =========================================================================
  // LIGHTWEIGHT MARKDOWN PARSER
  // =========================================================================
  function parseMarkdown(md) {
    if (!md) return '';

    let html = md;
    html = html.replace(/\r\n/g, '\n');

    // Code blocks ```lang\ncode\n```
    html = html.replace(/```([a-zA-Z0-9_\-]*)\n([\s\S]*?)```/g, function (match, lang, code) {
      const cleanCode = code
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
      const langTag = lang ? `<div style="color:var(--neon-cyan);font-size:0.75rem;margin-bottom:0.5rem;font-family:var(--font-mono)">[SYNTAX: ${lang.toUpperCase()}]</div>` : '';
      return `<pre>${langTag}<code>${cleanCode}</code></pre>`;
    });

    // Inline code `code`
    html = html.replace(/`([^`]+)`/g, function (match, code) {
      const cleanCode = code.replace(/</g, '&lt;').replace(/>/g, '&gt;');
      return `<code>${cleanCode}</code>`;
    });

    // Blockquotes > quote
    html = html.replace(/^>\s*(.+)$/gm, '<blockquote>$1</blockquote>');

    // Headers
    html = html.replace(/^### (.*$)/gm, '<h3>$1</h3>');
    html = html.replace(/^## (.*$)/gm, '<h2>$1</h2>');
    html = html.replace(/^# (.*$)/gm, '<h1>$1</h1>');

    // Horizontal Rules
    html = html.replace(/^(?:---|\*\*\*|___)\s*$/gm, '<hr>');

    // Bold and Italic
    html = html.replace(/\*\*\*(.*?)\*\*\*/g, '<strong><em>$1</em></strong>');
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/__([^_]+)__/g, '<strong>$1</strong>');
    html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    html = html.replace(/_([^_]+)_/g, '<em>$1</em>');

    // Images ![alt](url)
    html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, function (match, alt, src) {
      return `<figure style="margin:1.5rem 0"><img src="${src}" alt="${alt}" loading="lazy"><figcaption style="font-family:var(--font-mono);font-size:0.75rem;color:var(--text-muted);margin-top:0.3rem">// ${alt || 'DATA_FIGURE'}</figcaption></figure>`;
      let resolvedSrc = src;
      if (resolvedSrc.startsWith('../')) {
        resolvedSrc = resolvedSrc.replace(/^\.\.\//, '');
      }
      return `<figure style="margin:1.5rem 0"><img src="${resolvedSrc}" alt="${alt}" loading="lazy"><figcaption style="font-family:var(--font-mono);font-size:0.75rem;color:var(--text-muted);margin-top:0.3rem">// ${alt || 'DATA_FIGURE'}</figcaption></figure>`;
    });

    // Links [text](url)
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, function (match, text, url) {
      let href = url;
      if (href.startsWith('../reflections/')) {
        const id = href.replace('../reflections/', '').replace('.md', '');
        href = `#/reflections/${id}`;
      } else if (href.startsWith('../makes/')) {
        const id = href.replace('../makes/', '').replace('.md', '');
        href = `#/makes/${id}`;
      } else if (href.startsWith('../pages/')) {
        const id = href.replace('../pages/', '').replace('.md', '');
        href = `#/pages/${id}`;
      } else if (href.startsWith('../ai-log/')) {
        href = `#/pages/ai-log`;
      }
      return `<a href="${href}">${text}</a>`;
    });

    // Task lists
    html = html.replace(/^- \[(x|X)\] (.*)$/gm, '<li style="list-style:none"><span style="color:var(--matrix-green);font-weight:bold;margin-right:0.4rem">[✓]</span>$2</li>');
    html = html.replace(/^- \[ \] (.*)$/gm, '<li style="list-style:none"><span style="color:var(--neon-magenta);font-weight:bold;margin-right:0.4rem">[ ]</span>$2</li>');

    // Lists
    html = html.replace(/^\s*-\s+(.*)$/gm, '<li>$1</li>');
    html = html.replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>');
    html = html.replace(/^\s*\d+\.\s+(.*)$/gm, '<li>$1</li>');

    // Tables
    const tableRegex = /\|(.+)\|\n\|[-:\s|]+\|\n((?:\|.+\|\n?)+)/g;
    html = html.replace(tableRegex, function (match, headerRow, bodyRows) {
      const headers = headerRow.split('|').filter(c => c.trim()).map(c => `<th>${c.trim()}</th>`).join('');
      const rows = bodyRows.trim().split('\n').map(row => {
        const cells = row.split('|').filter(c => c.trim()).map(c => `<td>${c.trim()}</td>`).join('');
        return `<tr>${cells}</tr>`;
      }).join('');
      return `<table><thead><tr>${headers}</tr></thead><tbody>${rows}</tbody></table>`;
    });

    // Paragraphs
    const paragraphs = html.split(/\n\n+/);
    html = paragraphs.map(p => {
      p = p.trim();
      if (!p) return '';
      if (/^<(h[1-6]|table|ul|ol|pre|blockquote|figure|hr)/i.test(p)) {
        return p;
      }
      return `<p>${p.replace(/\n/g, '<br>')}</p>`;
    }).join('\n');

    return html;
  }

  // Content Loader (with fallback for local file:// access)
  async function loadMarkdownContent(filePath, fallbackContent) {
    try {
      const res = await fetch(filePath);
      if (res.ok) {
        const text = await res.text();
        if (text && text.trim().length > 0) {
          return text;
        }
      }
    } catch (err) {
      // Graceful fallback for local file access without web server
    }
    return fallbackContent || `# File: ${filePath}\n\n*Pending data entry.*`;
  }

  // =========================================================================
  // VIEW RENDERING
  // =========================================================================
  const viewport = document.getElementById('hud-viewport');

  // 1. HOME VIEW
  function renderHomeView() {
    const data = window.DH_DATA;
    const filter = state.searchQuery.toLowerCase();

    const filteredReflections = data.reflections.filter(r => 
      !filter || 
      r.title.toLowerCase().includes(filter) || 
      r.prompt.toLowerCase().includes(filter) || 
      r.summary.toLowerCase().includes(filter)
    );

    viewport.innerHTML = `
      <section class="cyber-card">
        <div class="card-header-bar">
          <span class="card-tag">SYSTEM // MISSION STATEMENT</span>
          <span class="card-meta">SEMESTER: ${data.course.term}</span>
        </div>
        
        <div style="display:flex; flex-direction:column; gap:1.25rem;">
          <div style="background:rgba(0, 240, 255, 0.05); border-left:4px solid var(--neon-cyan); padding:1rem 1.4rem; clip-path:var(--chamfer-sm);">
            <div style="font-family:var(--font-mono); font-size:0.75rem; color:var(--neon-cyan); margin-bottom:0.4rem;">
              OPERATOR MESSAGE // ${data.course.operator.toUpperCase()}
            </div>
            <p style="font-size:1.15rem; font-family:var(--font-display); color:var(--text-bright); margin:0;">
              "${data.course.mission}"
            </p>
          </div>

          <p style="color:var(--text-main); font-size:0.95rem; line-height:1.7;">
            Welcome to the terminal interface for <strong>${data.course.title}</strong> at ${data.course.institution}. 
            This portal hosts laboratory build documentation, critical algorithmic examinations, and speculative computational artifacts.
          </p>
        </div>

        <div style="margin-top:1.5rem; display:flex; gap:0.8rem; flex-wrap:wrap;">
          <a href="#/reflections" class="cyber-btn">
            <span>EXPLORE REFLECTIONS</span> <span>→</span>
          </a>
          <a href="#/makes" class="cyber-btn cyber-btn-magenta">
            <span>VIEW CONSTRUCTS</span> <span>⚡</span>
          </a>
          <a href="#/terminal" class="cyber-btn cyber-btn-yellow">
            <span>LAUNCH CLI</span> <span>_</span>
          </a>
        </div>
      </section>

      <!-- SEMESTER PROGRESS MATRIX -->
      <section class="cyber-card">
        <div class="card-header-bar">
          <span class="card-tag">COURSE MATRIX // MODULES 01 TO 13</span>
          <span class="card-meta">INDEXED: ${filteredReflections.length} OF ${data.reflections.length}</span>
        </div>

        ${filteredReflections.length === 0 ? `
          <div style="text-align:center; padding:2rem; font-family:var(--font-mono); color:var(--cyber-yellow);">
            [ 0 MODULES MATCH QUERY: "${state.searchQuery}" ]
          </div>
        ` : `
          <div class="grid-cards">
            ${filteredReflections.map(r => `
              <div class="week-card" onclick="location.hash='#/reflections/${r.id}'">
                <div class="week-header">
                  <span class="week-num">MODULE // ${String(r.week).padStart(2, '0')}</span>
                  <span class="week-badge badge-ready">LOGGED</span>
                </div>
                <div class="week-title">${r.title.split(':')[1] || r.title}</div>
                <div class="week-desc">${r.summary}</div>
                <div class="week-footer">
                  <span>INQUIRY ACCESS</span>
                  <span class="action-link">VIEW PROMPT →</span>
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </section>
    `;
  }

  // 2. REFLECTIONS VIEW
  async function renderReflectionsView(selectedWeekId) {
    const data = window.DH_DATA;
    const activeWeek = data.reflections.find(r => r.id === selectedWeekId) || data.reflections[0];
    const currentIndex = data.reflections.findIndex(r => r.id === activeWeek.id);
    const prevWeek = currentIndex > 0 ? data.reflections[currentIndex - 1] : null;
    const nextWeek = currentIndex < data.reflections.length - 1 ? data.reflections[currentIndex + 1] : null;

    const draftKey = `dh_draft_reflection_${activeWeek.id}`;
    const savedDraft = localStorage.getItem(draftKey) || '';

    viewport.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem; margin-bottom:1rem;">
        <div>
          <h2 style="font-family:var(--font-display); font-size:1.6rem; color:var(--text-bright); text-shadow:0 0 10px var(--neon-cyan-glow);">
            // CRITICAL REFLECTIONS
          </h2>
          <p style="font-family:var(--font-mono); font-size:0.85rem; color:var(--text-muted);">
            Weekly theoretical inquiries into artificial intelligence, authorship, and agency.
          </p>
        </div>
        <div class="header-badge-group">
          <div class="hud-badge">
            <span class="badge-label">ACTIVE SECTOR</span>
            <span class="badge-val">WEEK ${String(activeWeek.week).padStart(2, '0')}</span>
          </div>
          <div class="hud-badge">
            <span class="badge-label">TOTAL MODULES</span>
            <span class="badge-val">13 WEEKS</span>
          </div>
        </div>
      </div>

      <!-- Module Selector Bar -->
      <div style="display:flex; gap:0.4rem; overflow-x:auto; padding-bottom:0.75rem; margin-bottom:1rem;">
        ${data.reflections.map(r => `
          <a href="#/reflections/${r.id}" 
             class="telemetry-btn ${r.id === activeWeek.id ? 'active' : ''}" 
             style="white-space:nowrap; padding:0.4rem 0.8rem;">
             W${String(r.week).padStart(2, '0')}
          </a>
        `).join('')}
      </div>

      <!-- Active Reflection Content Card -->
      <section class="cyber-card" id="reflection-content-box">
        <div class="card-header-bar">
          <span class="card-tag">LOG ENTRY // WEEK ${String(activeWeek.week).padStart(2, '0')}</span>
          <span class="card-meta">FILE: ${activeWeek.file}</span>
        </div>

        <div style="margin-bottom:1.5rem; background:rgba(252,238,10,0.05); border:1px solid rgba(252,238,10,0.3); padding:1rem; clip-path:var(--chamfer-sm);">
          <div style="font-family:var(--font-mono); font-size:0.75rem; color:var(--cyber-yellow); margin-bottom:0.3rem;">
            [CORE INQUIRY PROMPT]
          </div>
          <p style="font-size:1.1rem; color:var(--text-bright); margin:0; font-weight:600;">
            ${activeWeek.prompt}
          </p>
        </div>

        <div id="markdown-viewer" class="markdown-body">
          <div style="font-family:var(--font-mono); color:var(--neon-cyan); padding:2rem 0; text-align:center;">
            [ ACCESSING REPOSITORY DATANODE... ]
          </div>
        </div>

        <!-- Navigation Between Weeks -->
        <div style="margin-top:2rem; padding-top:1rem; border-top:1px dashed var(--border-color); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;">
          ${prevWeek ? `
            <a href="#/reflections/${prevWeek.id}" class="telemetry-btn" style="padding:0.4rem 1rem;">
              ← PREV: WEEK ${String(prevWeek.week).padStart(2, '0')}
            </a>
          ` : `<span></span>`}

          <button id="btn-toggle-drafter" class="cyber-btn cyber-btn-yellow" style="font-size:0.8rem; padding:0.4rem 1rem;">
            ✍️ DRAFT RESPONSE
          </button>

          ${nextWeek ? `
            <a href="#/reflections/${nextWeek.id}" class="telemetry-btn" style="padding:0.4rem 1rem;">
              NEXT: WEEK ${String(nextWeek.week).padStart(2, '0')} →
            </a>
          ` : `<span></span>`}
        </div>

        <!-- Interactive Cyber Note Drafter -->
        <div id="cyber-drafter-section" class="cyber-drafter-wrapper" style="display:${savedDraft ? 'flex' : 'none'};">
          <div class="cyber-drafter-header">
            <span style="color:var(--cyber-yellow)">// DRAFTING CONSOLE: WEEK ${String(activeWeek.week).padStart(2, '0')}</span>
            <span>AUTOSAVED TO LOCAL CYBERDECK</span>
          </div>
          <textarea id="reflection-draft-text" class="cyber-drafter-textarea" placeholder="Draft your critical reflection here in Markdown...">${savedDraft || `## Response: Week ${activeWeek.week}\n\n[Reflecting on: ${activeWeek.prompt}]\n\n`}</textarea>
          <div class="cyber-drafter-actions">
            <button id="btn-save-draft" class="cyber-btn" style="font-size:0.75rem; padding:0.35rem 0.8rem;">
              💾 SAVE DRAFT
            </button>
            <button id="btn-copy-draft" class="cyber-btn cyber-btn-magenta" style="font-size:0.75rem; padding:0.35rem 0.8rem;">
              📋 COPY AS MARKDOWN
            </button>
            <button id="btn-preview-draft" class="cyber-btn cyber-btn-yellow" style="font-size:0.75rem; padding:0.35rem 0.8rem;">
              ⚡ LIVE PREVIEW
            </button>
          </div>
        </div>
      </section>
    `;

    // Load file content
    const rawContent = await loadMarkdownContent(activeWeek.file, activeWeek.fallback || `# ${activeWeek.title}\n\n> **Prompt:** ${activeWeek.prompt}\n\n*Documenting critical reflection...*`);
    const viewer = document.getElementById('markdown-viewer');
    if (viewer) {
      viewer.innerHTML = parseMarkdown(rawContent);
    }

    // Drafter Interaction Handlers
    const toggleBtn = document.getElementById('btn-toggle-drafter');
    const drafterSection = document.getElementById('cyber-drafter-section');
    const textarea = document.getElementById('reflection-draft-text');
    const saveBtn = document.getElementById('btn-save-draft');
    const copyBtn = document.getElementById('btn-copy-draft');
    const previewBtn = document.getElementById('btn-preview-draft');

    if (toggleBtn && drafterSection) {
      toggleBtn.addEventListener('click', () => {
        const isHidden = drafterSection.style.display === 'none';
        drafterSection.style.display = isHidden ? 'flex' : 'none';
        toggleBtn.textContent = isHidden ? '✕ CLOSE DRAFTER' : '✍️ DRAFT RESPONSE';
        if (isHidden && textarea) textarea.focus();
        playCyberBlip(1000, 0.04);
      });
    }

    if (saveBtn && textarea) {
      saveBtn.addEventListener('click', () => {
        localStorage.setItem(draftKey, textarea.value);
        showCyberToast(`DRAFT STORED LOCALLY [WEEK ${activeWeek.week}]`, '💾');
      });
    }

    if (copyBtn && textarea) {
      copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(textarea.value).then(() => {
          showCyberToast('COPIED TO CLIPBOARD // READY FOR GIT', '📋');
        });
      });
    }

    if (previewBtn && textarea && viewer) {
      previewBtn.addEventListener('click', () => {
        viewer.innerHTML = parseMarkdown(textarea.value);
        showCyberToast('VIEWER UPDATED WITH DRAFT PREVIEW', '⚡');
        viewer.scrollIntoView({ behavior: 'smooth' });
      });
    }
  }

  // 3. MAKES VIEW
  async function renderMakesView(selectedMakeId) {
    const data = window.DH_DATA;
    const filter = state.searchQuery.toLowerCase();
    const activeMake = selectedMakeId ? data.makes.find(m => m.id === selectedMakeId) : null;

    if (!activeMake) {
      const filteredMakes = data.makes.filter(m =>
        !filter ||
        m.title.toLowerCase().includes(filter) ||
        m.focus.toLowerCase().includes(filter)
      );

      viewport.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem; margin-bottom:1rem;">
          <div>
            <h2 style="font-family:var(--font-display); font-size:1.6rem; color:var(--text-bright); text-shadow:0 0 10px var(--neon-magenta-glow);">
              // LABORATORY CONSTRUCTS & MAKES
            </h2>
            <p style="font-family:var(--font-mono); font-size:0.85rem; color:var(--text-muted);">
              Physical and digital computational artifacts constructed across the semester.
            </p>
          </div>
          <div class="header-badge-group">
            <div class="hud-badge">
              <span class="badge-label">TOTAL CONSTRUCTS</span>
              <span class="badge-val">12 LABS</span>
            </div>
          </div>
        </div>

        ${filteredMakes.length === 0 ? `
          <div style="text-align:center; padding:2rem; font-family:var(--font-mono); color:var(--cyber-yellow);">
            [ 0 CONSTRUCTS MATCH QUERY: "${state.searchQuery}" ]
          </div>
        ` : `
          <div class="grid-cards">
            ${filteredMakes.map(m => `
              <div class="week-card" onclick="location.hash='#/makes/${m.id}'">
                <div class="week-header">
                  <span class="week-num">CONSTRUCT // ${String(m.week).padStart(2, '0')}</span>
                  <span class="week-badge ${m.status === 'active' ? 'badge-ready' : ''}">${m.status.toUpperCase()}</span>
                </div>
                <div class="week-title">${m.title}</div>
                <div class="week-desc"><strong>Core Focus:</strong> ${m.focus}</div>
                <div class="week-footer">
                  <span>ARTIFACT DOSSIER</span>
                  <span class="action-link" style="color:var(--neon-magenta)">INSPECT →</span>
                </div>
              </div>
            `).join('')}
          </div>
        `}
      `;
    } else {
      const currentIndex = data.makes.findIndex(m => m.id === activeMake.id);
      const prevMake = currentIndex > 0 ? data.makes[currentIndex - 1] : null;
      const nextMake = currentIndex < data.makes.length - 1 ? data.makes[currentIndex + 1] : null;

      const draftKey = `dh_draft_make_${activeMake.id}`;
      const savedDraft = localStorage.getItem(draftKey) || '';

      viewport.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem; flex-wrap:wrap; gap:0.5rem;">
          <a href="#/makes" class="cyber-btn" style="padding:0.35rem 0.8rem; font-size:0.75rem;">
            ← BACK TO CONSTRUCTS
          </a>
          <span style="font-family:var(--font-mono); font-size:0.8rem; color:var(--text-muted);">
            DOSSIER ${currentIndex + 1} OF ${data.makes.length}
          </span>
        </div>

        <section class="cyber-card">
          <div class="card-header-bar">
            <span class="card-tag">SPECIFICATION // WEEK ${String(activeMake.week).padStart(2, '0')}</span>
            <span class="card-meta">FILE: ${activeMake.file}</span>
          </div>

          <div id="markdown-viewer" class="markdown-body">
            <div style="font-family:var(--font-mono); color:var(--neon-cyan); padding:2rem 0; text-align:center;">
              [ RETRIEVING ARTIFACT SCHEMATICS... ]
            </div>
          </div>

          <!-- Navigation Between Makes -->
          <div style="margin-top:2rem; padding-top:1rem; border-top:1px dashed var(--border-color); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;">
            ${prevMake ? `
              <a href="#/makes/${prevMake.id}" class="telemetry-btn" style="padding:0.4rem 1rem;">
                ← PREV: WEEK ${String(prevMake.week).padStart(2, '0')}
              </a>
            ` : `<span></span>`}

            <button id="btn-toggle-make-drafter" class="cyber-btn cyber-btn-magenta" style="font-size:0.8rem; padding:0.4rem 1rem;">
              ✍️ LAB NOTES DRAFTER
            </button>

            ${nextMake ? `
              <a href="#/makes/${nextMake.id}" class="telemetry-btn" style="padding:0.4rem 1rem;">
                NEXT: WEEK ${String(nextMake.week).padStart(2, '0')} →
              </a>
            ` : `<span></span>`}
          </div>

          <!-- Interactive Make Drafter -->
          <div id="make-drafter-section" class="cyber-drafter-wrapper" style="display:${savedDraft ? 'flex' : 'none'};">
            <div class="cyber-drafter-header">
              <span style="color:var(--neon-magenta)">// LAB NOTEBOOK: WEEK ${String(activeMake.week).padStart(2, '0')}</span>
              <span>AUTOSAVED TO LOCAL CYBERDECK</span>
            </div>
            <textarea id="make-draft-text" class="cyber-drafter-textarea" placeholder="Draft your lab process notes, tool attribution, and artifact descriptions...">${savedDraft || `## The Artifact\n\n## Process Notes\n\n## Attribution & AI Use\n- Tools used:\n- AI Prompts:\n- Decisions made:\n`}</textarea>
            <div class="cyber-drafter-actions">
              <button id="btn-save-make-draft" class="cyber-btn" style="font-size:0.75rem; padding:0.35rem 0.8rem;">
                💾 SAVE NOTES
              </button>
              <button id="btn-copy-make-draft" class="cyber-btn cyber-btn-magenta" style="font-size:0.75rem; padding:0.35rem 0.8rem;">
                📋 COPY AS MARKDOWN
              </button>
              <button id="btn-preview-make-draft" class="cyber-btn cyber-btn-yellow" style="font-size:0.75rem; padding:0.35rem 0.8rem;">
                ⚡ LIVE PREVIEW
              </button>
            </div>
          </div>
        </section>
      `;

      const rawContent = await loadMarkdownContent(activeMake.file, `# ${activeMake.title}\n\n## The Artifact\nCritical prototype for ${activeMake.focus}.\n\n## Process Notes\nDocumentation of tools, reverse engineering, and methodology.\n\n## Attribution & AI Use\n- Tools used: \n- AI Prompts: \n- Human Editorial Decisions: `);
      const viewer = document.getElementById('markdown-viewer');
      if (viewer) {
        viewer.innerHTML = parseMarkdown(rawContent);
      }

      // Handlers
      const toggleMakeBtn = document.getElementById('btn-toggle-make-drafter');
      const makeDrafterSection = document.getElementById('make-drafter-section');
      const makeTextarea = document.getElementById('make-draft-text');
      const saveMakeBtn = document.getElementById('btn-save-make-draft');
      const copyMakeBtn = document.getElementById('btn-copy-make-draft');
      const previewMakeBtn = document.getElementById('btn-preview-make-draft');

      if (toggleMakeBtn && makeDrafterSection) {
        toggleMakeBtn.addEventListener('click', () => {
          const isHidden = makeDrafterSection.style.display === 'none';
          makeDrafterSection.style.display = isHidden ? 'flex' : 'none';
          toggleMakeBtn.textContent = isHidden ? '✕ CLOSE NOTEBOOK' : '✍️ LAB NOTES DRAFTER';
          if (isHidden && makeTextarea) makeTextarea.focus();
          playCyberBlip(1000, 0.04);
        });
      }

      if (saveMakeBtn && makeTextarea) {
        saveMakeBtn.addEventListener('click', () => {
          localStorage.setItem(draftKey, makeTextarea.value);
          showCyberToast(`LAB NOTES STORED LOCALLY [WEEK ${activeMake.week}]`, '💾');
        });
      }

      if (copyMakeBtn && makeTextarea) {
        copyMakeBtn.addEventListener('click', () => {
          navigator.clipboard.writeText(makeTextarea.value).then(() => {
            showCyberToast('COPIED TO CLIPBOARD // READY FOR GIT', '📋');
          });
        });
      }

      if (previewMakeBtn && makeTextarea && viewer) {
        previewMakeBtn.addEventListener('click', () => {
          viewer.innerHTML = parseMarkdown(makeTextarea.value);
          showCyberToast('VIEWER UPDATED WITH DRAFT PREVIEW', '⚡');
          viewer.scrollIntoView({ behavior: 'smooth' });
        });
      }
    }
  }

  // 4. PAGES VIEW (ABOUT, ACCESSIBILITY, SUSTAINABILITY, ETC.)
  async function renderPageView(pageId) {
    const data = window.DH_DATA;
    const activePage = data.pages.find(p => p.id === pageId) || data.pages[0];

    viewport.innerHTML = `
      <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-bottom:1rem;">
        ${data.pages.map(p => `
          <a href="#/pages/${p.id}" class="telemetry-btn ${p.id === activePage.id ? 'active' : ''}">
            <span>${p.icon}</span> <span>${p.title.toUpperCase()}</span>
          </a>
        `).join('')}
      </div>

      <section class="cyber-card">
        <div class="card-header-bar">
          <span class="card-tag">DATABANK // ${activePage.title.toUpperCase()}</span>
          <span class="card-meta">${activePage.subtitle}</span>
        </div>

        <div id="markdown-viewer" class="markdown-body">
          <div style="font-family:var(--font-mono); color:var(--neon-cyan); padding:2rem 0; text-align:center;">
            [ DECRYPTING NODE ARCHIVE... ]
          </div>
        </div>
      </section>
    `;

    const rawContent = await loadMarkdownContent(activePage.file, activePage.fallback);
    const viewer = document.getElementById('markdown-viewer');
    if (viewer) {
      viewer.innerHTML = parseMarkdown(rawContent);
    }
  }

  // 5. TERMINAL VIEW
  function renderTerminalView() {
    viewport.innerHTML = `
      <div class="terminal-wrapper">
        <div class="terminal-header">
          <div class="terminal-controls">
            <span class="term-btn red"></span>
            <span class="term-btn yellow"></span>
            <span class="term-btn green"></span>
          </div>
          <span>JACK@NETRUNNER-DH101: /dev/tty0</span>
          <span>SSH-256 // ENCRYPTED</span>
        </div>

        <div class="terminal-body" id="term-output">
          <pre style="color:var(--neon-cyan); font-family:var(--font-mono); font-size:0.75rem; line-height:1.2; margin-bottom:0.75rem;">
  ____  _   _ _  ___  _       _   _ _____ _____ ____  _   _ _   _ _   _ _____ ____  
 |  _ \| | | / |/ _ \/ |     | \ | | ____|_   _|  _ \| | | | \ | | \ | | ____|  _ \ 
 | | | | |_| | | | | | |     |  \| |  _|   | | | |_) | | | |  \| |  \| |  _| | |_) |
 | |_| |  _  | | |_| | |     | |\  | |___  | | |  _ <| |_| | |\  | |\  | |___|  _ < 
 |____/|_| |_|_|\___/|_|     |_| \_|_____| |_| |_| \_\\___/|_| \_|_| \_|_____|_| \_\
          </pre>
          <div class="term-line" style="color:var(--neon-cyan)">================================================================</div>
          <div class="term-line" style="color:var(--text-bright)">DH101 // CYBERDECK INTERACTIVE CONSOLE v2.6.0</div>
          <div class="term-line" style="color:var(--text-muted)">Operator: Jack Shapiro | Denison University DH101 (Spring 2026)</div>
          <div class="term-line" style="color:var(--text-muted)">Type '<span style="color:var(--cyber-yellow)">help</span>' to inspect valid command vectors.</div>
          <div class="term-line" style="color:var(--neon-cyan)">================================================================</div>
        </div>

        <div class="terminal-input-row">
          <span class="term-prompt">JACK@DH101:~$</span>
          <input type="text" class="terminal-input" id="term-input" autocomplete="off" spellcheck="false" autofocus>
        </div>
      </div>
    `;

    const input = document.getElementById('term-input');
    const output = document.getElementById('term-output');

    if (input) {
      input.focus();
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          const cmd = input.value.trim();
          if (cmd) {
            handleTerminalCommand(cmd, output);
            state.terminalHistory.push(cmd);
            state.historyIdx = state.terminalHistory.length;
            input.value = '';
          }
        } else if (e.key === 'ArrowUp') {
          if (state.terminalHistory.length > 0 && state.historyIdx > 0) {
            state.historyIdx--;
            input.value = state.terminalHistory[state.historyIdx];
          }
        } else if (e.key === 'ArrowDown') {
          if (state.historyIdx < state.terminalHistory.length - 1) {
            state.historyIdx++;
            input.value = state.terminalHistory[state.historyIdx];
          } else {
            state.historyIdx = state.terminalHistory.length;
            input.value = '';
          }
        }
      });
    }
  }

  function handleTerminalCommand(cmd, outputEl) {
    playCyberBlip(1100, 0.03, 'sine');
    
    const echoLine = document.createElement('div');
    echoLine.className = 'term-line';
    echoLine.innerHTML = `<span class="term-prompt">JACK@DH101:~$</span> <span style="color:var(--text-bright)">${cmd}</span>`;
    outputEl.appendChild(echoLine);

    const parts = cmd.split(' ').filter(Boolean);
    const action = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ').toLowerCase();

    const response = document.createElement('div');
    response.className = 'term-line term-response';

    switch (action) {
      case 'help':
        response.innerHTML = `
          <strong>AVAILABLE SYSTEM DIRECTIVES:</strong><br>
          - <span style="color:var(--cyber-yellow)">ls</span> : Enumerate course files and modules<br>
          - <span style="color:var(--cyber-yellow)">cat &lt;target&gt;</span> : Inspect file (e.g. <code>cat reflection 1</code>, <code>cat make 1</code>, <code>cat about</code>)<br>
          - <span style="color:var(--cyber-yellow)">open &lt;view&gt;</span> : Navigate UI (e.g. <code>open reflections</code>, <code>open makes</code>, <code>open about</code>)<br>
          - <span style="color:var(--cyber-yellow)">whoami</span> : Display operator credentials<br>
          - <span style="color:var(--cyber-yellow)">quote</span> : Transmit a critical reflection quote on AI & making<br>
          - <span style="color:var(--cyber-yellow)">stats</span> : Semester module completion statistics<br>
          - <span style="color:var(--cyber-yellow)">matrix</span> : Toggle cyberspace digital rain<br>
          - <span style="color:var(--cyber-yellow)">theme &lt;cyberpunk|matrix|amber|crimson|synthwave&gt;</span> : Change color scheme<br>
          - <span style="color:var(--cyber-yellow)">audio &lt;on|off&gt;</span> : Toggle audio synthesis<br>
          - <span style="color:var(--cyber-yellow)">scanlines &lt;on|off&gt;</span> : Toggle CRT scanline overlay<br>
          - <span style="color:var(--cyber-yellow)">clear</span> : Wipe terminal buffer
        `;
        break;

      case 'ls':
      case 'dir':
        response.innerHTML = `
          <span style="color:var(--neon-cyan)">[DIRECTORIES & DATANODES]</span><br>
          drwxr-xr-x  reflections/ (13 weekly modules: week01.md - week13.md)<br>
          drwxr-xr-x  makes/       (12 construct dossiers: week01.md - week13.md)<br>
          drwxr-xr-x  pages/       (about.md, how-i-use-ai.md, accessibility.md, sustainability.md, markdown-guide.md)<br>
          drwxr-xr-x  ai-log/      (log.md, template-ai-log.md)<br>
          -rw-r--r--  README.md    (Mission manifesto)
        `;
        break;

      case 'whoami':
        response.innerHTML = `
          <strong>OPERATOR:</strong> Jack Shapiro<br>
          <strong>ROLE:</strong> Critical Maker & Digital Humanities Investigator<br>
          <strong>INSTITUTION:</strong> Denison University<br>
          <strong>COURSE:</strong> DH101: Critical Making in the Age of AI (Spring 2026)<br>
          <strong>STATUS:</strong> Netrunner Active [Clearance Level 4]
        `;
        break;

      case 'quote':
        const randomQuote = CYBER_QUOTES[Math.floor(Math.random() * CYBER_QUOTES.length)];
        response.innerHTML = `"${randomQuote.text}"<br>— <span style="color:var(--neon-cyan);">${randomQuote.author}</span>`;
        break;

      case 'stats':
        response.innerHTML = `
          <strong>TELEMETRY STATS:</strong><br>
          - Reflections Manifest: 13 / 13 Indexed<br>
          - Constructs Manifest: 12 / 12 Indexed<br>
          - Databank Modules: 6 / 6 Online<br>
          - Link Health: OPTIMAL [100%]<br>
          - Theme Active: ${state.currentTheme.toUpperCase()}
        `;
        break;

      case 'clear':
        outputEl.innerHTML = '';
        return;

      case 'matrix':
        toggleMatrixRain();
        response.innerHTML = `<span class="term-success">Matrix cyberspace toggle executed.</span>`;
        break;

      case 'theme':
        if (THEMES.includes(arg)) {
          setTheme(arg);
          response.innerHTML = `<span class="term-success">Theme altered to ${arg.toUpperCase()}.</span>`;
        } else {
          response.innerHTML = `<span class="term-warn">Available themes: cyberpunk, matrix, amber, crimson, synthwave</span>`;
        }
        break;

      case 'audio':
        if (arg === 'on') {
          state.sfxEnabled = true;
          localStorage.setItem('dh_sfx', 'true');
          updateAudioButton();
          response.innerHTML = `<span class="term-success">Cyber audio synthesis ENABLED.</span>`;
          playCyberChirp();
        } else if (arg === 'off') {
          state.sfxEnabled = false;
          localStorage.setItem('dh_sfx', 'false');
          updateAudioButton();
          response.innerHTML = `<span class="term-warn">Cyber audio synthesis MUTED.</span>`;
        } else {
          response.innerHTML = `Audio is currently: <strong>${state.sfxEnabled ? 'ON' : 'OFF'}</strong>. Use 'audio on' or 'audio off'.`;
        }
        break;

      case 'scanlines':
        if (arg === 'off') {
          setScanlines(false);
          response.innerHTML = `<span class="term-warn">Scanlines DISABLED.</span>`;
        } else {
          setScanlines(true);
          response.innerHTML = `<span class="term-success">Scanlines ENABLED.</span>`;
        }
        break;

      case 'open':
      case 'goto':
        if (arg.includes('reflection')) {
          location.hash = '#/reflections';
          response.innerHTML = `Routing to Reflections...`;
        } else if (arg.includes('make') || arg.includes('construct')) {
          location.hash = '#/makes';
          response.innerHTML = `Routing to Constructs...`;
        } else if (arg.includes('about')) {
          location.hash = '#/pages/about';
          response.innerHTML = `Routing to About page...`;
        } else if (arg.includes('ai') || arg.includes('log')) {
          location.hash = '#/pages/ai-log';
          response.innerHTML = `Routing to AI Log...`;
        } else {
          location.hash = '#/home';
          response.innerHTML = `Routing to Home dashboard...`;
        }
        break;

      case 'cat':
        if (arg.includes('reflection')) {
          const num = arg.match(/\d+/);
          const weekNum = num ? parseInt(num[0]) : 1;
          const r = window.DH_DATA.reflections.find(item => item.week === weekNum);
          if (r) {
            response.innerHTML = `<strong>${r.title}</strong><br><em>Prompt:</em> ${r.prompt}`;
          } else {
            response.innerHTML = `<span class="term-error">Error: Reflection module not located.</span>`;
          }
        } else if (arg.includes('about')) {
          response.innerHTML = window.DH_DATA.pages[0].fallback.replace(/\n/g, '<br>');
        } else {
          response.innerHTML = `<span class="term-warn">Syntax: cat reflection &lt;1-13&gt; OR cat about</span>`;
        }
        break;

      default:
        response.innerHTML = `<span class="term-error">Command not recognized: "${cmd}". Type 'help' for syntax.</span>`;
    }

    outputEl.appendChild(response);
    outputEl.scrollTop = outputEl.scrollHeight;
  }

  // =========================================================================
  // ROUTER & NAVIGATION
  // =========================================================================
  function router() {
    const hash = window.location.hash || '#/home';
    const cleanHash = hash.replace(/^#\/?/, '');
    const segments = cleanHash.split('/').filter(Boolean);
    const root = segments[0] || 'home';
    const param = segments[1];
    state.currentRoute = root;

    // Update active nav tab
    document.querySelectorAll('.nav-tab').forEach(tab => {
      const tabTarget = tab.getAttribute('data-route');
      if (tabTarget === root) {
        tab.classList.add('active');
      } else {
        tab.classList.remove('active');
      }
    });

    playCyberBlip(1200, 0.03, 'sine');

    switch (root) {
      case 'reflections':
        renderReflectionsView(param);
        break;
      case 'makes':
        renderMakesView(param);
        break;
      case 'pages':
        renderPageView(param || 'about');
        break;
      case 'terminal':
        renderTerminalView();
        break;
      case 'home':
      default:
        renderHomeView();
        break;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // =========================================================================
  // MATRIX RAIN CANVAS EFFECT
  // =========================================================================
  let matrixInterval = null;
  function initMatrixRain() {
    const canvas = document.getElementById('matrix-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const chars = '0123456789ABCDEFﾊﾐﾋｰｳｼﾅﾓﾆｻﾜﾂｵﾘｱﾎﾃﾏｹﾒｴｶｷﾑﾕﾗｾﾈｽﾀﾇﾍ';
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = Array(columns).fill(1);

    function draw() {
      ctx.fillStyle = 'rgba(6, 7, 10, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = getComputedStyle(document.body).getPropertyValue('--neon-cyan').trim() || '#00f0ff';
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars.charAt(Math.floor(Math.random() * chars.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }

    if (matrixInterval) clearInterval(matrixInterval);
    matrixInterval = setInterval(draw, 40);

    window.addEventListener('resize', () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });
  }

  function toggleMatrixRain() {
    const isAct = document.body.classList.toggle('matrix-active');
    if (isAct) {
      initMatrixRain();
    } else {
      if (matrixInterval) clearInterval(matrixInterval);
    }
  }

  // =========================================================================
  // THEME SWITCHER
  // =========================================================================
  function setTheme(name) {
    document.body.classList.remove('theme-matrix', 'theme-amber', 'theme-crimson', 'theme-synthwave');
    if (name !== 'cyberpunk') {
      document.body.classList.add(`theme-${name}`);
    }
    state.currentTheme = name;
    localStorage.setItem('dh_theme', name);

    const themeBtn = document.getElementById('btn-toggle-theme');
    if (themeBtn) {
      themeBtn.textContent = `THEME: ${name.toUpperCase()}`;
    }
  }

  function cycleTheme() {
    const currentIdx = THEMES.indexOf(state.currentTheme);
    const nextIdx = (currentIdx + 1) % THEMES.length;
    const nextTheme = THEMES[nextIdx];
    setTheme(nextTheme);
    showCyberToast(`THEME SWITCHED TO ${nextTheme.toUpperCase()}`, '🎨');
    playCyberChirp();
  }

  // =========================================================================
  // SCANLINE & AUDIO TOGGLES
  // =========================================================================
  function setScanlines(enabled) {
    state.scanlinesEnabled = enabled;
    localStorage.setItem('dh_scanlines', enabled ? 'true' : 'false');
    if (enabled) {
      document.body.classList.add('scanlines-active');
    } else {
      document.body.classList.remove('scanlines-active');
    }
    const btn = document.getElementById('btn-toggle-scanlines');
    if (btn) {
      btn.textContent = enabled ? 'CRT: ON' : 'CRT: OFF';
      btn.classList.toggle('active', enabled);
    }
  }

  function updateAudioButton() {
    const btn = document.getElementById('btn-toggle-sfx');
    if (btn) {
      btn.textContent = state.sfxEnabled ? 'SFX: ON' : 'SFX: OFF';
      btn.classList.toggle('active', state.sfxEnabled);
    }
  }

  // =========================================================================
  // INITIALIZATION & EVENT LISTENERS
  // =========================================================================
  window.addEventListener('DOMContentLoaded', () => {
    startTelemetryClock();

    // Restore themes, scanlines, and audio
    if (state.currentTheme) setTheme(state.currentTheme);
    setScanlines(state.scanlinesEnabled);
    updateAudioButton();

    // Theme toggle button
    const themeBtn = document.getElementById('btn-toggle-theme');
    if (themeBtn) {
      themeBtn.addEventListener('click', cycleTheme);
    }

    // Telemetry SFX button
    const sfxBtn = document.getElementById('btn-toggle-sfx');
    if (sfxBtn) {
      sfxBtn.addEventListener('click', () => {
        state.sfxEnabled = !state.sfxEnabled;
        localStorage.setItem('dh_sfx', state.sfxEnabled ? 'true' : 'false');
        updateAudioButton();
        if (state.sfxEnabled) {
          playCyberChirp();
          showCyberToast('CYBER AUDIO SYNTHESIS ENABLED', '🔊');
        } else {
          showCyberToast('CYBER AUDIO SYNTHESIS MUTED', '🔇');
        }
      });
    }

    // Telemetry Scanlines button
    const scanlinesBtn = document.getElementById('btn-toggle-scanlines');
    if (scanlinesBtn) {
      scanlinesBtn.addEventListener('click', () => {
        setScanlines(!state.scanlinesEnabled);
        playCyberBlip(950, 0.04);
        showCyberToast(state.scanlinesEnabled ? 'CRT SCANLINES ENABLED' : 'CRT SCANLINES DISABLED', '📺');
      });
    }

    // Global Search & Filter
    const searchInput = document.getElementById('hud-global-search');
    const clearSearchBtn = document.getElementById('btn-clear-search');

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value.trim();
        if (clearSearchBtn) {
          clearSearchBtn.style.display = state.searchQuery ? 'inline-block' : 'none';
        }
        // Re-render active view if on home or makes
        if (state.currentRoute === 'home') {
          renderHomeView();
        } else if (state.currentRoute === 'makes') {
          renderMakesView();
        }
      });
    }

    if (clearSearchBtn && searchInput) {
      clearSearchBtn.addEventListener('click', () => {
        searchInput.value = '';
        state.searchQuery = '';
        clearSearchBtn.style.display = 'none';
        if (state.currentRoute === 'home') renderHomeView();
        else if (state.currentRoute === 'makes') renderMakesView();
        playCyberBlip(800, 0.03);
      });
    }

    // Router Listeners
    window.addEventListener('hashchange', router);
    router();

    // Global keyboard shortcut: '~' or '`' to open terminal
    window.addEventListener('keydown', (e) => {
      if (e.key === '`' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        window.location.hash = '#/terminal';
      }
    });
  });

})();
