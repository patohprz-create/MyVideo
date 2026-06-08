import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CanvasBackground } from "../components/CanvasBackground";
import { DialogueBubble, AnimatedText } from "../components/TextOverlay";
import { COLORS } from "../utils/colors";

// Scene 6: 55-65s (frames 1650-1950) — Mission, values, customers
// Local frame: 0-300

export const Scene6Mission: React.FC = () => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [270, 300], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const values = ["Salud", "Calidad", "Sustentabilidad", "Accesibilidad", "Innovación"];

  return (
    <AbsoluteFill>
      {/* Tropical background */}
      <CanvasBackground type="tropical" />

      {/* Overlay */}
      <AbsoluteFill
        style={{
          background: "linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,15,0,0.7) 100%)",
        }}
      />

      {/* Vignette */}
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,0.6) 100%)",
        }}
      />

      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 60,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: interpolate(frame, [10, 40], [0, 1], { extrapolateRight: "clamp" }),
          transform: `translateY(${interpolate(frame, [10, 40], [30, 0], { extrapolateRight: "clamp" })}px)`,
        }}
      >
        <div
          style={{
            fontSize: 46,
            fontFamily: "'Arial Black', sans-serif",
            fontWeight: "900",
            background: `linear-gradient(135deg, ${COLORS.green}, ${COLORS.yellow})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            letterSpacing: "0.03em",
            textTransform: "uppercase",
          }}
        >
          Nuestra Misión
        </div>
      </div>

      {/* Community icons */}
      <div
        style={{
          position: "absolute",
          top: 160,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 20,
          opacity: interpolate(frame, [20, 60], [0, 1], { extrapolateRight: "clamp" }),
        }}
      >
        {["👩‍🎓", "👨‍👩‍👧", "🌍", "✈️", "🏖️"].map((icon, i) => {
          const iconFloat = Math.sin(frame * 0.03 + i * 1.2) * 6;
          const iconDelay = 20 + i * 15;
          const iconOp = interpolate(frame, [iconDelay, iconDelay + 20], [0, 1], { extrapolateRight: "clamp" });
          return (
            <div
              key={i}
              style={{
                opacity: iconOp,
                transform: `translateY(${iconFloat}px)`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
              }}
            >
              <div
                style={{
                  width: 90,
                  height: 90,
                  borderRadius: "50%",
                  background: "rgba(46,204,64,0.15)",
                  border: "2px solid rgba(46,204,64,0.5)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 44,
                  backdropFilter: "blur(8px)",
                }}
              >
                {icon}
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          fontSize: 22,
          color: "rgba(255,255,255,0.7)",
          fontFamily: "'Arial', sans-serif",
          textAlign: "center",
          position: "absolute",
          top: 290,
          left: 0,
          right: 0,
          opacity: interpolate(frame, [60, 90], [0, 1], { extrapolateRight: "clamp" }),
        }}
      >
        Estudiantes • Familias • Turistas • Comunidad
      </div>

      {/* Alex and Gael dialogues */}
      <div
        style={{
          position: "absolute",
          top: 370,
          left: 50,
          right: 50,
          display: "flex",
          flexDirection: "column",
          gap: 28,
        }}
      >
        <DialogueBubble
          speaker="ALEX"
          text="Nuestra misión es promover una vida más saludable."
          delay={60}
          speakerColor="#7CFC00"
          align="left"
        />
        <DialogueBubble
          speaker="GAEL"
          text="Y cuidar nuestro planeta con cada producto que vendemos."
          delay={160}
          speakerColor={COLORS.green}
          align="right"
        />
      </div>

      {/* Earth / planet icon */}
      <div
        style={{
          position: "absolute",
          top: 880,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          opacity: interpolate(frame, [180, 210], [0, 1], { extrapolateRight: "clamp" }),
        }}
      >
        <div
          style={{
            fontSize: 110,
            filter: "drop-shadow(0 0 30px rgba(46,204,64,0.6))",
            transform: `rotate(${frame * 0.2}deg) scale(${1 + Math.sin(frame * 0.04) * 0.04})`,
          }}
        >
          🌍
        </div>
      </div>

      {/* Values banner */}
      <div
        style={{
          position: "absolute",
          bottom: 220,
          left: 0,
          right: 0,
        }}
      >
        <div
          style={{
            background: "linear-gradient(135deg, rgba(46,204,64,0.2), rgba(0,0,0,0.7))",
            borderTop: "2px solid rgba(46,204,64,0.6)",
            borderBottom: "2px solid rgba(46,204,64,0.6)",
            padding: "28px 40px",
            textAlign: "center",
            backdropFilter: "blur(12px)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "center", gap: 0, flexWrap: "wrap" }}>
            {values.map((val, i) => {
              const valOp = interpolate(
                frame,
                [160 + i * 18, 185 + i * 18],
                [0, 1],
                { extrapolateRight: "clamp" }
              );
              const valScale = interpolate(
                frame,
                [160 + i * 18, 185 + i * 18],
                [0.5, 1],
                { extrapolateRight: "clamp" }
              );
              return (
                <React.Fragment key={i}>
                  <span
                    style={{
                      fontSize: 38,
                      color: COLORS.white,
                      fontFamily: "'Arial Black', sans-serif",
                      fontWeight: "900",
                      opacity: valOp,
                      transform: `scale(${valScale})`,
                      display: "inline-block",
                      textShadow: `0 0 20px ${COLORS.green}88`,
                      letterSpacing: "0.02em",
                    }}
                  >
                    {val}
                  </span>
                  {i < values.length - 1 && (
                    <span
                      style={{
                        fontSize: 38,
                        color: COLORS.green,
                        opacity: valOp,
                        display: "inline-block",
                        margin: "0 12px",
                      }}
                    >
                      •
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>

      {/* Planet tagline */}
      <div
        style={{
          position: "absolute",
          bottom: 100,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: interpolate(frame, [240, 270], [0, 1], { extrapolateRight: "clamp" }),
        }}
      >
        <div
          style={{
            fontSize: 32,
            color: "rgba(255,255,255,0.85)",
            fontFamily: "'Georgia', serif",
            fontStyle: "italic",
            textShadow: "0 2px 12px rgba(0,0,0,0.8)",
          }}
        >
          Juntos construimos un mundo más verde 🌿
        </div>
      </div>

      {/* Fade in/out */}
      <AbsoluteFill style={{ background: "black", opacity: 1 - fadeIn }} />
      <AbsoluteFill style={{ background: "black", opacity: fadeOut }} />
    </AbsoluteFill>
  );
};
