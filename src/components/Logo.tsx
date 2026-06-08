import React from "react";
import { interpolate, useCurrentFrame, spring, useVideoConfig } from "remotion";
import { COLORS } from "../utils/colors";

interface LogoProps {
  scale?: number;
  animated?: boolean;
  showSlogan?: boolean;
  glowEffect?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  scale = 1,
  animated = true,
  showSlogan = true,
  glowEffect = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scaleAnim = animated
    ? spring({ frame, fps, config: { damping: 12, stiffness: 80 } })
    : 1;

  const rotation = animated ? Math.sin(frame * 0.02) * 2 : 0;
  const pulse = animated ? 1 + Math.sin(frame * 0.05) * 0.03 : 1;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        transform: `scale(${scaleAnim * scale * pulse}) rotate(${rotation}deg)`,
        filter: glowEffect
          ? `drop-shadow(0 0 30px ${COLORS.green}) drop-shadow(0 0 60px ${COLORS.greenLight}55)`
          : `drop-shadow(0 4px 20px rgba(0,0,0,0.6))`,
      }}
    >
      <svg
        width="340"
        height="340"
        viewBox="0 0 340 340"
        style={{ overflow: "visible" }}
      >
        {/* Outer circle glow */}
        <defs>
          <radialGradient id="bgGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1a1a1a" />
            <stop offset="100%" stopColor="#0a0a0a" />
          </radialGradient>
          <radialGradient id="greenGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2ECC40" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#2ECC40" stopOpacity="0" />
          </radialGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <linearGradient id="leafGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7CFC00" />
            <stop offset="100%" stopColor="#228B22" />
          </linearGradient>
          <linearGradient id="leafGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2ECC40" />
            <stop offset="100%" stopColor="#0a4a12" />
          </linearGradient>
        </defs>

        {/* Main circle */}
        <circle cx="170" cy="170" r="165" fill="url(#bgGrad)" />

        {/* Glow ring */}
        <circle
          cx="170"
          cy="170"
          r="165"
          fill="none"
          stroke="#2ECC40"
          strokeWidth="5"
          strokeDasharray="60 20"
          style={{
            transform: `rotate(${frame * 0.3}deg)`,
            transformOrigin: "170px 170px",
          }}
          filter="url(#glow)"
        />

        {/* Inner glow */}
        <circle cx="170" cy="170" r="160" fill="url(#greenGlow)" />

        {/* Fruit decorations - small tropical fruits around */}
        {/* Mango */}
        <ellipse cx="48" cy="130" rx="14" ry="20" fill="#FFBB33" transform={`rotate(${-20 + Math.sin(frame * 0.03) * 5} 48 130)`} />
        <ellipse cx="48" cy="125" rx="8" ry="12" fill="#FF8C00" transform={`rotate(${-20 + Math.sin(frame * 0.03) * 5} 48 130)`} />

        {/* Pineapple */}
        <ellipse cx="292" cy="130" rx="12" ry="16" fill="#FFD700" transform={`rotate(${20 + Math.sin(frame * 0.025) * 5} 292 130)`} />
        <line x1="292" y1="114" x2="286" y2="96" stroke="#228B22" strokeWidth="3" strokeLinecap="round" transform={`rotate(${20 + Math.sin(frame * 0.025) * 5} 292 130)`} />
        <line x1="292" y1="114" x2="292" y2="93" stroke="#228B22" strokeWidth="3" strokeLinecap="round" transform={`rotate(${20 + Math.sin(frame * 0.025) * 5} 292 130)`} />
        <line x1="292" y1="114" x2="298" y2="96" stroke="#228B22" strokeWidth="3" strokeLinecap="round" transform={`rotate(${20 + Math.sin(frame * 0.025) * 5} 292 130)`} />

        {/* Strawberry */}
        <circle cx="85" cy="270" r="13" fill="#FF3366" />
        <ellipse cx="85" cy="258" rx="7" ry="5" fill="#228B22" />

        {/* Lime */}
        <circle cx="255" cy="270" r="13" fill="#7CFC00" />

        {/* Leaf 1 - big left */}
        <path
          d="M 110 195 Q 130 155 170 160 Q 140 175 130 210 Z"
          fill="url(#leafGrad1)"
          style={{
            transform: `rotate(${Math.sin(frame * 0.025) * 3}deg)`,
            transformOrigin: "140px 185px",
          }}
        />
        {/* Leaf vein 1 */}
        <path
          d="M 118 200 Q 140 172 162 163"
          fill="none"
          stroke="#FFFFFF55"
          strokeWidth="1.5"
        />

        {/* Leaf 2 - big right */}
        <path
          d="M 230 195 Q 210 155 170 160 Q 200 175 210 210 Z"
          fill="url(#leafGrad2)"
          style={{
            transform: `rotate(${Math.sin(frame * 0.025 + 1) * 3}deg)`,
            transformOrigin: "200px 185px",
          }}
        />
        {/* Leaf vein 2 */}
        <path
          d="M 222 200 Q 200 172 178 163"
          fill="none"
          stroke="#FFFFFF55"
          strokeWidth="1.5"
        />

        {/* Small decorative leaves */}
        <path
          d="M 140 215 Q 155 195 175 200 Q 158 208 150 228 Z"
          fill="#2ECC40"
          opacity="0.8"
        />
        <path
          d="M 200 215 Q 185 195 165 200 Q 182 208 190 228 Z"
          fill="#228B22"
          opacity="0.8"
        />

        {/* FreskaVida text - main */}
        <text
          x="170"
          y="145"
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontSize="48"
          fontStyle="italic"
          fontWeight="bold"
          fill="#FFFFFF"
          filter="url(#glow)"
        >
          FreskaVida
        </text>

        {/* Slogan text */}
        {showSlogan && (
          <text
            x="170"
            y="262"
            textAnchor="middle"
            fontFamily="Arial, sans-serif"
            fontSize="16"
            fontStyle="italic"
            fill="#E8E8E8"
            opacity="0.9"
          >
            ¡Porque lo natural sabe mejor!
          </text>
        )}

        {/* Shine effect */}
        <ellipse
          cx="130"
          cy="80"
          rx="60"
          ry="30"
          fill="rgba(255,255,255,0.08)"
          transform="rotate(-20 130 80)"
        />
      </svg>
    </div>
  );
};

