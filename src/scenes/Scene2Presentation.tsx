import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CanvasBackground } from "../components/CanvasBackground";
import { Logo } from "../components/Logo";
import { AnimatedText, DialogueBubble } from "../components/TextOverlay";
import { COLORS } from "../utils/colors";

// Scene 2: 8-18s (frames 240-540) — Alex and Gael present FreskaVida
// Local frame: 0-300

export const Scene2Presentation: React.FC = () => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [270, 300], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const logoScale = interpolate(frame, [60, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sloganOpacity = interpolate(frame, [120, 160], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Stand entrance from bottom
  const standY = interpolate(frame, [10, 50], [300, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      {/* Tropical background */}
      <CanvasBackground type="tropical" />

      {/* Gradient overlay */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.3) 0%, transparent 40%, rgba(0,0,0,0.5) 100%)",
        }}
      />

      {/* FreskaVida Stand */}
      <div
        style={{
          position: "absolute",
          bottom: 300,
          left: 0,
          right: 0,
          transform: `translateY(${standY}px)`,
          opacity: fadeIn,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <StandIllustration frame={frame} />
      </div>

      {/* Alex and Gael characters */}
      <div
        style={{
          position: "absolute",
          bottom: 280,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "space-around",
          opacity: fadeIn,
          transform: `translateY(${standY}px)`,
        }}
      >
        <CharacterAlex frame={frame} />
        <CharacterGael frame={frame} />
      </div>

      {/* Top: Logo appears */}
      <div
        style={{
          position: "absolute",
          top: 80,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          transform: `scale(${logoScale})`,
          opacity: logoScale,
        }}
      >
        <Logo scale={0.7} animated glowEffect={false} showSlogan={false} />
      </div>

      {/* Dialogues */}
      <div
        style={{
          position: "absolute",
          bottom: 640,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {frame >= 30 && frame < 180 && (
          <DialogueBubble
            speaker="ALEX"
            text="¡Hola! Somos FreskaVida."
            delay={30}
            speakerColor="#7CFC00"
            align="left"
          />
        )}
        {frame >= 150 && (
          <DialogueBubble
            speaker="GAEL"
            text="Una empresa creada para ofrecer productos frescos, naturales y amigables con el medio ambiente."
            delay={150}
            speakerColor={COLORS.green}
            align="right"
          />
        )}
      </div>

      {/* Slogan banner */}
      <div
        style={{
          position: "absolute",
          bottom: 100,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          opacity: sloganOpacity,
        }}
      >
        <div
          style={{
            background:
              "linear-gradient(135deg, rgba(46,204,64,0.3), rgba(0,0,0,0.8))",
            border: "3px solid rgba(46,204,64,0.8)",
            borderRadius: 60,
            padding: "20px 60px",
            backdropFilter: "blur(16px)",
            boxShadow: "0 0 40px rgba(46,204,64,0.4)",
          }}
        >
          <div
            style={{
              fontSize: 40,
              color: COLORS.white,
              fontFamily: "'Georgia', serif",
              fontStyle: "italic",
              fontWeight: "bold",
              textShadow: "0 0 20px rgba(46,204,64,0.8)",
              letterSpacing: "0.03em",
            }}
          >
            "Porque lo natural sabe mejor"
          </div>
        </div>
      </div>

      {/* Eco badges floating */}
      {[
        { icon: "🌱", label: "Natural", x: 80, y: 900 },
        { icon: "♻️", label: "Eco", x: 900, y: 950 },
      ].map((b, i) => {
        const badgeOp = interpolate(frame, [100 + i * 30, 130 + i * 30], [0, 1], {
          extrapolateRight: "clamp",
        });
        const badgeFloat = Math.sin(frame * 0.03 + i) * 8;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: b.x,
              top: b.y + badgeFloat,
              opacity: badgeOp,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
            }}
          >
            <span style={{ fontSize: 50, filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.5))" }}>
              {b.icon}
            </span>
            <span
              style={{
                fontSize: 24,
                color: COLORS.green,
                fontFamily: "'Arial Black', sans-serif",
                fontWeight: "900",
                textShadow: "0 0 10px rgba(46,204,64,0.8)",
              }}
            >
              {b.label}
            </span>
          </div>
        );
      })}

      {/* Fade in/out */}
      <AbsoluteFill style={{ background: "black", opacity: 1 - fadeIn }} />
      <AbsoluteFill style={{ background: "black", opacity: fadeOut }} />
    </AbsoluteFill>
  );
};

const StandIllustration: React.FC<{ frame: number }> = ({ frame }) => {
  const sway = Math.sin(frame * 0.015) * 1;
  return (
    <svg width="900" height="320" viewBox="0 0 900 320" style={{ transform: `rotate(${sway}deg)` }}>
      <defs>
        <linearGradient id="standGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2ECC40" />
          <stop offset="100%" stopColor="#1a7a25" />
        </linearGradient>
        <linearGradient id="counterGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F5E6C8" />
          <stop offset="100%" stopColor="#D4A860" />
        </linearGradient>
        <filter id="standGlow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Stand roof */}
      <path d="M 50 80 L 450 20 L 850 80 L 850 110 L 50 110 Z" fill="url(#standGrad)" />
      {/* Roof stripes */}
      {[120, 190, 260, 330, 400, 470, 540, 610, 680, 750].map((x, i) => (
        <path
          key={i}
          d={`M ${x} 110 L ${x + 25} 20 L ${x + 45} 20 L ${x + 20} 110 Z`}
          fill="rgba(255,255,255,0.12)"
        />
      ))}

      {/* Banner */}
      <rect x="180" y="26" width="540" height="50" rx="8" fill="rgba(0,0,0,0.7)" />
      <text
        x="450"
        y="60"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="'Arial Black', sans-serif"
        fontSize="32"
        fontWeight="900"
        filter="url(#standGlow)"
      >
        FreskaVida 🌿
      </text>

      {/* Counter top */}
      <rect x="80" y="180" width="740" height="28" rx="8" fill="url(#counterGrad)" />
      {/* Counter front */}
      <rect x="100" y="200" width="700" height="100" rx="8" fill="#ECD5A0" />
      {/* Counter eco label */}
      <rect x="330" y="220" width="240" height="40" rx="8" fill="rgba(46,204,64,0.3)" stroke="#2ECC40" strokeWidth="2" />
      <text x="450" y="246" textAnchor="middle" fill="#2ECC40" fontFamily="Arial" fontSize="18" fontWeight="bold">
        🌱 Empaques Biodegradables
      </text>

      {/* Fruits on counter */}
      {["🥭", "🍍", "🍓", "🍋", "🫐"].map((fruit, i) => {
        const fx = 140 + i * 120;
        const fy = 165 + Math.sin(frame * 0.04 + i) * 5;
        return (
          <text key={i} x={fx} y={fy} fontSize="38" textAnchor="middle">
            {fruit}
          </text>
        );
      })}

      {/* Legs */}
      <rect x="130" y="298" width="18" height="25" rx="4" fill="#1a7a25" />
      <rect x="750" y="298" width="18" height="25" rx="4" fill="#1a7a25" />

      {/* Glow underneath */}
      <ellipse cx="450" cy="318" rx="350" ry="8" fill="rgba(46,204,64,0.2)" />
    </svg>
  );
};

const CharacterAlex: React.FC<{ frame: number }> = ({ frame }) => {
  const bob = Math.sin(frame * 0.06) * 4;
  const armWave = frame < 120 ? Math.sin(frame * 0.15) * 15 : 0;
  const opacity = interpolate(frame, [20, 50], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        opacity,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transform: `translateY(${bob}px)`,
        position: "relative",
      }}
    >
      <svg width="180" height="340" viewBox="0 0 180 340">
        {/* Shadow */}
        <ellipse cx="90" cy="330" rx="55" ry="12" fill="rgba(0,0,0,0.3)" />
        {/* Body - green shirt */}
        <rect x="45" y="130" width="90" height="120" rx="20" fill="#2ECC40" />
        {/* Logo on shirt */}
        <text x="90" y="180" textAnchor="middle" fontSize="20">🌿</text>
        <text x="90" y="204" textAnchor="middle" fill="white" fontFamily="Arial" fontSize="10" fontWeight="bold">
          FreskaVida
        </text>
        {/* Beige apron */}
        <path d="M 55 145 L 55 240 Q 90 260 125 240 L 125 145 Q 110 138 90 138 Q 70 138 55 145 Z" fill="#F5E6C8" opacity="0.8" />
        {/* Apron strings */}
        <line x1="55" y1="148" x2="50" y2="120" stroke="#D4A860" strokeWidth="3" />
        <line x1="125" y1="148" x2="130" y2="120" stroke="#D4A860" strokeWidth="3" />
        {/* Pants */}
        <rect x="52" y="245" width="34" height="75" rx="8" fill="#4a4a4a" />
        <rect x="94" y="245" width="34" height="75" rx="8" fill="#4a4a4a" />
        {/* Shoes */}
        <ellipse cx="69" cy="318" rx="20" ry="9" fill="#222" />
        <ellipse cx="111" cy="318" rx="20" ry="9" fill="#222" />
        {/* Neck */}
        <rect x="80" y="110" width="20" height="25" rx="8" fill="#FDBCB4" />
        {/* Head */}
        <circle cx="90" cy="90" r="48" fill="#FDBCB4" />
        {/* Hair */}
        <path d="M 45 75 Q 50 40 90 38 Q 130 40 135 75 Q 120 55 90 54 Q 60 55 45 75 Z" fill="#4a3728" />
        {/* Eyes */}
        <circle cx="77" cy="88" r="7" fill="white" />
        <circle cx="103" cy="88" r="7" fill="white" />
        <circle cx="78" cy="89" r="4" fill="#3a2510" />
        <circle cx="104" cy="89" r="4" fill="#3a2510" />
        <circle cx="79" cy="88" r="1.5" fill="white" />
        <circle cx="105" cy="88" r="1.5" fill="white" />
        {/* Eyebrows */}
        <path d="M 71 80 Q 77 76 84 79" stroke="#4a3728" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M 96 79 Q 103 76 109 80" stroke="#4a3728" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        {/* Smile */}
        <path d="M 78 102 Q 90 112 102 102" stroke="#c07860" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        {/* Arms */}
        <line x1="45" y1="150" x2={30 + armWave} y2="200" stroke="#2ECC40" strokeWidth="18" strokeLinecap="round" />
        <line x1="135" y1="150" x2={150 - armWave} y2="200" stroke="#2ECC40" strokeWidth="18" strokeLinecap="round" />
        {/* Hands */}
        <circle cx={30 + armWave} cy="205" r="12" fill="#FDBCB4" />
        <circle cx={150 - armWave} cy="205" r="12" fill="#FDBCB4" />
      </svg>
      {/* Name badge */}
      <div
        style={{
          background: "linear-gradient(135deg, #2ECC40, #1a7a25)",
          borderRadius: 12,
          padding: "8px 24px",
          marginTop: -15,
          boxShadow: "0 4px 16px rgba(46,204,64,0.5)",
        }}
      >
        <span style={{ color: "white", fontFamily: "'Arial Black', sans-serif", fontSize: 26, fontWeight: "900" }}>
          ALEX
        </span>
      </div>
    </div>
  );
};

