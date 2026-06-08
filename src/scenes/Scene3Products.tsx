import React, { useEffect, useRef } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CanvasBackground } from "../components/CanvasBackground";
import { AnimatedChecklist, NarratorBox } from "../components/TextOverlay";
import { COLORS } from "../utils/colors";

// Scene 3: 18-35s (frames 540-1050) — Slow motion fruits + preparation + checklist
// Local frame: 0-510

export const Scene3Products: React.FC = () => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [480, 510], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const checklistDelay = 200;

  return (
    <AbsoluteFill>
      {/* Dark lush tropical BG */}
      <CanvasBackground type="fruits" />

      {/* Color grading overlay - cinematic teal-orange */}
      <AbsoluteFill
        style={{
          background: "linear-gradient(180deg, rgba(0,20,40,0.4) 0%, transparent 40%, rgba(40,10,0,0.3) 100%)",
          mixBlendMode: "multiply",
        }}
      />

      {/* Vignette */}
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.7) 100%)",
        }}
      />

      {/* Main cinematic title */}
      <div
        style={{
          position: "absolute",
          top: 80,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: interpolate(frame, [20, 50], [0, 1], { extrapolateRight: "clamp" }),
          transform: `translateY(${interpolate(frame, [20, 50], [30, 0], { extrapolateRight: "clamp" })}px)`,
        }}
      >
        <div
          style={{
            fontSize: 58,
            fontFamily: "'Arial Black', Arial, sans-serif",
            fontWeight: "900",
            background: `linear-gradient(135deg, ${COLORS.green}, ${COLORS.yellow})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            textShadow: "none",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
          }}
        >
          100% Natural
        </div>
        <div
          style={{
            fontSize: 30,
            color: "rgba(255,255,255,0.8)",
            fontFamily: "'Georgia', serif",
            fontStyle: "italic",
            marginTop: 8,
          }}
        >
          Ingredientes que cuidan tu salud
        </div>
      </div>

      {/* Central slow-motion fruit splash */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <FruitSplashCanvas frame={frame} />
      </div>

      {/* Checklist */}
      <div
        style={{
          position: "absolute",
          bottom: 420,
          left: 70,
          right: 70,
        }}
      >
        <AnimatedChecklist
          items={[
            "100% Natural",
            "Ingredientes frescos",
            "Preparado al momento",
            "Empaques biodegradables",
          ]}
          delay={checklistDelay}
          color={COLORS.white}
          checkColor={COLORS.green}
        />
      </div>

      {/* Narrator */}
      <div
        style={{
          position: "absolute",
          bottom: 80,
          left: 40,
          right: 40,
          opacity: interpolate(frame, [120, 160], [0, 1], { extrapolateRight: "clamp" }),
        }}
      >
        <NarratorBox text="Nuestros smoothies y nieves están elaborados con ingredientes 100% naturales, sin colorantes artificiales ni azúcares añadidos." />
      </div>

      {/* Fade in/out */}
      <AbsoluteFill style={{ background: "black", opacity: 1 - fadeIn }} />
      <AbsoluteFill style={{ background: "black", opacity: fadeOut }} />
    </AbsoluteFill>
  );
};

const FruitSplashCanvas: React.FC<{ frame: number }> = ({ frame }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { width, height } = useVideoConfig();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);

    // Slow motion effect - frame progress very slowly
    const t = frame * 0.3;

    // Water/juice splash
    drawSplash(ctx, width / 2, height * 0.48, t);

    // Falling fruits in slow motion
    const fruits = [
      { type: "mango", x: width * 0.2, baseY: height * 0.2, color: "#FFBB33", phase: 0 },
      { type: "pineapple", x: width * 0.5, baseY: height * 0.15, color: "#FFD700", phase: 30 },
      { type: "strawberry", x: width * 0.78, baseY: height * 0.22, color: "#FF6B6B", phase: 15 },
      { type: "lime", x: width * 0.15, baseY: height * 0.4, color: "#7CFC00", phase: 45 },
      { type: "papaya", x: width * 0.85, baseY: height * 0.35, color: "#FF8C00", phase: 20 },
      { type: "banana", x: width * 0.6, baseY: height * 0.28, color: "#FFE030", phase: 10 },
      { type: "chia", x: width * 0.4, baseY: height * 0.18, color: "#8B4513", phase: 35 },
    ];

    fruits.forEach((f, i) => {
      const slowT = (t + f.phase) % 300;
      const progress = slowT / 300;
      const fy = f.baseY + progress * height * 0.5;
      const fx = f.x + Math.sin(progress * Math.PI * 2 + i) * 50;
      const rotation = progress * Math.PI * 3 + i * 0.8;
      const fScale = 0.8 + Math.sin(progress * Math.PI) * 0.4;
      const opacity = Math.sin(progress * Math.PI) * 0.9 + 0.1;

      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.translate(fx, fy);
      ctx.rotate(rotation);
      ctx.scale(fScale, fScale);
      drawFruitDetailed(ctx, f.type, f.color, 45);
      ctx.restore();

      // Motion blur trail
      if (progress > 0.1) {
        for (let trail = 1; trail <= 3; trail++) {
          const trailFy = fy - trail * 25;
          const trailOpacity = opacity * (0.3 - trail * 0.08);
          if (trailOpacity > 0) {
            ctx.save();
            ctx.globalAlpha = trailOpacity;
            ctx.translate(fx, trailFy);
            ctx.rotate(rotation - trail * 0.15);
            ctx.scale(fScale * 0.9, fScale * 0.9);
            drawFruitDetailed(ctx, f.type, f.color, 45);
            ctx.restore();
          }
        }
      }
    });

    // Juice droplets
    for (let d = 0; d < 20; d++) {
      const dx = width * (0.1 + (d / 20) * 0.8);
      const dropT = (t + d * 15) % 200;
      const dropProgress = dropT / 200;
      const dy = height * 0.3 + dropProgress * height * 0.4;
      const dropOpacity = Math.sin(dropProgress * Math.PI) * 0.7;
      const dropColor = ["#FFBB33", "#FF6B6B", "#7CFC00", "#FF8C00"][d % 4];

      ctx.save();
      ctx.globalAlpha = dropOpacity;
      ctx.fillStyle = dropColor;
      ctx.beginPath();
      ctx.ellipse(dx, dy, 6, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }, [frame, width, height]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      style={{ position: "absolute", top: 0, left: 0 }}
    />
  );
};

function drawSplash(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  t: number
) {
  // Central juice explosion
  const splashRadius = 120 + Math.sin(t * 0.05) * 30;
  const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, splashRadius);
  grad.addColorStop(0, "rgba(124,252,0,0.3)");
  grad.addColorStop(0.5, "rgba(255,187,51,0.15)");
  grad.addColorStop(1, "transparent");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, splashRadius, 0, Math.PI * 2);
  ctx.fill();

  // Splash rays
  for (let i = 0; i < 12; i++) {
    const angle = (i * Math.PI * 2) / 12 + t * 0.03;
    const rayLen = 60 + Math.sin(t * 0.07 + i) * 30;
    const rayX = cx + Math.cos(angle) * rayLen;
    const rayY = cy + Math.sin(angle) * rayLen;
    const dropSize = 4 + Math.sin(t * 0.1 + i) * 2;

    ctx.save();
    ctx.globalAlpha = 0.4 + Math.sin(t * 0.05 + i) * 0.2;
    ctx.fillStyle = ["#7CFC00", "#FFD700", "#FF8C00", "#FF6B6B"][i % 4];
    ctx.beginPath();
    ctx.ellipse(rayX, rayY, dropSize, dropSize * 1.5, angle, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawFruitDetailed(
  ctx: CanvasRenderingContext2D,
  type: string,
  color: string,
  size: number
) {
  ctx.fillStyle = color;

  switch (type) {
    case "mango": {
      // Main body
      ctx.beginPath();
      ctx.ellipse(0, 5, size * 0.7, size, 0.2, 0, Math.PI * 2);
      ctx.fill();
      // Highlight
      ctx.fillStyle = "rgba(255,255,255,0.3)";
      ctx.beginPath();
      ctx.ellipse(-size * 0.2, -size * 0.2, size * 0.25, size * 0.35, -0.3, 0, Math.PI * 2);
      ctx.fill();
      // Stem
      ctx.strokeStyle = "#228B22";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, -size);
      ctx.lineTo(4, -size - 15);
      ctx.stroke();
      break;
    }
    case "pineapple": {
      ctx.fillStyle = "#FFD700";
      ctx.beginPath();
      ctx.ellipse(0, 10, size * 0.6, size * 0.85, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#CC9900";
      ctx.lineWidth = 2;
      for (let r = -2; r <= 2; r++) {
        ctx.beginPath();
        ctx.moveTo(r * 14, -size * 0.7);
        ctx.lineTo(r * 14 + 6, size * 0.7);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-size * 0.5 + r * 14, -size * 0.2 + r * 10);
        ctx.lineTo(size * 0.5 + r * 14, -size * 0.2 + r * 10);
        ctx.stroke();
      }
      ctx.fillStyle = "#2ECC40";
      for (let c = -2; c <= 2; c++) {
        ctx.beginPath();
        ctx.moveTo(c * 12, -size * 0.8);
        ctx.lineTo(c * 12 - 12, -size * 1.6 + Math.abs(c) * 10);
        ctx.lineTo(c * 12 + 12, -size * 1.6 + Math.abs(c) * 10);
        ctx.fill();
      }
      break;
    }
    case "strawberry": {
      ctx.fillStyle = "#FF3366";
      ctx.beginPath();
      ctx.arc(0, 5, size * 0.7, 0, Math.PI);
      ctx.lineTo(-size * 0.2, -size * 0.5);
      ctx.arc(-size * 0.2, -size * 0.5, size * 0.2, 0, Math.PI, true);
      ctx.arc(size * 0.2, -size * 0.5, size * 0.2, Math.PI, 0, true);
      ctx.lineTo(size * 0.2, 5);
      ctx.fill();
      ctx.fillStyle = "#FFFF00";
      for (let sx = -2; sx <= 2; sx++) {
        for (let sy = -1; sy <= 2; sy++) {
          ctx.beginPath();
          ctx.ellipse(sx * 12, sy * 12 + 5, 3, 4, 0.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.fillStyle = "#2ECC40";
      ctx.beginPath();
      ctx.ellipse(0, -size * 0.7, 8, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case "lime": {
      const lgrad = ctx.createRadialGradient(-size * 0.2, -size * 0.2, 0, 0, 0, size);
      lgrad.addColorStop(0, "#ADFF2F");
      lgrad.addColorStop(0.6, "#7CFC00");
      lgrad.addColorStop(1, "#3a8a00");
      ctx.fillStyle = lgrad;
      ctx.beginPath();
      ctx.arc(0, 0, size, 0, Math.PI * 2);
      ctx.fill();
      // Cross section lines
      ctx.strokeStyle = "rgba(255,255,255,0.2)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -size + 5);
      ctx.lineTo(0, size - 5);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-size + 5, 0);
      ctx.lineTo(size - 5, 0);
      ctx.stroke();
      break;
    }
    case "papaya": {
      ctx.fillStyle = "#FF8C00";
      ctx.beginPath();
      ctx.ellipse(0, 5, size * 0.7, size, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FFB347";
      ctx.beginPath();
      ctx.ellipse(-size * 0.15, -size * 0.1, size * 0.4, size * 0.55, -0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#2ECC40";
      for (let s = -1; s <= 1; s++) {
        ctx.beginPath();
        ctx.moveTo(s * 10, -size);
        ctx.lineTo(s * 10 - 10, -size - 30);
        ctx.lineTo(s * 10 + 10, -size - 30);
        ctx.fill();
      }
      break;
    }
    case "banana": {
      ctx.strokeStyle = color;
      ctx.lineWidth = size * 0.45;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(0, size * 0.8, size * 1.0, Math.PI * 1.25, Math.PI * 1.85);
      ctx.stroke();
      break;
    }
    case "chia": {
      // Chia seeds cluster
      ctx.fillStyle = "#4a3020";
      for (let ci = 0; ci < 8; ci++) {
        const ca = (ci * Math.PI * 2) / 8;
        const cr = size * 0.5;
        ctx.beginPath();
        ctx.ellipse(
          Math.cos(ca) * cr,
          Math.sin(ca) * cr,
          5, 7, ca, 0, Math.PI * 2
        );
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(0, 0, 7, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
  }
}
