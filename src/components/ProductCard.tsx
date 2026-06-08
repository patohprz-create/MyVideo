import React, { useEffect, useRef } from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../utils/colors";

interface ProductProps {
  name: string;
  ingredients: string;
  color: string;
  glassColor: string;
  type: "smoothie" | "nieve";
  delay?: number;
  price?: string;
}

export const ProductCard: React.FC<ProductProps> = ({
  name,
  ingredients,
  color,
  glassColor,
  type,
  delay = 0,
  price,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const adjustedFrame = Math.max(0, frame - delay);

  const sc = spring({
    frame: adjustedFrame,
    fps,
    config: { damping: 12, stiffness: 80 },
  });

  const opacity = interpolate(adjustedFrame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  const float = Math.sin(frame * 0.04 + delay * 0.01) * 8;

  return (
    <div
      style={{
        transform: `scale(${sc}) translateY(${float}px)`,
        opacity,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
      }}
    >
      {/* Canvas-drawn product illustration */}
      <ProductCanvas
        type={type}
        color={color}
        glassColor={glassColor}
        frame={frame}
      />

      {/* Product info */}
      <div
        style={{
          background: `linear-gradient(135deg, rgba(0,0,0,0.85), rgba(10,10,10,0.9))`,
          border: `2px solid ${color}88`,
          borderRadius: 20,
          padding: "20px 28px",
          textAlign: "center",
          backdropFilter: "blur(12px)",
          boxShadow: `0 8px 30px ${color}33`,
          maxWidth: 400,
        }}
      >
        <div
          style={{
            fontSize: 36,
            color,
            fontFamily: "'Arial Black', sans-serif",
            fontWeight: "900",
            lineHeight: 1.1,
            textShadow: `0 0 20px ${color}88`,
            marginBottom: 8,
          }}
        >
          {name}
        </div>
        <div
          style={{
            fontSize: 26,
            color: "rgba(255,255,255,0.75)",
            fontFamily: "'Arial', sans-serif",
            lineHeight: 1.3,
            fontStyle: "italic",
          }}
        >
          {ingredients}
        </div>
        {price && (
          <div
            style={{
              marginTop: 12,
              fontSize: 42,
              color: COLORS.yellow,
              fontFamily: "'Arial Black', sans-serif",
              fontWeight: "900",
              textShadow: `0 0 15px ${COLORS.yellow}88`,
            }}
          >
            {price}
          </div>
        )}
      </div>
    </div>
  );
};

interface ProductCanvasProps {
  type: "smoothie" | "nieve";
  color: string;
  glassColor: string;
  frame: number;
}

const ProductCanvas: React.FC<ProductCanvasProps> = ({
  type,
  color,
  glassColor,
  frame,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const w = 240;
  const h = 320;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);

    if (type === "smoothie") {
      drawSmoothieGlass(ctx, w, h, color, glassColor, frame);
    } else {
      drawNievelCup(ctx, w, h, color, glassColor, frame);
    }
  }, [frame, color, glassColor, type]);

  return (
    <canvas
      ref={canvasRef}
      width={w}
      height={h}
      style={{ filter: `drop-shadow(0 10px 30px ${color}88)` }}
    />
  );
};

