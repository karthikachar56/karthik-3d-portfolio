import * as THREE from "three";
import type { ProjectItem } from "../data/portfolio";

/**
 * Generates a realistic brushed-metal linear grain roughness/bump texture
 * so titanium and champagne-brass rings catch directional studio highlights.
 */
export function createBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#888888";
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 2400; i++) {
    const y = Math.random() * 512;
    const len = 40 + Math.random() * 260;
    const x = Math.random() * 512;
    const v = 90 + Math.floor(Math.random() * 90);
    ctx.strokeStyle = `rgba(${v},${v},${v},${0.16 + Math.random() * 0.22})`;
    ctx.lineWidth = Math.random() * 1.4 + 0.4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 1);
  return tex;
}

/**
 * Builds a studio lighting environment texture via PMREMGenerator so
 * metallic and transmissive materials have believable softbox reflections.
 */
export function createStudioEnvironment(
  renderer: THREE.WebGLRenderer,
  mode: "nocturne" | "gallery",
): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();

  const isDark = mode === "nocturne";
  envScene.background = new THREE.Color(isDark ? "#0d121a" : "#e8e2d7");

  const addPanel = (
    w: number,
    h: number,
    color: string,
    intensity: number,
    pos: [number, number, number],
    lookAt: [number, number, number] = [0, 0, 0],
  ) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    mesh.position.set(...pos);
    mesh.lookAt(...lookAt);
    envScene.add(mesh);
  };

  // Warm key softbox
  addPanel(14, 10, "#fff0d6", isDark ? 2.8 : 2.2, [10, 9, 10]);
  // Cool architectural rim softbox
  addPanel(16, 8, isDark ? "#7cb6dc" : "#b9d4ea", isDark ? 2.2 : 1.7, [-11, 5, -8]);
  // Overhead diffused strip
  addPanel(20, 6, "#f7f3eb", isDark ? 1.5 : 2.4, [0, 14, 0]);
  // Subtle warm horizon bounce
  addPanel(18, 4, isDark ? "#c9a96e" : "#dcc7a1", isDark ? 1.0 : 1.2, [6, -6, 9]);

  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return rt.texture;
}

/**
 * Generates an editorial architectural 4:3 card texture for any project plate.
 * For featured projects with bespoke photography, the photo is composited with
 * crisp matte framing so every plate in the 3D gallery feels unified.
 */
