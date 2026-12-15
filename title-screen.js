(() => {
  // =========================================================================
  // HARD-CODED CONFIGURATION
  // Set `src` on any text item to use your own PNG (e.g. "baldis-text.png").
  // Leave `src` blank ("") to use the fallback text renderer.
  // =========================================================================
  const CONFIG = {
    stageWidth: 800,
    stageHeight: 600,
    fov: 650,

    // Scroll depth & fade behaviour (driven by shared corridor scroll)
    scrollDepthScale: 1.2,
    scrollFadeDistance: 700,

    // Set your PNG path here, e.g. "baldi.png"
    baldi: {
      src: "splash-images/simon.png",
      x: 300,
      y: 600,
      z: 0,
      scale: 0.7,
      rotX: 0,
      rotY: 0,
      rotZ: 0,
      motion: {
        speed: 0.7,
        moveX: 8,
        moveY: 5,
        moveZ: 12,
        swingX: 2,
        swingY: 6,
        swingZ: 2
      }
    },

    blackboard: {
      x: 530,
      y: 260,
      z: -40,
      width: 310,
      height: 175,
      depth: 28,
      rotX: -5,
      rotY: -18,
      rotZ: 2,
      faceColour: "#0c0d10",
      borderColour: "#6b3e17",
      sideColour: "#4a290e",
      backColour: "#2e1908",
      motion: {
        speed: 0.55,
        moveX: 6,
        moveY: 4,
        moveZ: 14,
        swingX: 2.5,
        swingY: 5,
        swingZ: 1.5
      }
    },

    extrudedTexts: [
      {
        src: "splash-images/yumtext.png",
        width: 110,
        height: 44,
        text: "YUM!",
        x: 575,
        y: 250,
        z: -15,
        font: "bold 36px 'Comic Sans MS', 'Trebuchet MS', sans-serif",
        fill: "#12b8a6",
        extrudeColour: "#064e47",
        extrudeDepth: 14,
        extrudeSteps: 16,
        rotX: 0,
        rotY: -16,
        rotZ: -10,
        motion: {
          speed: 0.85,
          moveX: 5,
          moveY: 5,
          moveZ: 10,
          swingX: 3,
          swingY: 6,
          swingZ: 4
        }
      },
      {
        src: "splash-images/histext.png",
        width: 300,
        height: 30,
        text: "HISTORICALITY",
        x: 530,
        y: 325,
        z: 5,
        font: "bold 34px 'Arial Black', Impact, sans-serif",
        fill: "#18b818",
        extrudeColour: "#095409",
        extrudeDepth: 16,
        extrudeSteps: 18,
        rotX: 6,
        rotY: -14,
        rotZ: 32,
        motion: {
          speed: 0.65,
          moveX: 6,
          moveY: 4,
          moveZ: 12,
          swingX: 3,
          swingY: 5,
          swingZ: 3
        }
      },
      {
        src: "splash-images/12text.png",
        width: 140,
        height: 40,
        text: "123",
        x: 425,
        y: 410,
        z: 15,
        font: "bold 38px 'Arial Black', sans-serif",
        fill: "#e5c100",
        extrudeColour: "#7a6300",
        extrudeDepth: 16,
        extrudeSteps: 18,
        rotX: 8,
        rotY: -50,
        rotZ: 55,
        motion: {
          speed: 0.75,
          moveX: 7,
          moveY: 5,
          moveZ: 10,
          swingX: 3,
          swingY: 6,
          swingZ: 4
        }
      }
    ],

    texts: [
      {
        src: "splash-images/simonstext.png",
        width: 210,
        height: 60,
        text: "Simons'",
        x: 250,
        y: 115,
        z: 20,
        font: "68px 'Comic Sans MS', 'Chalkboard SE', cursive",
        fill: "#00c800",
        rotX: 0,
        rotY: 8,
        rotZ: -14,
        scale: 1,
        motion: {
          speed: 0.7,
          moveX: 7,
          moveY: 4,
          moveZ: 10,
          swingX: 2,
          swingY: 5,
          swingZ: 3
        }
      },
      {
        src: "splash-images/basicstext.png",
        width: 290,
        height: 60,
        text: "BASICS",
        x: 475,
        y: 120,
        z: 0,
        font: "76px 'Times New Roman', Georgia, serif",
        fill: "#000000",
        rotX: 0,
        rotY: -4,
        rotZ: 0,
        scale: 1,
        motion: {
          speed: 0.55,
          moveX: 5,
          moveY: 3,
          moveZ: 8,
          swingX: 1.5,
          swingY: 4,
          swingZ: 1.5
        }
      },
      {
        src: "",
        width: 80,
        height: 28,
        text: "V0.0.0",
        x: 668,
        y: 132,
        z: 0,
        font: "20px 'Times New Roman', Georgia, serif",
        fill: "#000000",
        rotX: 0,
        rotY: -6,
        rotZ: 0,
        scale: 1,
        motion: {
          speed: 0.65,
          moveX: 4,
          moveY: 3,
          moveZ: 8,
          swingX: 1.5,
          swingY: 4,
          swingZ: 2
        }
      },
      {
        src: "splash-images/inedutext.png",
        width: 480,
        height: 54,
        text: "in Education and Learning",
        x: 415,
        y: 185,
        z: 5,
        font: "italic 42px 'Comic Sans MS', 'Trebuchet MS', cursive",
        fill: "#ff0000",
        rotX: 0,
        rotY: -6,
        rotZ: -1,
        scale: 1,
        motion: {
          speed: 0.72,
          moveX: 6,
          moveY: 4,
          moveZ: 9,
          swingX: 2,
          swingY: 5,
          swingZ: 2
        }
      },
      {
        src: "splash-images/tmtext.png",
        width: 30,
        height: 20,
        text: "TM",
        x: 680,
        y: 162,
        z: 5,
        font: "bold 18px Arial, sans-serif",
        fill: "#ff0000",
        rotX: 0,
        rotY: -8,
        rotZ: 0,
        scale: 1,
        motion: {
          speed: 0.8,
          moveX: 4,
          moveY: 3,
          moveZ: 8,
          swingX: 1.5,
          swingY: 4,
          swingZ: 2
        }
      },
      {
        src: "",
        width: 260,
        height: 24,
        text: "University of Hull Team 1",
        x: 125,
        y: 582,
        z: 0,
        font: "16px 'Courier New', monospace",
        fill: "#000000",
        rotX: 0,
        rotY: 0,
        rotZ: 0,
        scale: 1,
        motion: {
          speed: 0.5,
          moveX: 3,
          moveY: 1.5,
          moveZ: 4,
          swingX: 0.5,
          swingY: 1,
          swingZ: 0.5
        }
      }
    ]
  };
  // =========================================================================

  const DEG2RAD = Math.PI / 180;

  const canvas = document.createElement("canvas");
  canvas.style.position = "fixed";
  canvas.style.inset = "0";
  canvas.style.width = "100vw";
  canvas.style.height = "100vh";
  canvas.style.display = "block";
  canvas.style.zIndex = "1";
  canvas.style.pointerEvents = "none";
  const ctx = canvas.getContext("2d");

  function getActiveScrollY() {
    const shared = window.__corridorScroll;
    if (shared && typeof shared.smoothY === "number") {
      return shared.smoothY;
    }
    return (
      window.scrollY ||
      window.pageYOffset ||
      (document.scrollingElement ? document.scrollingElement.scrollTop : 0) ||
      0
    );
  }

  function getScrollZOffset(scrollY) {
    return -scrollY * (CONFIG.scrollDepthScale || 0);
  }

  function getScrollAlpha(scrollY) {
    const fadeDist = Math.max(1, CONFIG.scrollFadeDistance || 700);
    return Math.max(0, Math.min(1, 1 - scrollY / fadeDist));
  }

  function loadImg(src, onLoad) {
    if (!src) return null;
    const img = new Image();
    img.onload = () => onLoad(img);
    img.src = src;
    return img;
  }

  let baldiImg = null;
  loadImg(CONFIG.baldi.src, (img) => { baldiImg = img; });

  CONFIG.texts.forEach((item) => {
    item._img = null;
    loadImg(item.src, (img) => { item._img = img; });
  });

  CONFIG.extrudedTexts.forEach((item) => {
    item._img = null;
    item._silhouette = null;
    loadImg(item.src, (img) => {
      item._img = img;
      // Build a tinted silhouette once for fast extruded back-layers
      const w = img.naturalWidth || img.width || 1;
      const h = img.naturalHeight || img.height || 1;
      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const octx = off.getContext("2d");
      octx.imageSmoothingEnabled = false;
      octx.drawImage(img, 0, 0, w, h);
      octx.globalCompositeOperation = "source-in";
      octx.fillStyle = item.extrudeColour || "#000000";
      octx.fillRect(0, 0, w, h);
      item._silhouette = off;
    });
  });

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    ctx.imageSmoothingEnabled = false;
  }

  function getAnimatedPose(item, t, scrollZOffset = 0) {
    const m = item.motion || {};
    const sp = m.speed || 0.6;
    const p = t * sp;

    return {
      x: (item.x || 0) + Math.sin(p) * (m.moveX || 0),
      y: (item.y || 0) + Math.sin(p * 0.8 + 1.1) * (m.moveY || 0),
      z: (item.z || 0) + Math.sin(p * 0.6 + 2.2) * (m.moveZ || 0) + scrollZOffset,
      rotX: (item.rotX || 0) + Math.sin(p * 0.9 + 0.5) * (m.swingX || 0),
      rotY: (item.rotY || 0) + Math.sin(p) * (m.swingY || 0),
      rotZ: (item.rotZ || 0) + Math.sin(p * 0.85 + 1.7) * (m.swingZ || 0)
    };
  }

  function rotate3D(x, y, z, rxDeg, ryDeg, rzDeg) {
    const rx = (rxDeg || 0) * DEG2RAD;
    const ry = (ryDeg || 0) * DEG2RAD;
    const rz = (rzDeg || 0) * DEG2RAD;

    const cx = Math.cos(rx), sx = Math.sin(rx);
    let y1 = y * cx - z * sx;
    let z1 = y * sx + z * cx;
    let x1 = x;

    const cy = Math.cos(ry), sy = Math.sin(ry);
    let x2 = x1 * cy + z1 * sy;
    let z2 = -x1 * sy + z1 * cy;
    let y2 = y1;

    const cz = Math.cos(rz), sz = Math.sin(rz);
    return {
      x: x2 * cz - y2 * sz,
      y: x2 * sz + y2 * cz,
      z: z2
    };
  }

  function projectToStage(wx, wy, wz) {
    const cx = CONFIG.stageWidth * 0.5;
    const cy = CONFIG.stageHeight * 0.5;
    const depth = Math.max(50, CONFIG.fov - wz);
    const k = CONFIG.fov / depth;
    return {
      x: cx + (wx - cx) * k,
      y: cy + (wy - cy) * k,
      z: wz,
      scale: k
    };
  }

  function poseProject(lx, ly, lz, pose) {
    const r = rotate3D(lx, ly, lz, pose.rotX, pose.rotY, pose.rotZ);
    return projectToStage(pose.x + r.x, pose.y + r.y, pose.z + r.z);
  }

  function drawPoly(pts, fill, stroke = null, lineWidth = 1) {
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
  }

  function draw3DBox(bb, t, scrollZOffset) {
    const pose = getAnimatedPose(bb, t, scrollZOffset);
    const hw = bb.width * 0.5;
    const hh = bb.height * 0.5;
    const hd = bb.depth * 0.5;

    const corners = [
      poseProject(-hw, -hh,  hd, pose),
      poseProject( hw, -hh,  hd, pose),
      poseProject( hw,  hh,  hd, pose),
      poseProject(-hw,  hh,  hd, pose),
      poseProject(-hw, -hh, -hd, pose),
      poseProject( hw, -hh, -hd, pose),
      poseProject( hw,  hh, -hd, pose),
      poseProject(-hw,  hh, -hd, pose)
    ];

    const faces = [
      { idx: [4, 5, 6, 7], fill: bb.backColour, stroke: null },
      { idx: [0, 4, 7, 3], fill: bb.sideColour, stroke: null },
      { idx: [1, 2, 6, 5], fill: bb.sideColour, stroke: null },
      { idx: [0, 1, 5, 4], fill: bb.sideColour, stroke: null },
      { idx: [3, 2, 6, 7], fill: bb.sideColour, stroke: null },
      { idx: [0, 1, 2, 3], fill: bb.faceColour, stroke: bb.borderColour }
    ];

    faces.sort((a, b) => {
      const za = a.idx.reduce((s, i) => s + corners[i].z, 0) / 4;
      const zb = b.idx.reduce((s, i) => s + corners[i].z, 0) / 4;
      return za - zb;
    });

    for (const f of faces) {
      const pts = f.idx.map((i) => corners[i]);
      const borderW = f.stroke ? Math.max(2, 8 * pts[0].scale) : 0;
      drawPoly(pts, f.fill, f.stroke, borderW);
    }
  }

  function applyPlaneTransform(pose, extraScale = 1) {
    const o = poseProject(0, 0, 0, pose);
    const px = poseProject(40, 0, 0, pose);
    const py = poseProject(0, 40, 0, pose);

    const ax = ((px.x - o.x) / 40) * extraScale;
    const ay = ((px.y - o.y) / 40) * extraScale;
    const bx = ((py.x - o.x) / 40) * extraScale;
    const by = ((py.y - o.y) / 40) * extraScale;

    ctx.transform(ax, ay, bx, by, o.x, o.y);
  }

  function drawExtrudedText(item, t, scrollZOffset) {
    const pose = getAnimatedPose(item, t, scrollZOffset);
    const steps = Math.max(1, item.extrudeSteps || 32);
    const depth = item.extrudeDepth || 14;
    const w = item.width || 120;
    const h = item.height || 40;

    ctx.imageSmoothingEnabled = false;

    for (let i = steps; i >= 1; i--) {
      const sliceZ = -(depth * (i / steps));
      const o = poseProject(0, 0, sliceZ, pose);
      const px = poseProject(40, 0, sliceZ, pose);
      const py = poseProject(0, 40, sliceZ, pose);

      ctx.save();
      ctx.transform(
        (px.x - o.x) / 40,
        (px.y - o.y) / 40,
        (py.x - o.x) / 40,
        (py.y - o.y) / 40,
        o.x,
        o.y
      );

      if (item._silhouette) {
        ctx.drawImage(item._silhouette, -w * 0.5, -h * 0.5, w, h);
      } else {
        ctx.font = item.font;
        ctx.fillStyle = item.extrudeColour;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(item.text, 0, 0);
      }
      ctx.restore();
    }

    ctx.save();
    applyPlaneTransform(pose, 1);
    if (item._img) {
      ctx.drawImage(item._img, -w * 0.5, -h * 0.5, w, h);
    } else {
      ctx.font = item.font;
      ctx.fillStyle = item.fill;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(item.text, 0, 0);
    }
    ctx.restore();
  }

  function drawText(item, t, scrollZOffset) {
    const pose = getAnimatedPose(item, t, scrollZOffset);
    const w = item.width || 160;
    const h = item.height || 40;

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    applyPlaneTransform(pose, item.scale || 1);

    if (item._img) {
      ctx.drawImage(item._img, -w * 0.5, -h * 0.5, w, h);
    } else {
      ctx.font = item.font;
      ctx.fillStyle = item.fill;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(item.text, 0, 0);
    }
    ctx.restore();
  }

  function drawBaldi(b, t, scrollZOffset) {
    const pose = getAnimatedPose(b, t, scrollZOffset);
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    applyPlaneTransform(pose, b.scale || 1);

    if (baldiImg) {
      const w = baldiImg.naturalWidth || baldiImg.width;
      const h = baldiImg.naturalHeight || baldiImg.height;
      ctx.drawImage(baldiImg, -w / 2, -h);
    } else {
      ctx.fillStyle = "#222222";
      ctx.fillRect(-50, -200, 100, -250);
      ctx.fillStyle = "#222222";
      ctx.fillRect(-30, 0, 24, -300);
      ctx.fillRect(6, 0, 24, -300);
      ctx.fillStyle = "#e6cfa8";
      ctx.beginPath();
      ctx.arc(0, -500, 36, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function render(now) {
    const scrollY = getActiveScrollY();
    const alpha = getScrollAlpha(scrollY);
    const scrollZOffset = getScrollZOffset(scrollY);
    const t = now / 1000;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (alpha > 0.002) {
      const scale = Math.min(canvas.width / CONFIG.stageWidth, canvas.height / CONFIG.stageHeight);
      const offsetX = (canvas.width - CONFIG.stageWidth * scale) * 0.5;
      const offsetY = (canvas.height - CONFIG.stageHeight * scale) * 0.5;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(offsetX, offsetY);
      ctx.scale(scale, scale);

      draw3DBox(CONFIG.blackboard, t, scrollZOffset);
      CONFIG.extrudedTexts.forEach((item) => drawExtrudedText(item, t, scrollZOffset));
      drawBaldi(CONFIG.baldi, t, scrollZOffset);
      CONFIG.texts.forEach((item) => drawText(item, t, scrollZOffset));

      ctx.restore();
    }

    requestAnimationFrame(render);
  }

  function init() {
    if (!document.body) return;
    document.body.append(canvas);
    window.addEventListener("resize", resize);
    resize();
    requestAnimationFrame(render);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
