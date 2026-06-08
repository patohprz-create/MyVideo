import React, { useEffect, useRef } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";

interface CanvasBackgroundProps {
  type: "beach" | "tropical" | "particles" | "waves" | "fruits";
  opacity?: number;
}

export const CanvasBackground: React.FC<CanvasBackgroundProps> = ({
  type,
  opacity = 1,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, width, height);

    if (type === "beach") {
      drawBeach(ctx, width, height, frame);
    } else if (type === "tropical") {
      drawTropical(ctx, width, height, frame);
    } else if (type === "particles") {
      drawParticles(ctx, width, height, frame);
    } else if (type === "waves") {
      drawWaves(ctx, width, height, frame);
    } else if (type === "fruits") {
      drawFruits(ctx, width, height, frame);
    }
  }, [frame, width, height, type]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        opacity,
      }}
    />
  );
};

function drawBeach(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  frame: number
) {
  // Sky gradient
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.55);
  sky.addColorStop(0, "#1a90d9");
  sky.addColorStop(0.5, "#56c8e8");
  sky.addColorStop(1, "#a8e4f5");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h * 0.55);

  // Sun
  const sunX = w * 0.72;
  const sunY = h * 0.13;
  const sunGrad = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, 120);
  sunGrad.addColorStop(0, "#FFFDE7");
  sunGrad.addColorStop(0.3, "#FFD700");
  sunGrad.addColorStop(0.7, "#FF8C00aa");
  sunGrad.addColorStop(1, "transparent");
  ctx.fillStyle = sunGrad;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 120, 0, Math.PI * 2);
  ctx.fill();

  // Sun rays
  ctx.save();
  ctx.translate(sunX, sunY);
  for (let i = 0; i < 12; i++) {
    const angle = (i * Math.PI * 2) / 12 + frame * 0.005;
    ctx.save();
    ctx.rotate(angle);
    ctx.strokeStyle = "#FFD70066";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(90, 0);
    ctx.lineTo(160 + Math.sin(frame * 0.05 + i) * 10, 0);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();

  // Clouds
  drawCloud(ctx, w * 0.1 + Math.sin(frame * 0.002) * 20, h * 0.08, 160, 60);
  drawCloud(ctx, w * 0.6 + Math.cos(frame * 0.003) * 15, h * 0.05, 120, 45);
  drawCloud(ctx, w * 0.3 + Math.sin(frame * 0.004) * 10, h * 0.15, 100, 40);

  // Ocean
  const ocean = ctx.createLinearGradient(0, h * 0.52, 0, h * 0.72);
  ocean.addColorStop(0, "#006994");
  ocean.addColorStop(0.4, "#0096c7");
  ocean.addColorStop(1, "#00b4d8");
  ctx.fillStyle = ocean;
  ctx.fillRect(0, h * 0.52, w, h * 0.2);

  // Waves
  ctx.strokeStyle = "#ffffff55";
  ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    const y = h * 0.54 + i * 30;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 5) {
      const wy =
        y + Math.sin(x * 0.015 + frame * 0.08 + i * 1.2) * (10 + i * 4);
      if (x === 0) ctx.moveTo(x, wy);
      else ctx.lineTo(x, wy);
    }
    ctx.stroke();
  }

  // Beach sand
  const sand = ctx.createLinearGradient(0, h * 0.68, 0, h);
  sand.addColorStop(0, "#F4E1A0");
  sand.addColorStop(0.3, "#F4C97A");
  sand.addColorStop(1, "#E8A04B");
  ctx.fillStyle = sand;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.7);
  for (let x = 0; x <= w; x += 10) {
    ctx.lineTo(
      x,
      h * 0.7 + Math.sin(x * 0.01 + frame * 0.01) * 8
    );
  }
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Palm tree left
  drawPalmTree(ctx, w * 0.08, h * 0.75, 200, frame, false);
  // Palm tree right
  drawPalmTree(ctx, w * 0.92, h * 0.72, 220, frame, true);
}