const CharacterGael: React.FC<{ frame: number }> = ({ frame }) => {
  const bob = Math.sin(frame * 0.06 + 1) * 4;
  const armWave = frame >= 120 ? Math.sin((frame - 120) * 0.12) * 15 : 0;
  const opacity = interpolate(frame, [40, 70], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        opacity,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transform: `translateY(${bob}px) scaleX(-1)`,
        position: "relative",
      }}
    >
      <svg width="180" height="340" viewBox="0 0 180 340">
        <ellipse cx="90" cy="330" rx="55" ry="12" fill="rgba(0,0,0,0.3)" />
        <rect x="45" y="130" width="90" height="120" rx="20" fill="#1a9e30" />
        <text x="90" y="180" textAnchor="middle" fontSize="20">🌿</text>
        <text x="90" y="204" textAnchor="middle" fill="white" fontFamily="Arial" fontSize="10" fontWeight="bold">
          FreskaVida
        </text>
        <path d="M 55 145 L 55 240 Q 90 260 125 240 L 125 145 Q 110 138 90 138 Q 70 138 55 145 Z" fill="#F5E6C8" opacity="0.8" />
        <line x1="55" y1="148" x2="50" y2="120" stroke="#D4A860" strokeWidth="3" />
        <line x1="125" y1="148" x2="130" y2="120" stroke="#D4A860" strokeWidth="3" />
        <rect x="52" y="245" width="34" height="75" rx="8" fill="#2c2c4a" />
        <rect x="94" y="245" width="34" height="75" rx="8" fill="#2c2c4a" />
        <ellipse cx="69" cy="318" rx="20" ry="9" fill="#1a1a2e" />
        <ellipse cx="111" cy="318" rx="20" ry="9" fill="#1a1a2e" />
        <rect x="80" y="110" width="20" height="25" rx="8" fill="#C8A882" />
        <circle cx="90" cy="90" r="48" fill="#C8A882" />
        <path d="M 44 72 Q 52 38 90 36 Q 128 38 136 72 Q 118 52 90 50 Q 62 52 44 72 Z" fill="#2c1810" />
        <circle cx="77" cy="88" r="7" fill="white" />
        <circle cx="103" cy="88" r="7" fill="white" />
        <circle cx="78" cy="89" r="4" fill="#2c1810" />
        <circle cx="104" cy="89" r="4" fill="#2c1810" />
        <circle cx="79" cy="88" r="1.5" fill="white" />
        <circle cx="105" cy="88" r="1.5" fill="white" />
        <path d="M 71 80 Q 77 76 84 79" stroke="#2c1810" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M 96 79 Q 103 76 109 80" stroke="#2c1810" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M 78 102 Q 90 112 102 102" stroke="#a06840" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <line x1="45" y1="150" x2={30 + armWave} y2="200" stroke="#1a9e30" strokeWidth="18" strokeLinecap="round" />
        <line x1="135" y1="150" x2={150 - armWave} y2="200" stroke="#1a9e30" strokeWidth="18" strokeLinecap="round" />
        <circle cx={30 + armWave} cy="205" r="12" fill="#C8A882" />
        <circle cx={150 - armWave} cy="205" r="12" fill="#C8A882" />
      </svg>
      <div
        style={{
          background: "linear-gradient(135deg, #1a9e30, #0d5c1a)",
          borderRadius: 12,
          padding: "8px 24px",
          marginTop: -15,
          boxShadow: "0 4px 16px rgba(26,158,48,0.5)",
          transform: "scaleX(-1)",
        }}
      >
        <span style={{ color: "white", fontFamily: "'Arial Black', sans-serif", fontSize: 26, fontWeight: "900" }}>
          GAEL
        </span>
      </div>
    </div>
  );
};