function drawSmoothieGlass(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  color: string,
  glassColor: string,
  frame: number
) {
  const cx = w / 2;
  const glassTop = 60;
  const glassBottom = h - 40;
  const topW = 80;
  const bottomW = 55;

  // Glass shadow
  ctx.fillStyle = "rgba(0,0,0,0.3)";
  ctx.beginPath();
  ctx.ellipse(cx, glassBottom + 20, 55, 15, 0, 0, Math.PI * 2);
  ctx.fill();

  // Smoothie liquid
  const liquidGrad = ctx.createLinearGradient(cx - topW, glassTop + 30, cx + topW, glassBottom);
  liquidGrad.addColorStop(0, color + "ff");
  liquidGrad.addColorStop(0.5, glassColor + "ee");
  liquidGrad.addColorStop(1, color + "cc");

  ctx.fillStyle = liquidGrad;
  ctx.beginPath();
  ctx.moveTo(cx - topW + 5, glassTop + 25);
  ctx.lineTo(cx - bottomW, glassBottom);
  ctx.lineTo(cx + bottomW, glassBottom);
  ctx.lineTo(cx + topW - 5, glassTop + 25);
  ctx.closePath();
  ctx.fill();

  // Liquid surface wave
  ctx.fillStyle = color + "aa";
  ctx.beginPath();
  const waveY = glassTop + 25;
  ctx.moveTo(cx - topW + 5, waveY);
  for (let x = cx - topW + 5; x <= cx + topW - 5; x += 3) {
    ctx.lineTo(
      x,
      waveY + Math.sin((x - cx) * 0.08 + frame * 0.1) * 6
    );
  }
  ctx.lineTo(cx + topW - 5, waveY + 15);
  ctx.lineTo(cx - topW + 5, waveY + 15);
  ctx.closePath();
  ctx.fill();

  // Fruit chunks floating in smoothie
  const chunkColors = [color, glassColor, "#FFD700"];
  for (let i = 0; i < 5; i++) {
    const cx2 = cx + Math.sin(i * 1.3 + frame * 0.02) * 25;
    const cy2 = glassTop + 60 + i * 25 + Math.sin(frame * 0.03 + i) * 5;
    ctx.fillStyle = chunkColors[i % 3] + "cc";
    ctx.beginPath();
    ctx.ellipse(cx2, cy2, 8 + Math.sin(i) * 3, 6 + Math.cos(i) * 3, i, 0, Math.PI * 2);
    ctx.fill();
  }

  // Glass walls (transparent)
  ctx.strokeStyle = "rgba(255,255,255,0.5)";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(cx - topW, glassTop);
  ctx.lineTo(cx - bottomW, glassBottom);
  ctx.moveTo(cx + topW, glassTop);
  ctx.lineTo(cx + bottomW, glassBottom);
  ctx.stroke();

  // Glass top rim
  ctx.strokeStyle = "rgba(255,255,255,0.7)";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(cx - topW - 5, glassTop);
  ctx.lineTo(cx + topW + 5, glassTop);
  ctx.stroke();

  // Glass bottom
  ctx.strokeStyle = "rgba(255,255,255,0.4)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx - bottomW, glassBottom);
  ctx.lineTo(cx + bottomW, glassBottom);
  ctx.stroke();

  // Straw
  const strawX = cx + 30;
  ctx.strokeStyle = "#FFD700";
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(strawX, glassBottom - 10);
  ctx.lineTo(strawX - 10, glassTop - 30);
  ctx.stroke();

  // Straw stripes
  ctx.strokeStyle = "#FF8C00";
  ctx.lineWidth = 4;
  ctx.setLineDash([8, 8]);
  ctx.beginPath();
  ctx.moveTo(strawX, glassBottom - 10);
  ctx.lineTo(strawX - 10, glassTop - 30);
  ctx.stroke();
  ctx.setLineDash([]);

  // Glass shine
  ctx.fillStyle = "rgba(255,255,255,0.2)";
  ctx.beginPath();
  ctx.moveTo(cx - topW + 8, glassTop + 10);
  ctx.lineTo(cx - topW + 25, glassTop + 10);
  ctx.lineTo(cx - bottomW + 15, glassBottom - 20);
  ctx.lineTo(cx - bottomW, glassBottom - 20);
  ctx.closePath();
  ctx.fill();

  // Biodegradable label
  ctx.fillStyle = "rgba(255,255,255,0.15)";
  ctx.beginPath();
  ctx.roundRect(cx - 35, glassTop + 90, 70, 30, 8);
  ctx.fill();
  ctx.fillStyle = "#7CFC00";
  ctx.font = "bold 14px Arial";
  ctx.textAlign = "center";
  ctx.fillText("ECO", cx, glassTop + 110);
}