export function createProjectPlateTexture(
  project: ProjectItem,
  loadedImg?: HTMLImageElement,
): THREE.CanvasTexture {
  const w = 1024;
  const h = 768;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  // Rich obsidian-slate architectural matte background
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#141923");
  bg.addColorStop(0.55, "#0e121a");
  bg.addColorStop(1, "#090c12");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  if (loadedImg) {
    // Cover-crop photo into upper frame area with refined editorial footer
    const imgH = 590;
    const scale = Math.max(w / loadedImg.width, imgH / loadedImg.height);
    const dw = loadedImg.width * scale;
    const dh = loadedImg.height * scale;
    const dx = (w - dw) / 2;
    const dy = (imgH - dh) / 2;

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, w, imgH);
    ctx.clip();
    ctx.drawImage(loadedImg, dx, dy, dw, dh);
    ctx.restore();

    // Subtle vignette fade into footer
    const fade = ctx.createLinearGradient(0, imgH - 130, 0, imgH);
    fade.addColorStop(0, "rgba(10,13,18,0)");
    fade.addColorStop(1, "rgba(10,13,18,0.92)");
    ctx.fillStyle = fade;
    ctx.fillRect(0, imgH - 130, w, 130);

    // Thin hairline divider
    ctx.strokeStyle = "rgba(201,169,110,0.35)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(46, imgH);
    ctx.lineTo(w - 46, imgH);
    ctx.stroke();

    // Footer caption
    ctx.fillStyle = "#c9a96e";
    ctx.font = '600 20px "JetBrains Mono", monospace';
    ctx.fillText(`${project.index}  ·  ${project.category.toUpperCase()}`, 48, 646);

    ctx.fillStyle = "#f4efe6";
    ctx.font = '700 44px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(project.title, 48, 704);

    ctx.fillStyle = "#9c968b";
    ctx.font = '500 20px "JetBrains Mono", monospace';
    const statusText = project.status.toUpperCase();
    const tw = ctx.measureText(statusText).width;
    ctx.fillText(statusText, w - 48 - tw, 646);
  } else {
    // Bespoke procedural architectural diagram artwork
    drawArchitecturalMotif(ctx, w, h, project);

    // Hairline border inside plate
    ctx.strokeStyle = "rgba(242,237,228,0.12)";
    ctx.lineWidth = 2;
    ctx.strokeRect(32, 32, w - 64, h - 64);

    // Top metadata
    ctx.fillStyle = project.accent;
    ctx.font = '600 22px "JetBrains Mono", monospace';
    ctx.fillText(`WORK ${project.index}`, 64, 92);

    const catText = project.category.toUpperCase();
    const cw = ctx.measureText(catText).width;
    ctx.fillStyle = "rgba(242,237,228,0.58)";
    ctx.fillText(catText, w - 64 - cw, 92);

    // Bottom title stack
    const titleGrad = ctx.createLinearGradient(0, 440, 0, h);
    titleGrad.addColorStop(0, "rgba(11,14,19,0)");
    titleGrad.addColorStop(0.55, "rgba(11,14,19,0.78)");
    titleGrad.addColorStop(1, "rgba(11,14,19,0.96)");
    ctx.fillStyle = titleGrad;
    ctx.fillRect(32, 440, w - 64, h - 472);

    ctx.fillStyle = "#f2ede4";
    ctx.font = '700 50px "Plus Jakarta Sans", sans-serif';
    wrapText(ctx, project.title, 64, 588, w - 128, 56);

    ctx.fillStyle = "#a39d92";
    ctx.font = '500 24px "Plus Jakarta Sans", sans-serif';
    const shortTag =
      project.tagline.length > 52 ? project.tagline.slice(0, 49) + "…" : project.tagline;
    ctx.fillText(shortTag, 64, 650);

    ctx.fillStyle = project.accent;
    ctx.font = '500 18px "JetBrains Mono", monospace';
    ctx.fillText(project.domainLabel, 64, 696);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
) {
  const words = text.split(" ");
  let line = "";
  let offsetY = y;
  for (let i = 0; i < words.length; i++) {
    const test = line + words[i] + " ";
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line.trim(), x, offsetY);
      line = words[i] + " ";
      offsetY += lineHeight;
    } else {
      line = test;
    }
  }
  ctx.fillText(line.trim(), x, offsetY);
}

