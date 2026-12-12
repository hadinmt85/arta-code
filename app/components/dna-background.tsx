"use client";

import { useEffect, useRef } from "react";

export type DnaVariant = "aurora" | "mesh" | "neon";

type DnaBackgroundProps = {
  variant: DnaVariant;
  className?: string;
  intensity?: number;
  speed?: number;
};

type AuroraParticle = {
  x: number;
  y: number;
  r: number;
  a: number;
  s: number;
  ph: number;
};

type MeshStar = {
  x: number;
  y: number;
  r: number;
  a: number;
  ph: number;
};

type AuroraState = { particles: AuroraParticle[] };
type MeshState = { stars: MeshStar[] };
type EmptyState = Record<string, never>;
type DnaState = AuroraState | MeshState | EmptyState;

const COLORS = ["#3ce4ff", "#3577ff", "#8b5cf6", "#f34279"];

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function rgba(hex: string, alpha: number) {
  const value = parseInt(hex.slice(1), 16);
  const r = (value >> 16) & 255;
  const g = (value >> 8) & 255;
  const b = value & 255;
  return `rgba(${r}, ${g}, ${b}, ${clamp(alpha, 0, 1)})`;
}

function mixHex(a: string, b: string, amount: number) {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const t = clamp(amount, 0, 1);
  const r = Math.round(((pa >> 16) & 255) * (1 - t) + ((pb >> 16) & 255) * t);
  const g = Math.round(((pa >> 8) & 255) * (1 - t) + ((pb >> 8) & 255) * t);
  const bl = Math.round((pa & 255) * (1 - t) + (pb & 255) * t);
  return `#${((1 << 24) | (r << 16) | (g << 8) | bl).toString(16).slice(1)}`;
}

function palette(amount: number) {
  const t = clamp(amount, 0, 1);
  if (t < 0.34) return mixHex(COLORS[0], COLORS[1], t / 0.34);
  if (t < 0.68) return mixHex(COLORS[1], COLORS[2], (t - 0.34) / 0.34);
  return mixHex(COLORS[2], COLORS[3], (t - 0.68) / 0.32);
}

function createState(variant: DnaVariant, width: number, height: number): DnaState {
  if (variant === "aurora") {
    return {
      particles: Array.from({ length: Math.max(18, Math.round(width / 32)) }, () => ({
        x: Math.random(),
        y: Math.random(),
        r: 0.6 + Math.random() * 1.6,
        a: 0.2 + Math.random() * 0.55,
        s: 0.15 + Math.random() * 0.5,
        ph: Math.random() * Math.PI * 2,
      })),
    };
  }

  if (variant === "mesh") {
    return {
      stars: Array.from({ length: Math.max(22, Math.round(width / 26)) }, () => ({
        x: Math.random(),
        y: Math.random(),
        r: 0.4 + Math.random() * 1.1,
        a: 0.08 + Math.random() * 0.22,
        ph: Math.random() * Math.PI * 2,
      })),
    };
  }

  return {};
}

