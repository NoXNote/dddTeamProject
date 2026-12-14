(() => {
  const TEXTURES = {
    floor: "tunnel-images/floor.png",
    ceiling: "tunnel-images/ceiling.png",
    leftWall: "tunnel-images/left-wall.png",
    rightWall: "tunnel-images/right-wall.png"
  };

  const HALF_W = 3.0;
  const HALF_H = 2.2;
  const TILE_SCALE = 64;
  const FOCAL = 320;
  const SCROLL_SENSITIVITY = 0.015;
  const SMOOTHING = 0.07;
  const SCALE = 3;

  const canvas = document.createElement("canvas");
  canvas.id = "corridor";
  canvas.style.position = "fixed";
  canvas.style.top = "50%";
  canvas.style.left = "50%";
  canvas.style.transform = "translate(-50%, -50%)";
  canvas.style.display = "block";
  canvas.style.background = "#0d0f14";
  canvas.style.pointerEvents = "none";
  canvas.style.imageRendering = "pixelated";
  canvas.style.imageRendering = "crisp-edges";

  const ctx = canvas.getContext("2d");

  let width = 1;
  let height = 1;
  let imgData;
  let buf32;

  function resize() {
    const intScale = 1 + Math.max(1, Math.round(SCALE));
    width = Math.max(1, Math.floor(window.innerWidth / intScale));
    height = Math.max(1, Math.floor(window.innerHeight / intScale));

    canvas.width = width;
    canvas.height = height;
    canvas.style.width = `${width * intScale}px`;
    canvas.style.height = `${height * intScale}px`;

    ctx.imageSmoothingEnabled = false;
    imgData = ctx.createImageData(width, height);
    buf32 = new Uint32Array(imgData.data.buffer);
  }

  function makeFallback(colour) {
    const size = 128;
    const c = document.createElement("canvas");
    c.width = c.height = size;
    const g = c.getContext("2d");
    g.fillStyle = colour;
    g.fillRect(0, 0, size, size);
    g.strokeStyle = "rgba(255,255,255,0.15)";
    g.lineWidth = 2;
    g.strokeRect(1, 1, size - 2, size - 2);
    const d = g.getImageData(0, 0, size, size);
    return { w: size, h: size, data: d.data };
  }

  const surfaces = {
    floor: makeFallback("#262b36"),
    ceiling: makeFallback("#181c24"),
    leftWall: makeFallback("#3a2e2c"),
    rightWall: makeFallback("#2b3644")
  };

  let targetScrollY = 0;
  let smoothScrollY = 0;
  let camZ = 0;
  let lastRenderedCamZ = NaN;
  let needsRender = true;
  let scrollEl = null;

  const sharedScroll = (window.__corridorScroll = {
    rawY: 0,
    smoothY: 0,
    camZ: 0
  });

  function loadSurface(key, src) {
    if (!src) return;
    const img = new Image();
    try {
      const url = new URL(src, window.location.href);
      if (url.origin !== window.location.origin && url.protocol !== "file:") {
        img.crossOrigin = "anonymous";
      }
    } catch (_) {}

    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = img.naturalWidth || img.width;
      c.height = img.naturalHeight || img.height;
      const g = c.getContext("2d");
      g.drawImage(img, 0, 0);
      try {
        const d = g.getImageData(0, 0, c.width, c.height);
        surfaces[key] = { w: c.width, h: c.height, data: d.data };
        needsRender = true;
      } catch (err) {
        console.warn(`[corridor] Could not read pixels for ${src}:`, err);
      }
    };
    img.onerror = () => {
      console.warn(`[corridor] Failed to load texture: ${src}`);
    };
    img.src = src;
  }

  Object.entries(TEXTURES).forEach(([key, src]) => loadSurface(key, src));

  function wrap(v, max) {
    const m = Math.floor(v) % max;
    return m < 0 ? m + max : m;
  }

  function sample(tex, u, v, shade) {
    const tx = wrap(u * TILE_SCALE, tex.w);
    const ty = wrap(v * TILE_SCALE, tex.h);
    const idx = (ty * tex.w + tx) * 4;
    const d = tex.data;
    const r = Math.min(255, (d[idx] * shade) | 0);
    const g = Math.min(255, (d[idx + 1] * shade) | 0);
    const b = Math.min(255, (d[idx + 2] * shade) | 0);
    return (255 << 24) | (b << 16) | (g << 8) | r;
  }

  function getScrollY() {
    if (scrollEl && scrollEl !== document && scrollEl !== document.documentElement && scrollEl !== document.body) {
      return scrollEl.scrollTop || 0;
    }
    const se = document.scrollingElement;
    return (
      window.scrollY ||
      window.pageYOffset ||
      (se ? se.scrollTop : 0) ||
      document.documentElement.scrollTop ||
      document.body.scrollTop ||
      0
    );
  }

  function syncScrollTarget(e) {
    if (e && e.target && e.target !== document && e.target !== window) {
      scrollEl = e.target;
    }
    targetScrollY = getScrollY();
    sharedScroll.rawY = targetScrollY;
  }

  function render() {
    const cx = width * 0.5;
    const cy = height * 0.5;

    for (let y = 0; y < height; y++) {
      const dy = y - cy;
      const row = y * width;
      const isFloor = dy > 0;
      const planeY = isFloor ? HALF_H : -HALF_H;
      const zPlane = Math.abs(dy) > 0.25 ? (planeY * FOCAL) / dy : 1e6;

      const leftWallX = zPlane > 0.05 ? cx + (-HALF_W * FOCAL) / zPlane : -Infinity;
      const rightWallX = zPlane > 0.05 ? cx + (HALF_W * FOCAL) / zPlane : Infinity;

      for (let x = 0; x < width; x++) {
        const dx = x - cx;
        let z, u, v, tex;

        if (x < leftWallX) {
          tex = surfaces.leftWall;
          z = Math.abs(dx) > 0.25 ? (-HALF_W * FOCAL) / dx : 1e6;
          if (z <= 0.05) { buf32[row + x] = 0xff0d0f14; continue; }
          u = z + camZ;
          v = (dy * z) / FOCAL + HALF_H;
        } else if (x > rightWallX) {
          tex = surfaces.rightWall;
          z = Math.abs(dx) > 0.25 ? (HALF_W * FOCAL) / dx : 1e6;
          if (z <= 0.05) { buf32[row + x] = 0xff0d0f14; continue; }
          u = z + camZ;
          v = (dy * z) / FOCAL + HALF_H;
        } else {
          z = zPlane;
          if (z <= 0.05) { buf32[row + x] = 0xff0d0f14; continue; }
          tex = isFloor ? surfaces.floor : surfaces.ceiling;
          u = (dx * z) / FOCAL + HALF_W;
          v = z + camZ;
        }

        const shade = Math.max(0.08, Math.min(1.0, 1.0 - (z - 1.5) / 35));
        buf32[row + x] = sample(tex, u, v, shade);
      }
    }

    ctx.putImageData(imgData, 0, 0);
    lastRenderedCamZ = camZ;
  }

  function init() {
    if (!document.body) return;
    document.body.prepend(canvas);
    window.addEventListener("resize", () => {
      resize();
      needsRender = true;
    });
    document.addEventListener("scroll", syncScrollTarget, { passive: true, capture: true });
    resize();
    syncScrollTarget();
    smoothScrollY = targetScrollY;
    camZ = -smoothScrollY * SCROLL_SENSITIVITY;
    sharedScroll.smoothY = smoothScrollY;
    sharedScroll.camZ = camZ;

    let last = performance.now();
    function loop(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      const latestScrollY = getScrollY();
      if (latestScrollY !== targetScrollY) {
        targetScrollY = latestScrollY;
        sharedScroll.rawY = targetScrollY;
      }

      const factor = 1 - Math.exp(-SMOOTHING * 60 * dt);
      smoothScrollY += (targetScrollY - smoothScrollY) * factor;
      if (Math.abs(targetScrollY - smoothScrollY) < 0.25) {
        smoothScrollY = targetScrollY;
      }

      camZ = -smoothScrollY * SCROLL_SENSITIVITY;
      sharedScroll.smoothY = smoothScrollY;
      sharedScroll.camZ = camZ;

      if (needsRender || Math.abs(camZ - lastRenderedCamZ) > 0.0001) {
        render();
        needsRender = false;
      }

      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();