function drawCloud(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.beginPath();
  ctx.ellipse(x, y, w * 0.5, h * 0.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(x + w * 0.25, y - h * 0.2, w * 0.35, h * 0.45, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(x - w * 0.25, y - h * 0.1, w * 0.3, h * 0.38, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawPalmTree(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  h: number,
  frame: number,
  flip: boolean
) {
  ctx.save();
  if (flip) {
    ctx.scale(-1, 1);
    x = -x;
  }
  const sway = Math.sin(frame * 0.02) * 5;

  // Trunk
  ctx.strokeStyle = "#8B5E3C";
  ctx.lineWidth = 22;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.bezierCurveTo(
    x + sway * 3,
    y - h * 0.4,
    x + sway * 5 + 20,
    y - h * 0.7,
    x + sway * 6 + 30,
    y - h
  );
  ctx.stroke();

  // Coconuts
  const cx = x + sway * 6 + 30;
  const cy = y - h;
  ctx.fillStyle = "#8B4513";
  ctx.beginPath();
  ctx.arc(cx - 12, cy + 15, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx + 12, cy + 20, 14, 0, Math.PI * 2);
  ctx.fill();

  // Fronds
  const frondColors = ["#1a7a25", "#2ECC40", "#228B22"];
  for (let i = 0; i < 5; i++) {
    const angle = (i * Math.PI * 2) / 5 + sway * 0.05;
    ctx.strokeStyle = frondColors[i % 3];
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    const endX = cx + Math.cos(angle) * 160;
    const endY = cy + Math.sin(angle) * 80 + 60;
    const cpX = cx + Math.cos(angle) * 80 + Math.sin(angle) * 30;
    const cpY = cy + Math.sin(angle) * 30 - 40;
    ctx.quadraticCurveTo(cpX, cpY, endX, endY);
    ctx.stroke();

    // Frond leaves
    ctx.lineWidth = 3;
    for (let j = 0; j < 6; j++) {
      const t = j / 6;
      const lx = cx + (endX - cx) * t;
      const ly = cy + (endY - cy) * t;
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.lineTo(lx + Math.cos(angle + 1.2) * 35, ly + Math.sin(angle + 1.2) * 25);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.lineTo(lx + Math.cos(angle - 1.2) * 35, ly + Math.sin(angle - 1.2) * 25);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawTropical(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  frame: number
) {
  // Dark lush background
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#0a2a0a");
  bg.addColorStop(0.5, "#0d3b1a");
  bg.addColorStop(1, "#1a5c2a");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Tropical leaves pattern
  const leafColors = [
    "#1a7a25",
    "#2ECC40",
    "#228B22",
    "#00C851",
    "#0a4a12",
  ];
  for (let i = 0; i < 8; i++) {
    const lx = (w / 8) * i + Math.sin(frame * 0.01 + i) * 20;
    const ly = h * 0.1 + Math.cos(frame * 0.008 + i * 0.7) * 30;
    ctx.fillStyle = leafColors[i % leafColors.length] + "88";
    drawLeaf(ctx, lx, ly, 120 + i * 10, frame * 0.005 + i * 0.4);
  }

  // Bottom leaves
  for (let i = 0; i < 6; i++) {
    const lx = (w / 6) * i + Math.cos(frame * 0.012 + i * 1.1) * 15;
    const ly = h * 0.88 + Math.sin(frame * 0.009 + i * 0.9) * 20;
    ctx.fillStyle = leafColors[i % leafColors.length] + "aa";
    drawLeaf(ctx, lx, ly, 100 + i * 8, Math.PI + frame * 0.005 + i * 0.5);
  }

  // Light beams
  ctx.save();
  for (let i = 0; i < 5; i++) {
    const bx = w * (0.1 + i * 0.2);
    const grad = ctx.createLinearGradient(bx, 0, bx + 60, h * 0.6);
    grad.addColorStop(0, `rgba(255,230,100,${0.04 + Math.sin(frame * 0.02 + i) * 0.02})`);
    grad.addColorStop(1, "transparent");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(bx, 0);
    ctx.lineTo(bx + 80, h * 0.6);
    ctx.lineTo(bx - 20, h * 0.6);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawLeaf(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  angle: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(size * 0.3, -size * 0.4, size * 0.8, -size * 0.3, size, 0);
  ctx.bezierCurveTo(size * 0.8, size * 0.3, size * 0.3, size * 0.4, 0, 0);
  ctx.fill();

  // Leaf vein
  ctx.strokeStyle = "rgba(255,255,255,0.3)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(size * 0.8, 0);
  ctx.stroke();
  ctx.restore();
}

function drawParticles(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  frame: number
) {
  const particles = [
    { x: 0.1, y: 0.9, color: "#FFD700", size: 8, speed: 0.3 },
    { x: 0.2, y: 0.7, color: "#FF8C00", size: 6, speed: 0.4 },
    { x: 0.35, y: 0.85, color: "#2ECC40", size: 10, speed: 0.25 },
    { x: 0.5, y: 0.95, color: "#FF69B4", size: 7, speed: 0.35 },
    { x: 0.65, y: 0.8, color: "#00CED1", size: 9, speed: 0.28 },
    { x: 0.8, y: 0.9, color: "#FFD700", size: 6, speed: 0.42 },
    { x: 0.9, y: 0.75, color: "#FF6B6B", size: 8, speed: 0.32 },
    { x: 0.15, y: 0.5, color: "#7CFC00", size: 5, speed: 0.38 },
    { x: 0.45, y: 0.6, color: "#FFBB33", size: 7, speed: 0.29 },
    { x: 0.75, y: 0.65, color: "#FF8C00", size: 6, speed: 0.36 },
    { x: 0.55, y: 0.4, color: "#2ECC40", size: 9, speed: 0.22 },
    { x: 0.88, y: 0.45, color: "#FFD700", size: 8, speed: 0.41 },
  ];

  particles.forEach((p, i) => {
    const px = w * p.x + Math.sin(frame * 0.02 + i) * 25;
    const py = ((h * p.y - frame * p.speed * 30) % (h * 1.1)) - h * 0.05;
    const alpha = 0.4 + Math.sin(frame * 0.05 + i * 0.7) * 0.3;

    ctx.save();
    ctx.globalAlpha = alpha;
    const grad = ctx.createRadialGradient(px, py, 0, px, py, p.size * 3);
    grad.addColorStop(0, p.color);
    grad.addColorStop(0.5, p.color + "88");
    grad.addColorStop(1, "transparent");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(px, py, p.size * 3, 0, Math.PI * 2);
    ctx.fill();

    // Small sparkle
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(px, py, p.size * 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
}

function drawWaves(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  frame: number
) {
  // Blue ocean gradient BG
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, "#003a5c");
  bg.addColorStop(0.4, "#006994");
  bg.addColorStop(0.7, "#0096c7");
  bg.addColorStop(1, "#00b4d8");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Wave layers
  const waveLayers = [
    { color: "#0096c7", alpha: 0.7, amplitude: 60, freq: 0.008, speed: 0.04, yOffset: 0.3 },
    { color: "#00b4d8", alpha: 0.6, amplitude: 45, freq: 0.01, speed: 0.06, yOffset: 0.45 },
    { color: "#48cae4", alpha: 0.5, amplitude: 35, freq: 0.012, speed: 0.08, yOffset: 0.58 },
    { color: "#90e0ef", alpha: 0.4, amplitude: 25, freq: 0.015, speed: 0.1, yOffset: 0.7 },
  ];

  waveLayers.forEach((wl) => {
    const waveY = h * wl.yOffset;
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let x = 0; x <= w; x += 4) {
      const y = waveY + Math.sin(x * wl.freq + frame * wl.speed) * wl.amplitude
        + Math.sin(x * wl.freq * 1.7 + frame * wl.speed * 0.7) * (wl.amplitude * 0.5);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fillStyle = wl.color;
    ctx.globalAlpha = wl.alpha;
    ctx.fill();
  });
  ctx.globalAlpha = 1;

  // Foam/sparkles on waves
  ctx.fillStyle = "rgba(255,255,255,0.6)";
  for (let i = 0; i < 20; i++) {
    const fx = (w / 20) * i + Math.sin(frame * 0.05 + i) * 10;
    const baseY = h * (0.3 + (i % 4) * 0.1);
    const fy = baseY + Math.sin(fx * 0.008 + frame * 0.06) * 45;
    ctx.beginPath();
    ctx.arc(fx, fy, 4 + Math.sin(frame * 0.1 + i) * 2, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawFruits(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  frame: number
) {
  // Background
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#0a2a0a");
  bg.addColorStop(1, "#1a3a1a");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Falling fruits
  const fruitData = [
    { type: "mango", x: 0.15, startFrame: 0, color: "#FFBB33" },
    { type: "pineapple", x: 0.35, startFrame: 15, color: "#FFD700" },
    { type: "strawberry", x: 0.55, startFrame: 8, color: "#FF6B6B" },
    { type: "lime", x: 0.75, startFrame: 22, color: "#7CFC00" },
    { type: "papaya", x: 0.9, startFrame: 5, color: "#FF8C00" },
    { type: "banana", x: 0.05, startFrame: 18, color: "#FFD700" },
  ];

  fruitData.forEach((fd, i) => {
    const elapsed = (frame - fd.startFrame + 600) % 180;
    const progress = elapsed / 180;
    const fx = w * fd.x + Math.sin(progress * Math.PI * 2 + i) * 40;
    const fy = -80 + h * progress * 1.3;
    const rotation = progress * Math.PI * 4 + i;
    const scale = 0.6 + Math.sin(progress * Math.PI) * 0.4;

    ctx.save();
    ctx.translate(fx, fy);
    ctx.rotate(rotation);
    ctx.scale(scale, scale);

    drawFruitShape(ctx, fd.type, fd.color);
    ctx.restore();
  });
}

function drawFruitShape(
  ctx: CanvasRenderingContext2D,
  type: string,
  color: string
) {
  ctx.fillStyle = color;
  switch (type) {
    case "mango":
      ctx.beginPath();
      ctx.ellipse(0, 0, 35, 50, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FF8C00";
      ctx.beginPath();
      ctx.ellipse(0, -10, 20, 30, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "pineapple":
      ctx.fillStyle = "#FFD700";
      ctx.beginPath();
      ctx.ellipse(0, 10, 28, 38, 0, 0, Math.PI * 2);
      ctx.fill();
      // Lines pattern
      ctx.strokeStyle = "#CC9900";
      ctx.lineWidth = 2;
      for (let r = -3; r <= 3; r++) {
        ctx.beginPath();
        ctx.moveTo(r * 9, -25);
        ctx.lineTo(r * 9 + 5, 50);
        ctx.stroke();
      }
      // Crown
      ctx.fillStyle = "#228B22";
      for (let c = -2; c <= 2; c++) {
        ctx.beginPath();
        ctx.moveTo(c * 10, -25);
        ctx.lineTo(c * 10 - 8, -65 + Math.abs(c) * 8);
        ctx.lineTo(c * 10 + 8, -65 + Math.abs(c) * 8);
        ctx.fill();
      }
      break;
    case "strawberry":
      ctx.fillStyle = "#FF3366";
      ctx.beginPath();
      ctx.arc(0, 5, 32, 0, Math.PI);
      ctx.lineTo(-8, -25);
      ctx.arc(-8, -25, 8, 0, Math.PI, true);
      ctx.arc(8, -25, 8, Math.PI, 0, true);
      ctx.lineTo(8, 5);
      ctx.fill();
      // Seeds
      ctx.fillStyle = "#FFFF00";
      for (let sx = -15; sx <= 15; sx += 12) {
        for (let sy = -10; sy <= 20; sy += 12) {
          if (sx * sx + (sy - 5) * (sy - 5) < 900) {
            ctx.beginPath();
            ctx.ellipse(sx, sy, 3, 4, 0.3, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      break;
    case "lime":
      ctx.fillStyle = "#7CFC00";
      ctx.beginPath();
      ctx.arc(0, 0, 32, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#5DBB63";
      ctx.beginPath();
      ctx.arc(-5, -5, 20, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "papaya":
      ctx.fillStyle = "#FF8C00";
      ctx.beginPath();
      ctx.ellipse(0, 5, 28, 42, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FFB347";
      ctx.beginPath();
      ctx.ellipse(-5, -5, 15, 25, -0.3, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "banana":
      ctx.strokeStyle = color;
      ctx.lineWidth = 22;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(0, 40, 45, Math.PI * 1.3, Math.PI * 1.85);
      ctx.stroke();
      break;
  }
}
