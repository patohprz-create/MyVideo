import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CanvasBackground } from "../components/CanvasBackground";
import { ProductCard } from "../components/ProductCard";
import { DialogueBubble, PriceTag } from "../components/TextOverlay";
import { COLORS } from "../utils/colors";

// Scene 4: 35-45s (frames 1050-1350) — Product close-ups and prices
// Local frame: 0-300

export const Scene4ProductClose: React.FC = () => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [270, 300], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const showAlex = frame >= 10;
  const showGael = frame >= 140;

  return (
    <AbsoluteFill>
      {/* Particles background */}
      <CanvasBackground type="particles" />

      {/* Dark overlay */}
      <AbsoluteFill
        style={{
          background: "linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(5,15,5,0.8) 100%)",
        }}
      />

      {/* Section title */}
      <div
        style={{
          position: "absolute",
          top: 60,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: interpolate(frame, [10, 40], [0, 1], { extrapolateRight: "clamp" }),
        }}
      >
        <div
          style={{
            fontSize: 52,
            fontFamily: "'Arial Black', sans-serif",
            fontWeight: "900",
            background: `linear-gradient(135deg, ${COLORS.green}, ${COLORS.yellow}, ${COLORS.orange})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            letterSpacing: "0.04em",
          }}
        >
          Nuestros Productos
        </div>
      </div>

      {/* Products grid */}
      <div
        style={{
          position: "absolute",
          top: 160,
          left: 0,
          right: 0,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 24,
          padding: "0 40px",
        }}
      >
        <ProductCard
          name="Smoothie Verde Vital"
          ingredients="Piña · Manzana verde · Jengibre · Chía · Agua"
          color={COLORS.green}
          glassColor="#7CFC00"
          type="smoothie"
          delay={30}
        />
        <ProductCard
          name="Tropical Balance"
          ingredients="Mango · Papaya · Leche de avena · Agua"
          color={COLORS.mangoYellow}
          glassColor="#FF8C00"
          type="smoothie"
          delay={60}
        />
        <ProductCard
          name="Nieve Minion"
          ingredients="Mango · Plátano · Leche de avena"
          color="#FFE030"
          glassColor="#FFBB33"
          type="nieve"
          delay={90}
        />
        <ProductCard
          name="Nieve Rosita Fresita"
          ingredients="Fresa · Yogur griego natural"
          color={COLORS.pinkFresa}
          glassColor="#FF3366"
          type="nieve"
          delay={120}
        />
      </div>

      {/* Dialogues */}
      <div
        style={{
          position: "absolute",
          bottom: 340,
          left: 50,
          right: 50,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        {showAlex && (
          <DialogueBubble
            speaker="ALEX"
            text="Prueba nuestro Smoothie Verde Vital y el Tropical Balance."
            delay={10}
            speakerColor="#7CFC00"
            align="left"
          />
        )}
        {showGael && (
          <DialogueBubble
            speaker="GAEL"
            text="O disfruta nuestras deliciosas nieves Minion y Rosita Fresita."
            delay={140}
            speakerColor={COLORS.green}
            align="right"
          />
        )}
      </div>

      {/* Price tags */}
      <div
        style={{
          position: "absolute",
          bottom: 80,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "space-around",
          padding: "0 60px",
        }}
      >
        <PriceTag label="Smoothies" price="$90 MXN" delay={180} color={COLORS.green} />
        <PriceTag label="Nieves" price="$55 MXN" delay={210} color={COLORS.pinkFresa} />
      </div>

      {/* Fade in/out */}
      <AbsoluteFill style={{ background: "black", opacity: 1 - fadeIn }} />
      <AbsoluteFill style={{ background: "black", opacity: fadeOut }} />
    </AbsoluteFill>
  );
};
