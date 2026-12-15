(() => {
  // =========================================================================
  // EXTERNAL MARKDOWN SECTIONS (RETRO CORRIDOR STYLE)
  // Point `file` to any .md file. Optional frontmatter or section keys:
  //   align: "left" | "right" | "center"
  //   style: "retro" | "chalk" | "terminal"
  //   tilt: number (degrees, e.g. -6 or 5)
  //   image: "path.png"
  //   caption: "Figure caption"
  // =========================================================================
  const SECTIONS = [
    {
      file: "sections/product-vision.md",
      style: "chalk",
      tilt: -2
    },
    {
      file: "sections/why-matters.md",
      style: "chalk",
      tilt: 0
    },
    {
      file: "sections/probability-impact.md",
      style: "chalk",
      tilt: -2
    },
    {
      file: "sections/risk-ranking.md",
      style: "chalk",
      tilt: 2
    },
    {
      file: "sections/risks-1.md",
      style: "chalk",
      tilt: 0
    },
    {
      file: "sections/risks-2.md",
      style: "chalk",
      tilt: -2
    },
    {
      file: "sections/risks-3.md",
      style: "chalk",
      tilt: 0
    },
    {
      file: "sections/personas-1.md",
      style: "chalk",
      tilt: 2
    },
    {
      file: "sections/personas-2.md",
      style: "chalk",
      tilt: 0
    },
    {
      file: "sections/personas-3.md",
      style: "chalk",
      tilt: -2
    },
    {
      file: "sections/epic-user-theme.md",
      style: "chalk",
      tilt: 0
    },
	  {
      file: "sections/acceptance-1.md",
      style: "chalk",
      tilt: 2
    },
    {
      file: "sections/acceptance-2.md",
      style: "chalk",
      tilt: 0
    },
    {
      file: "sections/acceptance-3.md",
      style: "chalk",
      tilt: -2
    },
  ];

  const SLOT_SPAN = 0.04;
  const TRANSITION_SHARE = 0.35;
  const START_OFFSET = 0.04;
  const VH_PER_SECTION = 90;
  const EXIT_DEPTH = 900;

  const style = document.createElement("style");
  style.textContent = `
    #scroll-stage {
      position: fixed;
      inset: 0;
      z-index: 2;
      pointer-events: none;
      perspective: 750px;
      perspective-origin: 50% 50%;
      overflow: hidden;
    }

    .corridor-section {
      position: absolute;
      top: 50%;
      left: 50%;
      width: min(760px, 88vw);
      max-height: 78vh;
      overflow-y: auto;
      display: grid;
      gap: 1.15rem;
      align-items: center;
      image-rendering: pixelated;
      image-rendering: crisp-edges;
      transform-style: preserve-3d;
      will-change: transform, opacity;
      opacity: 0;
      visibility: hidden;
    }

    .corridor-section.has-media {
      grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.95fr);
    }

    .corridor-section.style-retro {
      font-family: "Comic Sans MS", "Chalkboard SE", "Trebuchet MS", cursive, sans-serif;
      color: #18d818;
      text-shadow: 2px 2px 0 #052e05, -1px -1px 0 #052e05;
    }

    .corridor-section.style-chalk {
      font-family: "Times New Roman", Georgia, serif;
      color: #f2efe4;
      text-shadow: 2px 2px 0 #0c0d10, 0 0 8px rgba(0, 0, 0, 0.85);
    }

    .corridor-section.style-terminal {
      font-family: "Courier New", Courier, monospace;
      color: #e5c100;
      text-shadow: 2px 2px 0 #0d0f14, -1px -1px 0 #0d0f14;
    }

    .corridor-md > *:first-child { margin-top: 0; }
    .corridor-md > *:last-child { margin-bottom: 0; }

    .corridor-md h1,
    .corridor-md h2,
    .corridor-md h3,
    .corridor-md h4 {
      line-height: 1.15;
      margin: 0.65rem 0 0.35rem;
      letter-spacing: 0.02em;
    }

    .corridor-md h1 { font-size: clamp(1.7rem, 3.2vw, 2.5rem); }
    .corridor-md h2 { font-size: clamp(1.35rem, 2.4vw, 1.95rem); }
    .corridor-md h3 { font-size: clamp(1.1rem, 1.8vw, 1.45rem); }

    .corridor-md p {
      margin: 0.45rem 0;
      font-size: clamp(1rem, 1.45vw, 1.2rem);
      line-height: 1.42;
    }

    .corridor-md ul,
    .corridor-md ol {
      margin: 0.45rem 0 0.45rem 1.35rem;
      font-size: clamp(0.95rem, 1.35vw, 1.12rem);
      line-height: 1.4;
    }

    .corridor-md li {
      margin: 0.2rem 0;
    }

    .corridor-md blockquote {
      margin: 0.6rem 0;
      padding: 0.4rem 0.75rem;
      border-left: 3px solid currentColor;
      background: rgba(12, 13, 16, 0.55);
      font-style: italic;
    }

    .corridor-md code {
      font-family: "Courier New", Courier, monospace;
      font-size: 0.9em;
      background: rgba(12, 13, 16, 0.72);
      border: 1px solid rgba(255, 255, 255, 0.2);
      padding: 0.08em 0.35em;
      text-shadow: none;
    }

    .corridor-md pre {
      margin: 0.6rem 0;
      padding: 0.7rem 0.85rem;
      overflow-x: auto;
      background: #0c0d10;
      border: 2px solid #4a290e;
      color: #18d818;
      text-shadow: none;
    }

    .corridor-md pre code {
      background: none;
      border: 0;
      padding: 0;
      font-size: 0.88rem;
    }

    .corridor-md table {
      width: 100%;
      border-collapse: collapse;
      margin: 0.6rem 0;
      background: rgba(12, 13, 16, 0.72);
      border: 2px solid #6b3e17;
      font-size: clamp(0.88rem, 1.2vw, 1.02rem);
      text-shadow: none;
    }

    .corridor-md th,
    .corridor-md td {
      border: 1px solid rgba(255, 255, 255, 0.22);
      padding: 0.4rem 0.6rem;
      text-align: left;
    }

    .corridor-md th {
      background: rgba(107, 62, 23, 0.45);
      color: #ffffff;
    }

    .corridor-md td {
      color: #f4f6fb;
    }

    .corridor-md a {
      color: #ff4444;
      text-decoration: underline;
    }

    .corridor-md hr {
      border: 0;
      border-top: 2px dashed currentColor;
      opacity: 0.5;
      margin: 0.7rem 0;
    }

    .corridor-section figure {
      margin: 0;
    }

    .corridor-section img {
      display: block;
      max-width: 100%;
      max-height: 46vh;
      object-fit: contain;
      image-rendering: pixelated;
      image-rendering: crisp-edges;
      filter: drop-shadow(3px 3px 0 #0c0d10);
    }

    .corridor-section figcaption {
      margin-top: 0.35rem;
      font-family: "Courier New", Courier, monospace;
      font-size: 0.85rem;
      color: #f4f6fb;
      text-shadow: 1px 1px 0 #0c0d10;
    }

    @media (max-width: 680px) {
      .corridor-section.has-media {
        grid-template-columns: 1fr;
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
    if (!trimmed || /^file:/i.test(trimmed)) return "#";
    if (/^(https?:\/\/|\/|\.|#)/i.test(trimmed)) return trimmed;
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
      const resolvedUrl = new URL(sec.file, window.location.href).href;
      try {
        const res = await fetch(resolvedUrl, { cache: "no-store" });
        if (!res.ok) {
          throw new Error(`HTTP ${res.status} for ${resolvedUrl}`);
        }
        const raw = await res.text();
        return extractFrontmatter(raw);
      } catch (err) {
        console.warn(`[page-content] Failed to load ${sec.file} (${resolvedUrl}):`, err);
        return {
          meta: {},
          body: `> Could not load \`${escapeHtml(sec.file)}\` (\`${escapeHtml(resolvedUrl)}\`).`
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

  function getAlignOffsetX(align) {
    const vw = window.innerWidth;
    if (align === "left") return -Math.min(180, vw * 0.14);
    if (align === "right") return Math.min(180, vw * 0.14);
    return 0;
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
      const styleName = meta.style || sec.style || "chalk";
      const tilt = Number(meta.tilt ?? sec.tilt ?? 0) || 0;
      const rawImage = meta.image || sec.image || "";
      const image = /^file:/i.test(rawImage.trim()) ? "" : rawImage.trim();
      const caption = meta.caption || sec.caption || "";
      const hasMedia = Boolean(image);

      const card = document.createElement("article");
      card.className = `corridor-section style-${styleName}${hasMedia ? " has-media" : ""}`;

      const contentEl = document.createElement("div");
      contentEl.className = "corridor-md";
      contentEl.innerHTML = parseMarkdown(body);
      card.appendChild(contentEl);

      if (image) {
        const fig = document.createElement("figure");
        const img = document.createElement("img");
        img.src = sanitizeUrl(image);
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

      return { el: card, start, end, fadeSpan, align, tilt };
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

      const baseX = getAlignOffsetX(c.align);
      const zOffset = -localPos * EXIT_DEPTH;
      const xOffset = baseX * (1 - Math.max(0, localPos) * 0.55);
      const yOffset = -localPos * 28;

      c.el.style.visibility = alpha > 0.005 ? "visible" : "hidden";
      c.el.style.opacity = alpha.toFixed(4);
      c.el.style.transform =
        `translate3d(-50%, -50%, 0) ` +
        `translate3d(${xOffset.toFixed(1)}px, ${yOffset.toFixed(1)}px, ${zOffset.toFixed(1)}px) ` +
        `rotate(${c.tilt}deg)`;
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