export const LogoAnimatedFinal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ frame, fps, config: { damping: 10, stiffness: 60 } });
  const opacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });

  // Orbiting fruits
  const fruitAngles = [0, 72, 144, 216, 288].map(
    (a) => (a * Math.PI) / 180 + frame * 0.015
  );
  const orbitR = 210;

  const fruits = [
    { emoji: "🥭", color: "#FFBB33" },
    { emoji: "🍍", color: "#FFD700" },
    { emoji: "🍓", color: "#FF6B6B" },
    { emoji: "🍋", color: "#FFD700" },
    { emoji: "🌿", color: "#2ECC40" },
  ];

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity,
        position: "relative",
        width: 600,
        height: 600,
      }}
    >
      {/* Orbiting fruits */}
      {fruitAngles.map((angle, i) => {
        const fx = 300 + Math.cos(angle) * orbitR;
        const fy = 300 + Math.sin(angle) * orbitR;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: fx - 25,
              top: fy - 25,
              fontSize: 48,
              filter: `drop-shadow(0 0 12px ${fruits[i].color})`,
              transform: `rotate(${angle * (180 / Math.PI)}deg)`,
            }}
          >
            {fruits[i].emoji}
          </div>
        );
      })}

      {/* Center logo */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${scale})`,
        }}
      >
        <Logo animated glowEffect showSlogan />
      </div>

      {/* Sparkle ring */}
      <svg
        style={{ position: "absolute", top: 0, left: 0 }}
        width={600}
        height={600}
      >
        {Array.from({ length: 16 }, (_, i) => {
          const a = (i * Math.PI * 2) / 16 + frame * 0.02;
          const sr = 170 + Math.sin(frame * 0.1 + i) * 15;
          const sx = 300 + Math.cos(a) * sr;
          const sy = 300 + Math.sin(a) * sr;
          const sparkleSize = 3 + Math.sin(frame * 0.15 + i * 0.8) * 2;
          const sparkleOpacity = 0.4 + Math.sin(frame * 0.1 + i) * 0.3;
          return (
            <circle
              key={i}
              cx={sx}
              cy={sy}
              r={sparkleSize}
              fill="#FFD700"
              opacity={sparkleOpacity}
            />
          );
        })}
      </svg>
    </div>
  );
};