function drawNievelCup(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  color: string,
  glassColor: string,
  frame: number
) {
  const cx = w / 2;
  const cupTop = 30;
  const cupBottom = h - 50;
  const topW = 75;
  const bottomW = 50;

  // Shadow
  ctx.fillStyle = "rgba(0,0,0,0.3)";
  ctx.beginPath();
  ctx.ellipse(cx, cupBottom + 20, 50, 13, 0, 0, Math.PI * 2);
  ctx.fill();

  // Ice cream scoop top
  const scoopY = cupTop + 10;
  const scoopGrad = ctx.createRadialGradient(cx - 15, scoopY - 20, 5, cx, scoopY, 70);
  scoopGrad.addColorStop(0, "#FFFFFF");
  scoopGrad.addColorStop(0.3, glassColor);
  scoopGrad.addColorStop(0.7, color);
  scoopGrad.addColorStop(1, color + "aa");

  ctx.fillStyle = scoopGrad;
  ctx.beginPath();
  ctx.arc(cx, scoopY, 70, Math.PI, 0);
  ctx.closePath();
  ctx.fill();

  // Scoop details - small bumps
  ctx.fillStyle = "rgba(255,255,255,0.3)";
  ctx.beginPath();
  ctx.arc(cx - 20, scoopY - 25, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx + 25, scoopY - 10, 15, 0, Math.PI * 2);
  ctx.fill();

  // Drip effect
  const drip1Y = scoopY + 60 + Math.sin(frame * 0.03) * 3;
  ctx.fillStyle = color + "cc";
  ctx.beginPath();
  ctx.moveTo(cx - 40, scoopY + 60);
  ctx.quadraticCurveTo(cx - 42, drip1Y + 10, cx - 38, drip1Y + 20);
  ctx.quadraticCurveTo(cx - 34, drip1Y + 10, cx - 36, scoopY + 60);
  ctx.fill();

  const drip2Y = scoopY + 55 + Math.cos(frame * 0.025) * 3;
  ctx.beginPath();
  ctx.moveTo(cx + 30, scoopY + 55);
  ctx.quadraticCurveTo(cx + 32, drip2Y + 15, cx + 28, drip2Y + 28);
  ctx.quadraticCurveTo(cx + 24, drip2Y + 15, cx + 26, scoopY + 55);
  ctx.fill();

  // Cup body
  const cupGrad = ctx.createLinearGradient(cx - topW, cupTop + 60, cx + topW, cupBottom);
  cupGrad.addColorStop(0, "#F5E6C8");
  cupGrad.addColorStop(0.5, "#ECD5A0");
  cupGrad.addColorStop(1, "#D4A860");
  ctx.fillStyle = cupGrad;
  ctx.beginPath();
  ctx.moveTo(cx - topW, cupTop + 65);
  ctx.lineTo(cx - bottomW, cupBottom);
  ctx.lineTo(cx + bottomW, cupBottom);
  ctx.lineTo(cx + topW, cupTop + 65);
  ctx.closePath();
  ctx.fill();

  // Cup outline
  ctx.strokeStyle = "#C49A3C";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx - topW, cupTop + 65);
  ctx.lineTo(cx - bottomW, cupBottom);
  ctx.lineTo(cx + bottomW, cupBottom);
  ctx.lineTo(cx + topW, cupTop + 65);
  ctx.stroke();

  // Cup shine
  ctx.fillStyle = "rgba(255,255,255,0.2)";
  ctx.beginPath();
  ctx.moveTo(cx - topW + 8, cupTop + 68);
  ctx.lineTo(cx - topW + 22, cupTop + 68);
  ctx.lineTo(cx - bottomW + 12, cupBottom - 15);
  ctx.lineTo(cx - bottomW, cupBottom - 15);
  ctx.closePath();
  ctx.fill();

  // Cup rim
  ctx.fillStyle = "#D4A860";
  ctx.strokeStyle = "#C49A3C";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(cx, cupTop + 65, topW + 5, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Eco label on cup
  ctx.fillStyle = "#2ECC40";
  ctx.font = "bold 16px Arial";
  ctx.textAlign = "center";
  ctx.fillText("🌱 ECO", cx, (cupTop + 65 + cupBottom) / 2 + 6);

  // Spoon
  const spoonX = cx + 55;
  ctx.strokeStyle = "#F5E6C8";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(spoonX, cupBottom - 10);
  ctx.lineTo(spoonX - 5, scoopY - 15);
  ctx.stroke();

  ctx.fillStyle = "#F5E6C8";
  ctx.beginPath();
  ctx.ellipse(spoonX - 5, scoopY - 25, 12, 9, -0.3, 0, Math.PI * 2);
  ctx.fill();
}
