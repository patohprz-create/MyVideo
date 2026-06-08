import React, { useEffect, useRef } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { DialogueBubble } from "../components/TextOverlay";
import { COLORS } from "../utils/colors";

// Scene 5: 45-55s (frames 1350-1650) — Customer testimonials
// Local frame: 0-300

export const Scene5Testimonials: React.FC = () => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [270, 300], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      {/* Beach waves background */}
      <BeachWavesCanvas frame={frame} />

      {/* Warm light overlay */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 30% 30%, rgba(255,200,50,0.15) 0%, transparent 60%)",
        }}
      />

      {/* Dark overlay for readability */}
      <AbsoluteFill
        style={{
          background: "linear-gradient(180deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.6) 100%)",
        }}
      />

      {/* Customer 1 */}
      <div
        style={{
          position: "absolute",
          top: 160,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          opacity: interpolate(frame, [20, 50], [0, 1], { extrapolateRight: "clamp" }),
          transform: `translateY(${interpolate(frame, [20, 50], [30, 0], { extrapolateRight: "clamp" })}px)`,
        }}
      >
        <CustomerProfile
          emoji="👩‍🦰"
          name="CLIENTE 1"
          role="Turista · Cancún"
          skinColor="#FDBCB4"
          frame={frame}
          delay={0}
        />
      </div>

      {/* Customer 1 dialogue */}
      <div
        style={{
          position: "absolute",
          top: 560,
          left: 50,
          right: 50,
        }}
      >
        <DialogueBubble
          speaker=""
          text="¡Está increíble! Se siente natural, fresco y sabe muchísimo mejor que otras opciones."
          delay={40}
          speakerColor={COLORS.green}
          align="left"
        />
      </div>

      {/* Star rating */}
      <div
        style={{
          position: "absolute",
          top: 830,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 8,
          opacity: interpolate(frame, [80, 110], [0, 1], { extrapolateRight: "clamp" }),
        }}
      >
        {Array.from({ length: 5 }, (_, i) => {
          const starDelay = 80 + i * 15;
          const starOpacity = interpolate(frame, [starDelay, starDelay + 20], [0, 1], {
            extrapolateRight: "clamp",
          });
          const starScale = interpolate(frame, [starDelay, starDelay + 15], [0, 1], {
            extrapolateRight: "clamp",
          });
          return (
            <span
              key={i}
              style={{
                fontSize: 56,
                opacity: starOpacity,
                transform: `scale(${starScale})`,
                display: "inline-block",
                filter: "drop-shadow(0 0 10px rgba(255,215,0,0.8))",
              }}
            >
              ⭐
            </span>
          );
        })}
      </div>

      {/* Smoothie reaction emoji */}
      <div
        style={{
          position: "absolute",
          top: 900,
          right: 80,
          fontSize: 80,
          opacity: interpolate(frame, [60, 90], [0, 1], { extrapolateRight: "clamp" }),
          transform: `rotate(${Math.sin(frame * 0.04) * 8}deg) scale(${1 + Math.sin(frame * 0.05) * 0.05})`,
          filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.5))",
        }}
      >
        🥤
      </div>

      {/* Divider */}
      <div
        style={{
          position: "absolute",
          top: 1000,
          left: 60,
          right: 60,
          height: 2,
          background: `linear-gradient(90deg, transparent, ${COLORS.green}, transparent)`,
          opacity: interpolate(frame, [120, 150], [0, 1], { extrapolateRight: "clamp" }),
        }}
      />

      {/* Customer 2 */}
      <div
        style={{
          position: "absolute",
          top: 1030,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          opacity: interpolate(frame, [140, 170], [0, 1], { extrapolateRight: "clamp" }),
          transform: `translateY(${interpolate(frame, [140, 170], [30, 0], { extrapolateRight: "clamp" })}px)`,
        }}
      >
        <CustomerProfile
          emoji="👱‍♀️"
          name="CLIENTE 2"
          role="Estudiante · Playa del Carmen"
          skinColor="#C8A882"
          frame={frame}
          delay={140}
        />
      </div>

      {/* Customer 2 dialogue */}
      <div
        style={{
          position: "absolute",
          top: 1430,
          left: 50,
          right: 50,
        }}
      >
        <DialogueBubble
          speaker=""
          text="Además me encanta que utilicen envases biodegradables."
          delay={170}
          speakerColor="#7CFC00"
          align="right"
        />
      </div>

      {/* Eco badge */}
      <div
        style={{
          position: "absolute",
          bottom: 200,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          opacity: interpolate(frame, [200, 230], [0, 1], { extrapolateRight: "clamp" }),
          transform: `scale(${interpolate(frame, [200, 230], [0.5, 1], { extrapolateRight: "clamp" })})`,
        }}
      >
        <div
          style={{
            background: "linear-gradient(135deg, rgba(46,204,64,0.2), rgba(0,0,0,0.7))",
            border: "3px solid rgba(46,204,64,0.8)",
            borderRadius: 60,
            padding: "18px 50px",
            display: "flex",
            alignItems: "center",
            gap: 16,
            backdropFilter: "blur(12px)",
            boxShadow: "0 0 30px rgba(46,204,64,0.3)",
          }}
        >
          <span style={{ fontSize: 44 }}>🌱</span>
          <div>
            <div style={{ fontSize: 26, color: COLORS.green, fontFamily: "'Arial Black', sans-serif", fontWeight: "900" }}>
              EMPAQUES ECO
            </div>
            <div style={{ fontSize: 20, color: "rgba(255,255,255,0.8)", fontFamily: "'Arial', sans-serif" }}>
              Bagazo de maíz biodegradable
            </div>
          </div>
          <span style={{ fontSize: 44 }}>♻️</span>
        </div>
      </div>

      {/* Fade in/out */}
      <AbsoluteFill style={{ background: "black", opacity: 1 - fadeIn }} />
      <AbsoluteFill style={{ background: "black", opacity: fadeOut }} />
    </AbsoluteFill>
  );
};