function drawArchitecturalMotif(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  project: ProjectItem,
) {
  const cx = w / 2;
  const cy = 320;
  const accent = project.accent;

  // Soft radial light pool behind motif
  const pool = ctx.createRadialGradient(cx, cy, 20, cx, cy, 340);
  pool.addColorStop(0, hexAlpha(accent, 0.24));
  pool.addColorStop(0.55, hexAlpha(accent, 0.06));
  pool.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = pool;
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = hexAlpha(accent, 0.65);
  ctx.lineWidth = 2;

  switch (project.motif) {
    case "quads": {
      // 4 interconnected role portals (SkillBridge)
      const offsets = [
        [-115, -75],
        [115, -75],
        [-115, 75],
        [115, 75],
      ];
      ctx.strokeStyle = "rgba(242,237,228,0.18)";
      ctx.beginPath();
      ctx.moveTo(-115, -75);
      ctx.lineTo(115, -75);
      ctx.lineTo(115, 75);
      ctx.lineTo(-115, 75);
      ctx.closePath();
      ctx.moveTo(-115, -75);
      ctx.lineTo(115, 75);
      ctx.moveTo(115, -75);
      ctx.lineTo(-115, 75);
      ctx.stroke();
      offsets.forEach(([ox, oy], idx) => {
        ctx.fillStyle = idx === 0 ? hexAlpha(accent, 0.28) : "rgba(242,237,228,0.06)";
        ctx.strokeStyle = idx % 2 === 0 ? hexAlpha(accent, 0.85) : "rgba(242,237,228,0.45)";
        ctx.beginPath();
        ctx.roundRect(ox - 54, oy - 38, 108, 76, 12);
        ctx.fill();
        ctx.stroke();
      });
      break;
    }
    case "waveform": {
      // Acoustic voice ledger harmonic bars (Voice Khata)
      const count = 31;
      for (let i = 0; i < count; i++) {
        const t = i / (count - 1) - 0.5;
        const barH = 28 + Math.cos(t * Math.PI * 1.9) * Math.cos(t * Math.PI * 1.9) * 185 * (0.65 + 0.35 * Math.sin(i * 1.7));
        const x = t * 560;
        ctx.fillStyle = i % 3 === 0 ? hexAlpha(accent, 0.9) : "rgba(242,237,228,0.34)";
        ctx.beginPath();
        ctx.roundRect(x - 4, -barH / 2, 8, barH, 4);
        ctx.fill();
      }
      break;
    }
    case "frames": {
      // Dual interview frames with sync line (AI Interview Room)
      ctx.fillStyle = "rgba(242,237,228,0.05)";
      ctx.strokeStyle = "rgba(242,237,228,0.45)";
      ctx.beginPath();
      ctx.roundRect(-270, -110, 230, 220, 16);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = hexAlpha(accent, 0.14);
      ctx.strokeStyle = hexAlpha(accent, 0.9);
      ctx.beginPath();
      ctx.roundRect(40, -110, 230, 220, 16);
      ctx.fill();
      ctx.stroke();

      ctx.setLineDash([8, 8]);
      ctx.beginPath();
      ctx.moveTo(-40, 0);
      ctx.lineTo(40, 0);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(0, 0, 10, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case "radar": {
      // Concentric alert sweep rings (GyanGuru Alerts)
      for (let r = 45; r <= 195; r += 38) {
        ctx.strokeStyle = r === 159 ? hexAlpha(accent, 0.9) : "rgba(242,237,228,0.18)";
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = hexAlpha(accent, 0.2);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 195, -Math.PI * 0.35, -Math.PI * 0.05);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(82, -56, 8, 0, Math.PI * 2);
      ctx.arc(-58, 92, 6, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case "dossier": {
      // Stacked architectural CV sheets (AI Resume Builder)
      for (let s = 2; s >= 0; s--) {
        ctx.save();
        ctx.translate(s * 24 - 24, -s * 18 + 18);
        ctx.fillStyle = s === 0 ? "#181f2b" : "rgba(242,237,228,0.04)";
        ctx.strokeStyle = s === 0 ? hexAlpha(accent, 0.85) : "rgba(242,237,228,0.22)";
        ctx.beginPath();
        ctx.roundRect(-145, -135, 290, 270, 10);
        ctx.fill();
        ctx.stroke();
        if (s === 0) {
          ctx.fillStyle = accent;
          ctx.fillRect(-108, -95, 110, 12);
          ctx.fillStyle = "rgba(242,237,228,0.32)";
          for (let l = 0; l < 6; l++) {
            ctx.fillRect(-108, -56 + l * 28, l % 2 === 0 ? 210 : 160, 7);
          }
        }
        ctx.restore();
      }
      break;
    }
    case "seal": {
      // Ceremonial geometric rosette / crest (CertiCraft Studio PRO)
      for (let a = 0; a < 24; a++) {
        const ang = (a / 24) * Math.PI * 2;
        ctx.strokeStyle = a % 2 === 0 ? hexAlpha(accent, 0.82) : "rgba(242,237,228,0.25)";
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * 76, Math.sin(ang) * 76);
        ctx.lineTo(Math.cos(ang) * 155, Math.sin(ang) * 155);
        ctx.stroke();
      }
      ctx.strokeStyle = accent;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, 115, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = "rgba(242,237,228,0.5)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 72, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }
    case "ledger": {
      // Attendance status grid (SAMS)
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 9; c++) {
          const x = -225 + c * 52;
          const y = -110 + r * 48;
          const active = (r * 9 + c) % 4 !== 1;
          ctx.fillStyle = active ? hexAlpha(accent, 0.55 - (r * 0.06)) : "rgba(242,237,228,0.1)";
          ctx.beginPath();
          ctx.roundRect(x, y, 36, 30, 6);
          ctx.fill();
        }
      }
      break;
    }
    case "orbit": {
      // Elliptical learning orbits (AI Student Tutor)
      for (let e = 0; e < 3; e++) {
        ctx.save();
        ctx.rotate((e * Math.PI) / 3);
        ctx.strokeStyle = e === 0 ? hexAlpha(accent, 0.9) : "rgba(242,237,228,0.28)";
        ctx.beginPath();
        ctx.ellipse(0, 0, 210, 72, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(0, 0, 22, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case "timeline": {
      // Event scheduling lanes (Campus Event Hub)
      const bars = [
        [-220, -90, 210],
        [-90, -30, 280],
        [-190, 30, 170],
        [10, 90, 220],
      ];
      bars.forEach(([x, y, bw], i) => {
        ctx.fillStyle = i % 2 === 0 ? hexAlpha(accent, 0.72) : "rgba(242,237,228,0.2)";
        ctx.beginPath();
        ctx.roundRect(x, y, bw, 32, 16);
        ctx.fill();
      });
      ctx.strokeStyle = "rgba(242,237,228,0.22)";
      ctx.beginPath();
      ctx.moveTo(0, -140);
      ctx.lineTo(0, 150);
      ctx.stroke();
      break;
    }
    case "index": {
      // Precision horizontal grading bars (SRMS)
      const widths = [420, 340, 480, 290, 390];
      widths.forEach((bw, idx) => {
        const y = -110 + idx * 52;
        ctx.fillStyle = "rgba(242,237,228,0.08)";
        ctx.beginPath();
        ctx.roundRect(-240, y, 480, 22, 6);
        ctx.fill();
        ctx.fillStyle = idx === 2 ? accent : hexAlpha(accent, 0.58);
        ctx.beginPath();
        ctx.roundRect(-240, y, bw, 22, 6);
        ctx.fill();
      });
      break;
    }
    case "matrix":
    default: {
      // Quiz quadrant & precision nodes (MCQ Assessment Engine)
      for (let i = 0; i < 4; i++) {
        const y = -105 + i * 64;
        ctx.strokeStyle = i === 1 ? hexAlpha(accent, 0.9) : "rgba(242,237,228,0.25)";
        ctx.fillStyle = i === 1 ? hexAlpha(accent, 0.16) : "rgba(242,237,228,0.04)";
        ctx.beginPath();
        ctx.roundRect(-210, y, 420, 46, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = i === 1 ? accent : "rgba(242,237,228,0.35)";
        ctx.beginPath();
        ctx.arc(-176, y + 23, 9, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
  }

  ctx.restore();
}

/**
 * Generates an embossed frosted-glass plaque texture for a Certification slab.
 */
export function createCertificateTexture(
  code: string,
  title: string,
  subtitle: string,
): THREE.CanvasTexture {
  const w = 768;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, "#171d28");
  grad.addColorStop(1, "#0d1118");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = "rgba(201,169,110,0.5)";
  ctx.lineWidth = 3;
  ctx.strokeRect(24, 24, w - 48, h - 48);

  ctx.strokeStyle = "rgba(242,237,228,0.12)";
  ctx.lineWidth = 1;
  ctx.strokeRect(38, 38, w - 76, h - 76);

  ctx.fillStyle = "#c9a96e";
  ctx.font = '600 22px "JetBrains Mono", monospace';
  ctx.fillText(code, 64, 96);

  // Subtle decorative rosette mark
  ctx.strokeStyle = "rgba(201,169,110,0.55)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(w - 94, 90, 26, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(w - 94, 90, 14, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "#f2ede4";
  ctx.font = '700 40px "Plus Jakarta Sans", sans-serif';
  wrapText(ctx, title, 64, 224, w - 128, 48);

  ctx.fillStyle = "#9c968b";
  ctx.font = '500 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(subtitle, 64, 412);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function hexAlpha(hex: string, alpha: number): string {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}
