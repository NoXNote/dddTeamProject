(() => {
  // =========================================================================
  // EXTERNAL MARKDOWN SECTIONS
  // Point `file` to any .md file (e.g. "sections/intro.md"). You can also
  // include inline `markdown` or shorthand `title`/`body` as fallback.
  // =========================================================================
  const SECTIONS = [
    {
      file: "sections/01-overview.md",
    },
    {
      file: "sections/02-telemetry.md",
    },
    {
      file: "sections/03-snippets.md",
    },
    {
      file: "sections/04-media.md",
    }
  ];

  // Progress span each item occupies (e.g. 0.16 = ~16% of total scroll)
  const SLOT_SPAN = 0.16;
  // Portion of each slot spent fading/sliding in and out (0..0.49)
  const TRANSITION_SHARE = 0.35;
  // Scroll progress before the first section begins entering (lets title screen clear)
  const START_OFFSET = 0.08;
  // Viewport height per section on #scroll-track when auto-sizing
  const VH_PER_SECTION = 90;

  const style = document.createElement("style");
  style.textContent = `
    #scroll-stage {
      position: fixed;
      inset: 0;
      z-index: 2;
      pointer-events: none;
      display: grid;
      place-items: center;
      padding: clamp(1.25rem, 3.5vw, 3rem);
      font-family: system-ui, -apple-system, sans-serif;
      color: #f4f6fb;
    }

    .scroll-card {
      position: absolute;
      width: min(820px, 92vw);
      max-height: 82vh;
      overflow-y: auto;
      display: grid;
      gap: 1.25rem;
      align-items: center;
      background: rgba(13, 15, 20, 0.84);
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 10px;
      padding: clamp(1.1rem, 2.4vw, 1.85rem);
      backdrop-filter: blur(6px);
      will-change: transform, opacity;
      opacity: 0;
      visibility: hidden;
    }

    .scroll-card.has-media {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
    }

    .scroll-card.align-left {
      justify-self: start;
      margin-left: clamp(0rem, 4vw, 4rem);
    }

    .scroll-card.align-right {
      justify-self: end;
      margin-right: clamp(0rem, 4vw, 4rem);
    }

    .scroll-card.align-center {
      justify-self: center;
    }

    .md-content {
      line-height: 1.55;
      font-size: clamp(0.92rem, 1.25vw, 1.05rem);
    }

    .md-content > *:first-child { margin-top: 0; }
    .md-content > *:last-child { margin-bottom: 0; }

    .md-content h1,
    .md-content h2,
    .md-content h3,
    .md-content h4 {
      line-height: 1.25;
      margin: 0.9rem 0 0.45rem;
      color: #ffffff;
    }

    .md-content h1 { font-size: clamp(1.45rem, 2.5vw, 2rem); }
    .md-content h2 { font-size: clamp(1.25rem, 2.1vw, 1.65rem); }
    .md-content h3 { font-size: clamp(1.08rem, 1.6vw, 1.3rem); }

    .md-content p {
      margin: 0.55rem 0;
      color: rgba(244, 246, 251, 0.9);
    }

    .md-content ul,
    .md-content ol {
      margin: 0.55rem 0 0.55rem 1.4rem;
    }

    .md-content li {
      margin: 0.25rem 0;
    }

    .md-content blockquote {
      margin: 0.75rem 0;
      padding: 0.5rem 0.9rem;
      border-left: 3px solid rgba(255, 255, 255, 0.35);
      background: rgba(255, 255, 255, 0.05);
      color: rgba(244, 246, 251, 0.85);
      border-radius: 0 6px 6px 0;
    }

    .md-content code {
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 0.88em;
      background: rgba(255, 255, 255, 0.1);
      padding: 0.12em 0.35em;
      border-radius: 4px;
    }

    .md-content pre {
      margin: 0.75rem 0;
      padding: 0.85rem 1rem;
      overflow-x: auto;
      background: #090b0f;
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 6px;
    }

    .md-content pre code {
      background: none;
      padding: 0;
      font-size: 0.85rem;
    }

    .md-content table {
      width: 100%;
      border-collapse: collapse;
      margin: 0.75rem 0;
      font-size: 0.9em;
    }

    .md-content th,
    .md-content td {
      border: 1px solid rgba(255, 255, 255, 0.16);
      padding: 0.45rem 0.65rem;
      text-align: left;
    }

    .md-content th {
      background: rgba(255, 255, 255, 0.08);
      color: #ffffff;
    }

    .md-content a {
      color: #7cc4fa;
      text-decoration: underline;
    }

    .md-content hr {
      border: 0;
      border-top: 1px solid rgba(255, 255, 255, 0.16);
      margin: 0.85rem 0;
    }

    .md-content img,
    .scroll-card img {
      display: block;
      max-width: 100%;
      max-height: 44vh;
      object-fit: cover;
      border-radius: 6px;
      background: #181c24;
    }

    .scroll-card figure {
      margin: 0;
    }

    .scroll-card figcaption {
      margin-top: 0.4rem;
      font-size: 0.82rem;
      color: rgba(244, 246, 251, 0.65);
    }

    @media (max-width: 680px) {
      .scroll-card.has-media {
        grid-template-columns: 1fr;
      }
      .scroll-card.align-left,
      .scroll-card.align-right {
        justify-self: center;
        margin-left: 0;
        margin-right: 0;
      }
    }
  `;

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function sanitizeUrl(url) {
    const trimmed = (url || "").trim();
    if (/^(https?:|\/|\.|#)/i.test(trimmed)) return trimmed;
    return "#";
  }

  function renderInline(text) {
    const codes = [];
    let out = text.replace(/`([^`]+)`/g, (_, code) => {
      const idx = codes.length;
      codes.push(`<code>${escapeHtml(code)}</code>`);
      return `\u0000CODE${idx}\u0000`;
    });

    out = escapeHtml(out);

    out = out.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, url) => {
      return `<img src="${sanitizeUrl(url)}" alt="${alt}" loading="lazy" />`;
    });

    out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
      return `<a href="${sanitizeUrl(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
    });

    out = out.replace(/\*\*\*([^*]+)\*\*\*/g, "<strong><em>$1</em></strong>");
    out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    out = out.replace(/~~([^~]+)~~/g, "<del>$1</del>");

    out = out.replace(/\u0000CODE(\d+)\u0000/g, (_, idx) => codes[Number(idx)] || "");
    return out;
  }

  function isTableSeparator(line) {
    return /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line.trim());
  }

  function splitTableRow(line) {
    let row = line.trim();
    if (row.startsWith("|")) row = row.slice(1);
    if (row.endsWith("|")) row = row.slice(0, -1);
    return row.split("|").map((cell) => cell.trim());
  }

  function parseMarkdown(md) {
    const lines = String(md || "").replace(/\r\n/g, "\n").split("\n");
    const html = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      if (!line.trim()) {
        i++;
        continue;
      }

      const fenceMatch = line.match(/^```([a-zA-Z0-9_-]*)\s*$/);
      if (fenceMatch) {
        const lang = fenceMatch[1];
        const codeLines = [];
        i++;
        while (i < lines.length && !/^```\s*$/.test(lines[i])) {
          codeLines.push(lines[i]);
          i++;
        }
        i++;
        const langClass = lang ? ` class="language-${escapeHtml(lang)}"` : "";
        html.push(`<pre><code${langClass}>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
        continue;
      }

      if (/^(\*\s*\*\s*\*|-{3,}|_{3,})\s*$/.test(line.trim())) {
        html.push("<hr />");
        i++;
        continue;
      }

      const headingMatch = line.match(/^(#{1,4})\s+(.*)$/);
      if (headingMatch) {
        const level = headingMatch[1].length;
        html.push(`<h${level}>${renderInline(headingMatch[2].trim())}</h${level}>`);
        i++;
        continue;
      }

      if (line.includes("|") && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
        const headers = splitTableRow(line);
        const aligns = splitTableRow(lines[i + 1]).map((cell) => {
          if (/^:-+:$/.test(cell)) return "center";
          if (/^-+:$/.test(cell)) return "right";
          if (/^:-+$/.test(cell)) return "left";
          return "";
        });
        i += 2;
        const bodyRows = [];
        while (i < lines.length && lines[i].trim() && lines[i].includes("|")) {
          bodyRows.push(splitTableRow(lines[i]));
          i++;
        }
        const ths = headers
          .map((h, idx) => {
            const al = aligns[idx] ? ` style="text-align:${aligns[idx]}"` : "";
            return `<th${al}>${renderInline(h)}</th>`;
          })
          .join("");
        const trs = bodyRows
          .map((cells) => {
            const tds = headers
              .map((_, idx) => {
                const al = aligns[idx] ? ` style="text-align:${aligns[idx]}"` : "";
                return `<td${al}>${renderInline(cells[idx] || "")}</td>`;
              })
              .join("");
            return `<tr>${tds}</tr>`;
          })
          .join("");
        html.push(`<table><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>`);
        continue;
      }

      if (/^>\s?/.test(line)) {
        const quoteLines = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) {
          quoteLines.push(lines[i].replace(/^>\s?/, ""));
          i++;
        }
        html.push(`<blockquote>${parseMarkdown(quoteLines.join("\n"))}</blockquote>`);
        continue;
      }

      if (/^\s*[-+*]\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*[-+*]\s+/.test(lines[i])) {
          items.push(`<li>${renderInline(lines[i].replace(/^\s*[-+*]\s+/, ""))}</li>`);
          i++;
        }
        html.push(`<ul>${items.join("")}</ul>`);
        continue;
      }

      if (/^\s*\d+\.\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
          items.push(`<li>${renderInline(lines[i].replace(/^\s*\d+\.\s+/, ""))}</li>`);
          i++;
        }
        html.push(`<ol>${items.join("")}</ol>`);
        continue;
      }

      const paraLines = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^(#{1,4}\s+|```|>\s?|\s*[-+*]\s+|\s*\d+\.\s+|(\*\s*\*\s*\*|-{3,}|_{3,})\s*$)/.test(lines[i]) &&
        !(lines[i].includes("|") && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
      ) {
        paraLines.push(lines[i]);
        i++;
      }
      html.push(`<p>${paraLines.map((l) => renderInline(l)).join("<br />")}</p>`);
    }

    return html.join("\n");
  }

  function extractFrontmatter(raw) {
    const match = String(raw || "").match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
    if (!match) return { meta: {}, body: String(raw || "") };

    const meta = {};
    for (const line of match[1].split(/\r?\n/)) {
      const kv = line.match(/^([a-zA-Z0-9_-]+)\s*:\s*(.*)$/);
      if (!kv) continue;
      const val = kv[2].trim().replace(/^["']|["']$/g, "");
      meta[kv[1]] = val;
    }
    return { meta, body: match[2] };
  }

  async function loadSectionMarkdown(sec) {
    if (sec.file) {
      try {
        const res = await fetch(sec.file, { cache: "no-store" });
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const raw = await res.text();
        return extractFrontmatter(raw);
      } catch (err) {
        console.warn(`[page-content] Failed to load ${sec.file}:`, err);
        return {
          meta: {},
          body: `> Could not load \`${escapeHtml(sec.file)}\`. Serve over HTTP/HTTPS and check the file path.`
        };
      }
    }

    if (typeof sec.markdown === "string" && sec.markdown.trim()) {
      return { meta: {}, body: sec.markdown };
    }

    const parts = [];
    if (sec.title) parts.push(`## ${sec.title}`);
    if (sec.body) parts.push(sec.body);
    return { meta: {}, body: parts.join("\n\n") };
  }

  const stage = document.createElement("div");
  stage.id = "scroll-stage";

  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }

  function smoothstep(edge0, edge1, x) {
    const t = clamp01((x - edge0) / Math.max(1e-6, edge1 - edge0));
    return t * t * (3 - 2 * t);
  }

  function getScrollProgress() {
    const shared = window.__corridorScroll;
    const scrollY =
      shared && typeof shared.smoothY === "number"
        ? shared.smoothY
        : window.scrollY || window.pageYOffset || 0;

    const maxScroll = Math.max(
      1,
      (document.documentElement.scrollHeight || document.body.scrollHeight || 1) -
        window.innerHeight
    );
    return clamp01(scrollY / maxScroll);
  }

  async function buildCards() {
    const count = SECTIONS.length;
    if (count === 0) return [];

    const loaded = await Promise.all(SECTIONS.map((sec) => loadSectionMarkdown(sec)));

    const availableSpan = Math.max(0.1, 1 - START_OFFSET);
    const step =
      count === 1
        ? availableSpan
        : Math.min(SLOT_SPAN, (availableSpan - SLOT_SPAN) / Math.max(1, count - 1));

    return SECTIONS.map((sec, index) => {
      const { meta, body } = loaded[index];
      const align = meta.align || sec.align || "center";
      const image = meta.image || sec.image || "";
      const caption = meta.caption || sec.caption || "";
      const hasMedia = Boolean(image);

      const card = document.createElement("article");
      card.className = `scroll-card align-${align}${hasMedia ? " has-media" : ""}`;

      const contentEl = document.createElement("div");
      contentEl.className = "md-content";
      contentEl.innerHTML = parseMarkdown(body);
      card.appendChild(contentEl);

      if (image) {
        const fig = document.createElement("figure");
        const img = document.createElement("img");
        img.src = image;
        img.alt = caption || sec.title || "";
        img.loading = "lazy";
        fig.appendChild(img);

        if (caption) {
          const cap = document.createElement("figcaption");
          cap.textContent = caption;
          fig.appendChild(cap);
        }
        card.appendChild(fig);
      }

      stage.appendChild(card);

      const start = START_OFFSET + index * step;
      const end = start + SLOT_SPAN;
      const fadeSpan = SLOT_SPAN * TRANSITION_SHARE;

      return { el: card, start, end, fadeSpan };
    });
  }

  function syncTrackHeight() {
    const track = document.getElementById("scroll-track");
    if (!track) return;
    const totalVh = Math.max(200, Math.round(SECTIONS.length * VH_PER_SECTION + 120));
    track.style.height = `${totalVh}vh`;
  }

  function updateCards(cards, progress) {
    for (const c of cards) {
      if (progress <= c.start || progress >= c.end) {
        c.el.style.opacity = "0";
        c.el.style.visibility = "hidden";
        continue;
      }

      const inAlpha = smoothstep(c.start, c.start + c.fadeSpan, progress);
      const outAlpha = 1 - smoothstep(c.end - c.fadeSpan, c.end, progress);
      const alpha = Math.min(inAlpha, outAlpha);

      const mid = (c.start + c.end) * 0.5;
      const halfSpan = Math.max(1e-6, (c.end - c.start) * 0.5);
      const localPos = (progress - mid) / halfSpan;

      const translateY = -localPos * 48;
      const scale = 0.94 + alpha * 0.06;

      c.el.style.visibility = alpha > 0.005 ? "visible" : "hidden";
      c.el.style.opacity = alpha.toFixed(4);
      c.el.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
    }
  }

  async function init() {
    if (!document.body) return;
    document.head.appendChild(style);
    syncTrackHeight();

    const cards = await buildCards();
    document.body.appendChild(stage);

    function tick() {
      const progress = getScrollProgress();
      if (window.__corridorScroll) {
        window.__corridorScroll.progress = progress;
      }
      updateCards(cards, progress);
      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();