import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CanvasBackground } from "../components/CanvasBackground";
import { NarratorBox, AnimatedText } from "../components/TextOverlay";
import { COLORS } from "../utils/colors";

// Scene 1: 0-8s (frames 0-240) — Aerial beach, heat, people searching for refreshment

export const Scene1Aerial: React.FC = () => {
  const frame = useCurrentFrame();

  const overlayOpacity = interpolate(frame, [0, 20], [1, 0], {
    extrapolateRight: "clamp",
  });

  const fadeOut = interpolate(frame, [210, 240], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleOpacity = interpolate(frame, [30, 60], [0, 1], {
    extrapolateRight: "clamp",
  });
  const titleY = interpolate(frame, [30, 60], [40, 0], {
    extrapolateRight: "clamp",
  });

  const subtitleOpacity = interpolate(frame, [60, 90], [0, 1], {
    extrapolateRight: "clamp",
  });

  const heatShimmer = Math.sin(frame * 0.1) * 3;

  return (
    <AbsoluteFill>
      {/* Beach background */}
      <CanvasBackground type="beach" />

      {/* Heat shimmer overlay */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 72% 13%, rgba(255,200,50,0.18) 0%, transparent 55%)`,
          transform: `translateY(${heatShimmer}px)`,
        }}
      />

      {/* Aerial drone effect - vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.5) 100%)",
        }}
      />

      {/* Heat waves effect */}
      <AbsoluteFill>
        {Array.from({ length: 5 }, (_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              height: 3,
              top: `${45 + i * 4}%`,
              background: `rgba(255,255,255,${0.03 + Math.sin(frame * 0.08 + i) * 0.02})`,
              transform: `scaleX(${0.7 + Math.sin(frame * 0.05 + i * 0.7) * 0.3})`,
              filter: "blur(2px)",
              opacity: 0.6,
            }}
          />
        ))}
      </AbsoluteFill>

      {/* Top location badge */}
      <div
        style={{
          position: "absolute",
          top: 80,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
        }}
      >
        <div
          style={{
            background: "rgba(0,0,0,0.6)",
            border: "2px solid rgba(255,215,0,0.7)",
            borderRadius: 60,
            padding: "16px 44px",
            backdropFilter: "blur(12px)",
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <span style={{ fontSize: 36 }}>📍</span>
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: 28,
                color: COLORS.yellow,
                fontFamily: "'Arial Black', sans-serif",
                fontWeight: "900",
                textShadow: "0 0 20px rgba(255,215,0,0.8)",
                letterSpacing: "0.08em",
              }}
            >
              PLAYA DEL CARMEN
            </div>
            <div
              style={{
                fontSize: 20,
                color: "rgba(255,255,255,0.8)",
                fontFamily: "'Arial', sans-serif",
              }}
            >
              Quintana Roo, México
            </div>
          </div>
          <span style={{ fontSize: 32 }}>🌴</span>
        </div>
      </div>

      {/* Heat indicator */}
      <div
        style={{
          position: "absolute",
          top: 200,
          right: 60,
          opacity: interpolate(frame, [50, 80], [0, 1], {
            extrapolateRight: "clamp",
          }),
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
        }}
      >
        <div
          style={{
            fontSize: 64,
            filter: `drop-shadow(0 0 20px rgba(255,100,0,0.8))`,
            transform: `scale(${1 + Math.sin(frame * 0.08) * 0.05})`,
          }}
        >
          ☀️
        </div>
        <div
          style={{
            background: "linear-gradient(180deg, #FF6B6B, #FF8C00)",
            borderRadius: 12,
            padding: "10px 20px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: 38,
              color: COLORS.white,
              fontFamily: "'Arial Black', sans-serif",
              fontWeight: "900",
              textShadow: "0 2px 10px rgba(0,0,0,0.5)",
            }}
          >
            38°C
          </div>
          <div
            style={{
              fontSize: 18,
              color: "rgba(255,255,255,0.9)",
              fontFamily: "'Arial', sans-serif",
            }}
          >
            Calor extremo
          </div>
        </div>
      </div>

      {/* Walking people silhouettes */}
      <AbsoluteFill>
        {Array.from({ length: 6 }, (_, i) => {
          const startX = -100 + i * 200;
          const speed = 0.4 + i * 0.1;
          const personX = ((startX + frame * speed * 0.8) % 1200) - 50;
          const personY = 1300 + i * 30 + Math.sin(i * 1.7) * 20;
          const opacity = interpolate(frame, [80, 120], [0, 0.7], {
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: personX,
                top: personY,
                opacity,
                fontSize: 52,
                transform: i % 2 === 0 ? "scaleX(-1)" : "scaleX(1)",
                filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.4))",
              }}
            >
              {i % 3 === 0 ? "🚶" : i % 3 === 1 ? "🚶‍♀️" : "👨‍👩‍👧"}
            </div>
          );
        })}
      </AbsoluteFill>

      {/* Narrator box */}
      <div
        style={{
          position: "absolute",
          bottom: 180,
          left: 40,
          right: 40,
          opacity: subtitleOpacity,
        }}
      >
        <NarratorBox
          text="¿El calor de Playa del Carmen te deja sin energía? ¿Buscas algo delicioso, saludable y refrescante?"
          delay={0}
        />
      </div>

      {/* Intro black overlay */}
      <AbsoluteFill
        style={{
          background: "black",
          opacity: overlayOpacity,
        }}
      />

      {/* Fade out */}
      <AbsoluteFill
        style={{
          background: "black",
          opacity: fadeOut,
        }}
      />
    </AbsoluteFill>
  );
};