function drawAurora(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  strength: number,
  state: DnaState,
) {
  const particles = (state as AuroraState).particles ?? [];
  ctx.save();
  ctx.globalCompositeOperation = "source-over";

  const blobs = [
    {
      x: width * (0.16 + Math.sin(time * 0.07) * 0.03),
      y: height * (0.34 + Math.cos(time * 0.09) * 0.05),
      r: height * 0.8,
      color: "#3577ff",
      alpha: 0.16,
    },
    {
      x: width * (0.8 + Math.cos(time * 0.06) * 0.03),
      y: height * (0.68 + Math.sin(time * 0.08) * 0.04),
      r: height * 0.68,
      color: "#8b5cf6",
      alpha: 0.13,
    },
    { x: width * 0.5, y: height * 0.08, r: height * 0.62, color: "#3ce4ff", alpha: 0.065 },
  ];

  for (const blob of blobs) {
    const gradient = ctx.createRadialGradient(blob.x, blob.y, 0, blob.x, blob.y, blob.r);
    gradient.addColorStop(0, rgba(blob.color, blob.alpha * strength));
    gradient.addColorStop(0.55, rgba(blob.color, blob.alpha * strength * 0.36));
    gradient.addColorStop(1, rgba(blob.color, 0));
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
  }

  const centerY = height * 0.52;
  const amplitude = Math.min(height * 0.2, 152);
  const wave = (Math.PI * 2 * 3) / Math.max(width, 1);
  const phase = time * 0.38;

  ctx.save();
  ctx.translate(width * 0.34, centerY);
  ctx.rotate(-0.14 + Math.sin(time * 0.055) * 0.022);
  ctx.translate(-width * 0.34, -centerY);
  ctx.globalCompositeOperation = "lighter";

  const gradient = ctx.createLinearGradient(0, 0, width, 0);
  gradient.addColorStop(0, rgba("#3ce4ff", 0.85 * strength));
  gradient.addColorStop(0.34, rgba("#3577ff", 0.9 * strength));
  gradient.addColorStop(0.68, rgba("#8b5cf6", 0.82 * strength));
  gradient.addColorStop(1, rgba("#f34279", 0.64 * strength));

  const xStart = -width * 0.08;
  const xEnd = width * 1.08;
  const step = Math.max(3, width / 440);

  for (let strand = 0; strand < 2; strand += 1) {
    ctx.beginPath();
    for (let x = xStart; x <= xEnd; x += step) {
      const modulation = 0.82 + 0.18 * Math.sin(x * 0.0034 + time * 0.22);
      const y = centerY + Math.sin(x * wave + phase + strand * Math.PI) * amplitude * modulation;
      if (x === xStart) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 16;
    ctx.globalAlpha = 0.075 * strength;
    ctx.shadowBlur = 34;
    ctx.shadowColor = rgba("#3577ff", 0.45);
    ctx.stroke();

    ctx.globalAlpha = 0.92 * strength;
    ctx.lineWidth = 2.7;
    ctx.shadowBlur = 18;
    ctx.shadowColor = rgba("#3ce4ff", 0.4);
    ctx.stroke();
  }

  const rungStep = Math.max(17, width / 84);
  for (let x = 0; x <= width; x += rungStep) {
    const angle = x * wave + phase;
    const modulation = 0.82 + 0.18 * Math.sin(x * 0.0034 + time * 0.22);
    const y1 = centerY + Math.sin(angle) * amplitude * modulation;
    const y2 = centerY + Math.sin(angle + Math.PI) * amplitude * modulation;
    const depth = Math.abs(Math.cos(angle));
    const rungColor = palette(x / Math.max(width, 1));

    ctx.globalAlpha = (0.035 + 0.14 * depth) * strength;
    ctx.strokeStyle = rungColor;
    ctx.lineWidth = 1.1;
    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.moveTo(x, y1);
    ctx.lineTo(x, y2);
    ctx.stroke();

    const nodeRadius = 1.2 + 1.7 * depth;
    ctx.globalAlpha = (0.22 + 0.44 * depth) * strength;
    ctx.fillStyle = rungColor;
    ctx.beginPath();
    ctx.arc(x, y1, nodeRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y2, nodeRadius * 0.84, 0, Math.PI * 2);
    ctx.fill();
  }

  for (const particle of particles) {
    const x = (((particle.x + Math.sin(time * particle.s + particle.ph) * 0.016) % 1) + 1) % 1;
    const y = (((particle.y + Math.cos(time * particle.s * 0.8 + particle.ph) * 0.013) % 1) + 1) % 1;
    const px = x * width;
    const py = y * height;
    const radius = particle.r * (width < 500 ? 0.7 : 1);
    const glow = ctx.createRadialGradient(px, py, 0, px, py, radius * 7);
    glow.addColorStop(0, rgba("#bdeeff", 0.45 * particle.a * strength));
    glow.addColorStop(1, rgba("#3577ff", 0));
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(px, py, radius * 7, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = rgba("#e5fbff", 0.56 * particle.a * strength);
    ctx.beginPath();
    ctx.arc(px, py, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
  ctx.restore();
}

function drawMesh(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  strength: number,
  state: DnaState,
) {
  const stars = (state as MeshState).stars ?? [];
  ctx.save();
  ctx.globalCompositeOperation = "lighter";

  for (const star of stars) {
    const twinkle = 0.55 + 0.45 * Math.sin(time * 0.6 + star.ph);
    ctx.fillStyle = rgba("#9fdcff", star.a * twinkle * strength);
    ctx.beginPath();
    ctx.arc(star.x * width, star.y * height, star.r, 0, Math.PI * 2);
    ctx.fill();
  }

  const centerX = width * 0.5;
  const centerY = height * 0.52;
  const span = width * 1.08;
  const radius = Math.min(height * 0.19, 112);
  const count = width < 560 ? 54 : 82;
  const turns = 2.9;
  const phaseBase = time * 0.18;

  const nodes: Array<{ x: number; y: number; z: number; t: number; depth: number }> = [];
  const pairs: Array<{ x: number; y1: number; y2: number; z: number; t: number }> = [];

  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.rotate(-0.17 + Math.sin(time * 0.045) * 0.018);
  ctx.translate(-centerX, -centerY);

  for (let i = 0; i < count; i += 1) {
    const t = i / (count - 1);
    const x = centerX + (t - 0.5) * span;
    const angle = t * Math.PI * 2 * turns + phaseBase;
    const y1 = centerY + Math.sin(angle) * radius;
    const y2 = centerY + Math.sin(angle + Math.PI) * radius;
    const z1 = Math.cos(angle);
    const z2 = Math.cos(angle + Math.PI);

    nodes.push({ x, y: y1, z: z1, t, depth: clamp((z1 + 1) / 2, 0, 1) });
    nodes.push({ x, y: y2, z: z2, t, depth: clamp((z2 + 1) / 2, 0, 1) });
    pairs.push({ x, y1, y2, z: Math.max(Math.abs(z1), Math.abs(z2)), t });
  }

  for (const pair of pairs) {
    const color = palette(pair.t);
    ctx.strokeStyle = rgba(color, (0.025 + 0.08 * pair.z) * strength);
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(pair.x, pair.y1);
    ctx.lineTo(pair.x, pair.y2);
    ctx.stroke();
  }

  for (let strand = 0; strand < 2; strand += 1) {
    for (let i = 0; i < count - 1; i += 1) {
      const a = nodes[i * 2 + strand];
      const b = nodes[(i + 1) * 2 + strand];
      const color = palette(i / count);
      ctx.strokeStyle = rgba(color, (0.035 + 0.09 * a.depth) * strength);
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
  }

  for (let i = 0; i < count - 1; i += 1) {
    const a = nodes[i * 2];
    const b = nodes[(i + 1) * 2 + 1];
    if (i % 2 === 0) {
      ctx.strokeStyle = rgba("#529dff", 0.028 * strength);
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
  }

  const sorted = [...nodes].sort((a, b) => a.z - b.z);
  const pulse = (time * 0.07) % 1;

  for (const node of sorted) {
    const distance = Math.abs(node.t - pulse);
    const boost = Math.max(0, 1 - distance * 15);
    const baseRadius = (1 + node.depth * 1.9) * (1 + boost * 0.7);
    const color = palette(node.t);

    ctx.fillStyle = rgba(color, (0.12 + node.depth * 0.45) * strength);
    ctx.beginPath();
    ctx.arc(node.x, node.y, baseRadius * 3.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = rgba(color, (0.3 + node.depth * 0.6) * strength);
    ctx.beginPath();
    ctx.arc(node.x, node.y, baseRadius, 0, Math.PI * 2);
    ctx.fill();

    if (boost > 0.55) {
      ctx.fillStyle = rgba("#ffffff", boost * 0.75 * strength);
      ctx.beginPath();
      ctx.arc(node.x, node.y, baseRadius * 0.55, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
  ctx.restore();
}

function drawNeon(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  strength: number,
) {
  ctx.save();
  ctx.globalCompositeOperation = "lighter";

  const glow = ctx.createRadialGradient(
    width * 0.2,
    height * 0.5,
    0,
    width * 0.2,
    height * 0.5,
    height * 0.72,
  );
  glow.addColorStop(0, rgba("#3577ff", 0.13 * strength));
  glow.addColorStop(0.52, rgba("#8b5cf6", 0.04 * strength));
  glow.addColorStop(1, rgba("#3577ff", 0));
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  const drawHelix = (
    centerX: number,
    amplitude: number,
    phaseOffset: number,
    alphaScale: number,
    lineWidth: number,
  ) => {
    const phase = time * 0.48 + phaseOffset;
    const wave = (Math.PI * 2 * 2.15) / Math.max(height, 1);
    const yStart = -height * 0.12;
    const yEnd = height * 1.12;
    const step = Math.max(3, height / 280);

    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, rgba("#3ce4ff", 0.7 * strength * alphaScale));
    gradient.addColorStop(0.42, rgba("#3577ff", 0.8 * strength * alphaScale));
    gradient.addColorStop(0.76, rgba("#8b5cf6", 0.62 * strength * alphaScale));
    gradient.addColorStop(1, rgba("#f34279", 0.42 * strength * alphaScale));

    for (let strand = 0; strand < 2; strand += 1) {
      ctx.beginPath();
      for (let y = yStart; y <= yEnd; y += step) {
        const x = centerX + Math.sin(y * wave + phase + strand * Math.PI) * amplitude;
        if (y === yStart) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = gradient;
      ctx.globalAlpha = 0.075 * strength * alphaScale;
      ctx.lineWidth = lineWidth * 7;
      ctx.shadowBlur = 30;
      ctx.shadowColor = rgba("#3577ff", 0.4);
      ctx.stroke();

      ctx.globalAlpha = 0.9 * strength * alphaScale;
      ctx.lineWidth = lineWidth;
      ctx.shadowBlur = 14;
      ctx.shadowColor = rgba("#3ce4ff", 0.32);
      ctx.stroke();
    }

    const rungStep = Math.max(19, height / 42);
    for (let y = 0; y <= height; y += rungStep) {
      const angle = y * wave + phase;
      const x1 = centerX + Math.sin(angle) * amplitude;
      const x2 = centerX + Math.sin(angle + Math.PI) * amplitude;
      const depth = Math.abs(Math.cos(angle));
      const color = palette(y / Math.max(height, 1));
      ctx.globalAlpha = (0.03 + 0.13 * depth) * strength * alphaScale;
      ctx.strokeStyle = color;
      ctx.lineWidth = 0.8;
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.moveTo(x1, y);
      ctx.lineTo(x2, y);
      ctx.stroke();

      ctx.globalAlpha = (0.2 + 0.45 * depth) * strength * alphaScale;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x1, y, 1 + depth * 1.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x2, y, 0.8 + depth * 1.3, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let spark = 0; spark < 3; spark += 1) {
      const progress = ((time * 0.055 + spark * 0.31 + phaseOffset * 0.12) % 1) * height;
      const angle = progress * wave + phase;
      const x = centerX + Math.sin(angle) * amplitude;
      const sparkGlow = ctx.createRadialGradient(x, progress, 0, x, progress, 18);
      sparkGlow.addColorStop(0, rgba("#dffbff", 0.65 * strength * alphaScale));
      sparkGlow.addColorStop(0.3, rgba("#3ce4ff", 0.25 * strength * alphaScale));
      sparkGlow.addColorStop(1, rgba("#3577ff", 0));
      ctx.fillStyle = sparkGlow;
      ctx.beginPath();
      ctx.arc(x, progress, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = rgba("#ffffff", 0.8 * strength * alphaScale);
      ctx.beginPath();
      ctx.arc(x, progress, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  drawHelix(width * 0.22, Math.min(width, height) * 0.125, 0, 1, 1.8);
  drawHelix(width * 0.82, Math.min(width, height) * 0.085, 1.6, 0.4, 1.2);

  ctx.restore();
}

function drawVariant(
  ctx: CanvasRenderingContext2D,
  variant: DnaVariant,
  width: number,
  height: number,
  time: number,
  strength: number,
  state: DnaState,
) {
  if (variant === "aurora") {
    drawAurora(ctx, width, height, time, strength, state);
  } else if (variant === "mesh") {
    drawMesh(ctx, width, height, time, strength, state);
  } else {
    drawNeon(ctx, width, height, time, strength);
  }
}

export default function DnaBackground({
  variant,
  className,
  intensity = 1,
  speed = 1,
}: DnaBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = motionQuery.matches;
    let width = 1;
    let height = 1;
    let state = createState(variant, width, height);
    let elapsed = 1.4;
    let last = performance.now();
    let raf = 0;
    let inView = true;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      drawVariant(ctx, variant, width, height, elapsed, intensity, state);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      state = createState(variant, width, height);
      if (reduced) draw();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView && reduced) draw();
      },
      { rootMargin: "120px" },
    );
    intersectionObserver.observe(canvas);

    const frame = (now: number) => {
      const delta = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!reduced && inView && !document.hidden) {
        elapsed += delta * speed;
        draw();
      }
      raf = requestAnimationFrame(frame);
    };

    if (reduced) {
      draw();
    } else {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }

    const onMotionChange = () => {
      reduced = motionQuery.matches;
      if (reduced) {
        cancelAnimationFrame(raf);
        raf = 0;
        draw();
      } else if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, [variant, intensity, speed]);

  return <canvas ref={canvasRef} className={`v-dna-bg ${className ?? ""}`.trim()} aria-hidden="true" />;
}