const CustomerProfile: React.FC<{
  emoji: string;
  name: string;
  role: string;
  skinColor: string;
  frame: number;
  delay: number;
}> = ({ emoji, name, role, skinColor, frame, delay }) => {
  const adjustedFrame = Math.max(0, frame - delay);
  const float = Math.sin(frame * 0.035 + delay * 0.01) * 6;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 24,
        transform: `translateY(${float}px)`,
      }}
    >
      {/* Avatar */}
      <div
        style={{
          width: 120,
          height: 120,
          borderRadius: "50%",
          background: `linear-gradient(135deg, ${skinColor}, ${skinColor}cc)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 64,
          boxShadow: `0 0 30px rgba(46,204,64,0.4), 0 8px 20px rgba(0,0,0,0.4)`,
          border: "4px solid rgba(46,204,64,0.6)",
          flexShrink: 0,
        }}
      >
        {emoji}
      </div>
      {/* Info */}
      <div>
        <div
          style={{
            fontSize: 30,
            color: COLORS.white,
            fontFamily: "'Arial Black', sans-serif",
            fontWeight: "900",
            letterSpacing: "0.05em",
          }}
        >
          {name}
        </div>
        <div
          style={{
            fontSize: 22,
            color: "rgba(255,255,255,0.7)",
            fontFamily: "'Arial', sans-serif",
          }}
        >
          {role}
        </div>
        {/* Verified badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginTop: 8,
            background: "rgba(46,204,64,0.2)",
            borderRadius: 20,
            padding: "4px 16px",
            width: "fit-content",
          }}
        >
          <span style={{ fontSize: 18 }}>✅</span>
          <span style={{ fontSize: 18, color: COLORS.green, fontFamily: "'Arial', sans-serif" }}>
            Cliente verificado
          </span>
        </div>
      </div>
    </div>
  );
};

const BeachWavesCanvas: React.FC<{ frame: number }> = ({ frame }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { width, height } = useVideoConfig();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);

    // Warm beach sunset background
    const bg = ctx.createLinearGradient(0, 0, 0, height);
    bg.addColorStop(0, "#1a3a5c");
    bg.addColorStop(0.3, "#2d6a9f");
    bg.addColorStop(0.55, "#4a9fd4");
    bg.addColorStop(0.7, "#78c8e6");
    bg.addColorStop(0.8, "#F4D03F");
    bg.addColorStop(0.9, "#F4A460");
    bg.addColorStop(1, "#C49A3C");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // Golden sun reflection on water
    const sunReflect = ctx.createLinearGradient(width * 0.3, height * 0.55, width * 0.7, height * 0.75);
    sunReflect.addColorStop(0, "transparent");
    sunReflect.addColorStop(0.5, "rgba(255,200,50,0.3)");
    sunReflect.addColorStop(1, "transparent");
    ctx.fillStyle = sunReflect;
    ctx.fillRect(0, height * 0.55, width, height * 0.2);

    // Ocean waves
    const waveColors = [
      { color: "#2d6a9f", alpha: 0.8, amp: 50, freq: 0.006, speed: 0.03, y: 0.62 },
      { color: "#3a7fc1", alpha: 0.7, amp: 40, freq: 0.008, speed: 0.05, y: 0.68 },
      { color: "#4a9fd4", alpha: 0.6, amp: 30, freq: 0.01, speed: 0.07, y: 0.73 },
      { color: "#78c8e6", alpha: 0.5, amp: 20, freq: 0.012, speed: 0.09, y: 0.78 },
    ];

    waveColors.forEach((wl) => {
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width; x += 4) {
        const y =
          height * wl.y
          + Math.sin(x * wl.freq + frame * wl.speed) * wl.amp
          + Math.sin(x * wl.freq * 1.8 + frame * wl.speed * 0.6) * (wl.amp * 0.4);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fillStyle = wl.color;
      ctx.globalAlpha = wl.alpha;
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    // Sand
    const sand = ctx.createLinearGradient(0, height * 0.82, 0, height);
    sand.addColorStop(0, "#F4E1A0");
    sand.addColorStop(1, "#E8A04B");
    ctx.fillStyle = sand;
    ctx.beginPath();
    ctx.moveTo(0, height * 0.84);
    for (let x = 0; x <= width; x += 8) {
      ctx.lineTo(x, height * 0.84 + Math.sin(x * 0.012 + frame * 0.005) * 5);
    }
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fill();

    // Sparkles on water
    ctx.fillStyle = "rgba(255,255,255,0.7)";
    for (let i = 0; i < 25; i++) {
      const sx = width * (i / 25) + Math.sin(frame * 0.06 + i) * 18;
      const sy = height * (0.62 + (i % 5) * 0.03) + Math.sin(sx * 0.01 + frame * 0.04) * 25;
      const sparkSize = 2 + Math.sin(frame * 0.12 + i * 0.7) * 1.5;
      ctx.beginPath();
      ctx.arc(sx, sy, sparkSize, 0, Math.PI * 2);
      ctx.fill();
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
