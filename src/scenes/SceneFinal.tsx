import React, { useEffect, useRef } from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Logo, LogoAnimatedFinal } from "../components/Logo";
import { SocialBadge, NarratorBox, DialogueBubble } from "../components/TextOverlay";
import { COLORS } from "../utils/colors";

// Scene Final: 65-75s (frames 1950-2250) — Logo, social media, CTA
// Local frame: 0-300

export const SceneFinal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [275, 300], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const logoAppear = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 12, stiffness: 70 } });

  return (
    <AbsoluteFill>
      {/* Animated celebration background */}
      <CelebrationCanvas frame={frame} />

      {/* Radial glow center */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 42%, rgba(46,204,64,0.25) 0%, transparent 60%)",
        }}
      />

      {/* Dark overlay */}
      <AbsoluteFill
        style={{
          background: "rgba(0,0,0,0.55)",
        }}
      />

      {/* Animated logo center */}
      <div
        style={{
          position: "absolute",
          top: 180,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          transform: `scale(${logoAppear})`,
          opacity: logoAppear,
        }}
      >
        <LogoAnimatedFinal />
      </div>

      {/* Narrator text */}
      <div
        style={{
          position: "absolute",
          top: 820,
          left: 40,
          right: 40,
          opacity: interpolate(frame, [60, 90], [0, 1], { extrapolateRight: "clamp" }),
          display: "flex",
          justifyContent: "center",
        }}
      >
        <NarratorBox text="FreskaVida, porque lo natural sabe mejor." />
      </div>

      {/* Alex and Gael lines */}
      <div
        style={{
          position: "absolute",
          top: 1020,
          left: 50,
          right: 50,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        {frame >= 110 && (
          <DialogueBubble
            speaker="ALEX"
            text="Síguenos en redes sociales."
            delay={110}
            speakerColor="#7CFC00"
            align="left"
          />
        )}
        {frame >= 180 && (
          <DialogueBubble
            speaker="GAEL"
            text="¡Y ven a probar la experiencia FreskaVida!"
            delay={180}
            speakerColor={COLORS.green}
            align="right"
          />
        )}
      </div>

      {/* Social media badges */}
      <div
        style={{
          position: "absolute",
          bottom: 260,
          left: 50,
          right: 50,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        <SocialBadge
          platform="Instagram"
          handle="@FreskaVidaOficial"
          delay={160}
          color="#E1306C"
          icon="📸"
        />
        <SocialBadge
          platform="TikTok"
          handle="@FreskaVidaMX"
          delay={190}
          color="#69C9D0"
          icon="🎵"
        />
        <SocialBadge
          platform="Facebook"
          handle="FreskaVida"
          delay={220}
          color="#4267B2"
          icon="👍"
        />
      </div>

      {/* CTA button */}
      <div
        style={{
          position: "absolute",
          bottom: 100,
          left: 60,
          right: 60,
          opacity: interpolate(frame, [240, 270], [0, 1], { extrapolateRight: "clamp" }),
          transform: `scale(${interpolate(frame, [240, 270], [0.8, 1], { extrapolateRight: "clamp" })})`,
        }}
      >
        <div
          style={{
            background: `linear-gradient(135deg, ${COLORS.green}, ${COLORS.greenDark})`,
            borderRadius: 60,
            padding: "28px 40px",
            textAlign: "center",
            boxShadow: `0 0 40px rgba(46,204,64,0.6), 0 8px 30px rgba(0,0,0,0.5)`,
            border: "2px solid rgba(124,252,0,0.5)",
          }}
        >
          <div
            style={{
              fontSize: 42,
              color: COLORS.white,
              fontFamily: "'Arial Black', sans-serif",
              fontWeight: "900",
              textShadow: "0 2px 10px rgba(0,0,0,0.5)",
              letterSpacing: "0.03em",
            }}
          >
            ¡Ven a Probar! 🍃
          </div>
          <div
            style={{
              fontSize: 24,
              color: "rgba(255,255,255,0.85)",
              fontFamily: "'Arial', sans-serif",
              marginTop: 6,
            }}
          >
            Playa del Carmen, Quintana Roo
          </div>
        </div>
      </div>

      {/* Fade in/out */}
      <AbsoluteFill style={{ background: "black", opacity: 1 - fadeIn }} />
      <AbsoluteFill style={{ background: "black", opacity: fadeOut }} />
    </AbsoluteFill>
  );
};

const CelebrationCanvas: React.FC<{ frame: number }> = ({ frame }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { width, height } = useVideoConfig();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);

    // Deep gradient background
    const bg = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, Math.max(width, height));
    bg.addColorStop(0, "#0a1a0a");
    bg.addColorStop(0.3, "#0d2a10");
    bg.addColorStop(0.7, "#051505");
    bg.addColorStop(1, "#020802");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // Confetti
    const confettiColors = [
      COLORS.green, COLORS.yellow, COLORS.orange, COLORS.pinkFresa,
      "#7CFC00", "#00CED1", "#FF6B6B", "#FFFFFF",
    ];

    for (let c = 0; c < 60; c++) {
      const seed = c * 137.5;
      const cx = (seed % width) + Math.sin(frame * 0.02 + c) * 30;
      const startY = (c * 31.7) % height;
      const cy = ((startY + frame * (0.8 + (c % 5) * 0.3)) % (height + 80)) - 40;
      const rotation = frame * 0.05 + c * 0.7;
      const size = 8 + (c % 5) * 4;
      const cColor = confettiColors[c % confettiColors.length];
      const alpha = 0.5 + Math.sin(frame * 0.03 + c * 0.4) * 0.3;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(cx, cy);
      ctx.rotate(rotation);
      ctx.fillStyle = cColor;

      if (c % 3 === 0) {
        // Rectangle
        ctx.fillRect(-size / 2, -size / 4, size, size / 2);
      } else if (c % 3 === 1) {
        // Circle
        ctx.beginPath();
        ctx.arc(0, 0, size / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Triangle
        ctx.beginPath();
        ctx.moveTo(0, -size / 2);
        ctx.lineTo(size / 2, size / 2);
        ctx.lineTo(-size / 2, size / 2);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // Sparkle burst rings
    for (let ring = 0; ring < 3; ring++) {
      const ringPhase = (frame * 0.02 + ring * 2.1) % (Math.PI * 2);
      const ringR = 80 + ring * 120 + Math.sin(ringPhase) * 40;
      const ringAlpha = Math.max(0, 0.3 - ring * 0.08) * Math.sin(frame * 0.04 + ring);

      ctx.save();
      ctx.globalAlpha = Math.max(0, ringAlpha);
      ctx.strokeStyle = COLORS.green;
      ctx.lineWidth = 3 - ring;
      ctx.setLineDash([10, 15]);
      ctx.beginPath();
      ctx.arc(width / 2, height * 0.42, ringR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Shooting stars
    for (let s = 0; s < 5; s++) {
      const starPhase = (frame * 0.04 + s * 1.3) % (Math.PI * 2);
      if (starPhase < Math.PI) {
        const sx = width * (0.1 + s * 0.2);
        const sy = height * 0.1 + Math.sin(starPhase) * height * 0.25;
        const tailLength = 120;
        const starAngle = -0.3 + s * 0.15;

        ctx.save();
        ctx.globalAlpha = Math.sin(starPhase) * 0.8;
        const trailGrad = ctx.createLinearGradient(
          sx, sy,
          sx - Math.cos(starAngle) * tailLength,
          sy - Math.sin(starAngle) * tailLength
        );
        trailGrad.addColorStop(0, "#FFFFFF");
        trailGrad.addColorStop(0.5, `${COLORS.yellow}88`);
        trailGrad.addColorStop(1, "transparent");
        ctx.strokeStyle = trailGrad;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx - Math.cos(starAngle) * tailLength, sy - Math.sin(starAngle) * tailLength);
        ctx.stroke();

        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(sx, sy, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Glow particles rising
    for (let p = 0; p < 30; p++) {
      const px = width * ((p * 73 % 100) / 100);
      const py = height - ((frame * (0.5 + p * 0.03) + p * 100) % height);
      const pAlpha = interpolate(py, [0, height * 0.3, height * 0.7, height], [0, 0.7, 0.7, 0]);
      const pSize = 3 + (p % 4) * 2;
      const pColor = confettiColors[p % confettiColors.length];

      if (pAlpha > 0) {
        ctx.save();
        ctx.globalAlpha = pAlpha;
        const pGrad = ctx.createRadialGradient(px, py, 0, px, py, pSize * 3);
        pGrad.addColorStop(0, pColor);
        pGrad.addColorStop(1, "transparent");
        ctx.fillStyle = pGrad;
        ctx.beginPath();
        ctx.arc(px, py, pSize * 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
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
