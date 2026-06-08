import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../utils/colors";

interface AnimatedTextProps {
  text: string;
  fontSize?: number;
  color?: string;
  delay?: number;
  style?: "slide-up" | "fade" | "scale" | "typewriter";
  fontFamily?: string;
  fontWeight?: string | number;
  textAlign?: "left" | "center" | "right";
  maxWidth?: number;
  gradient?: string;
  shadow?: boolean;
  outline?: boolean;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  fontSize = 60,
  color = COLORS.white,
  delay = 0,
  style = "slide-up",
  fontFamily = "'Arial Black', Arial, sans-serif",
  fontWeight = "900",
  textAlign = "center",
  maxWidth,
  gradient,
  shadow = true,
  outline = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const adjustedFrame = Math.max(0, frame - delay);

  let opacity = 1;
  let translateY = 0;
  let scale = 1;

  if (style === "slide-up") {
    opacity = interpolate(adjustedFrame, [0, 20], [0, 1], {
      extrapolateRight: "clamp",
    });
    translateY = interpolate(adjustedFrame, [0, 25], [60, 0], {
      extrapolateRight: "clamp",
    });
  } else if (style === "fade") {
    opacity = interpolate(adjustedFrame, [0, 25], [0, 1], {
      extrapolateRight: "clamp",
    });
  } else if (style === "scale") {
    scale = spring({ frame: adjustedFrame, fps, config: { damping: 10, stiffness: 80 } });
    opacity = interpolate(adjustedFrame, [0, 15], [0, 1], {
      extrapolateRight: "clamp",
    });
  } else if (style === "typewriter") {
    const chars = Math.floor(interpolate(adjustedFrame, [0, text.length * 3], [0, text.length], {
      extrapolateRight: "clamp",
    }));
    const displayText = text.slice(0, chars);
    return (
      <span
        style={{
          fontSize,
          color,
          fontFamily,
          fontWeight,
          textAlign,
          maxWidth,
          textShadow: shadow ? "0 2px 20px rgba(0,0,0,0.8), 0 0 40px rgba(0,0,0,0.5)" : "none",
          WebkitTextStroke: outline ? `2px ${COLORS.green}` : "none",
          letterSpacing: "0.02em",
          lineHeight: 1.2,
        }}
      >
        {displayText}
        <span style={{ opacity: Math.sin(frame * 0.2) > 0 ? 1 : 0 }}>|</span>
      </span>
    );
  }

  const backgroundStyle = gradient
    ? {
        background: gradient,
        WebkitBackgroundClip: "text" as const,
        WebkitTextFillColor: "transparent" as const,
        backgroundClip: "text" as const,
      }
    : { color };

  return (
    <span
      style={{
        fontSize,
        fontFamily,
        fontWeight,
        textAlign,
        maxWidth,
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        display: "block",
        textShadow: shadow && !gradient ? "0 2px 20px rgba(0,0,0,0.9), 0 0 60px rgba(0,0,0,0.6)" : "none",
        WebkitTextStroke: outline ? `2px ${COLORS.green}` : "none",
        letterSpacing: "0.02em",
        lineHeight: 1.2,
        ...backgroundStyle,
      }}
    >
      {text}
    </span>
  );
};

interface ChecklistProps {
  items: string[];
  delay?: number;
  color?: string;
  checkColor?: string;
}

export const AnimatedChecklist: React.FC<ChecklistProps> = ({
  items,
  delay = 0,
  color = COLORS.white,
  checkColor = COLORS.green,
}) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 24,
        alignItems: "flex-start",
      }}
    >
      {items.map((item, i) => {
        const itemFrame = Math.max(0, frame - delay - i * 20);
        const opacity = interpolate(itemFrame, [0, 20], [0, 1], {
          extrapolateRight: "clamp",
        });
        const translateX = interpolate(itemFrame, [0, 25], [-80, 0], {
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 20,
              opacity,
              transform: `translateX(${translateX}px)`,
            }}
          >
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: "50%",
                background: `linear-gradient(135deg, ${checkColor}, ${COLORS.greenDark})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 26,
                fontWeight: "bold",
                color: COLORS.white,
                boxShadow: `0 0 20px ${checkColor}88`,
                flexShrink: 0,
              }}
            >
              ✓
            </div>
            <span
              style={{
                fontSize: 46,
                color,
                fontFamily: "'Arial', sans-serif",
                fontWeight: "700",
                textShadow: "0 2px 15px rgba(0,0,0,0.8)",
              }}
            >
              {item}
            </span>
          </div>
        );
      })}
    </div>
  );
};

interface PriceTagProps {
  label: string;
  price: string;
  delay?: number;
  color?: string;
}

export const PriceTag: React.FC<PriceTagProps> = ({
  label,
  price,
  delay = 0,
  color = COLORS.green,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const adjustedFrame = Math.max(0, frame - delay);
  const sc = spring({ frame: adjustedFrame, fps, config: { damping: 12, stiffness: 100 } });

  return (
    <div
      style={{
        transform: `scale(${sc})`,
        background: `linear-gradient(135deg, ${color}22, ${color}44)`,
        border: `3px solid ${color}`,
        borderRadius: 24,
        padding: "20px 36px",
        textAlign: "center",
        backdropFilter: "blur(10px)",
        boxShadow: `0 8px 32px ${color}44, 0 0 0 1px ${color}22`,
      }}
    >
      <div
        style={{
          fontSize: 36,
          color: COLORS.white,
          fontFamily: "'Arial', sans-serif",
          fontWeight: "600",
          opacity: 0.9,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: 58,
          color,
          fontFamily: "'Arial Black', Arial, sans-serif",
          fontWeight: "900",
          textShadow: `0 0 20px ${color}88`,
          lineHeight: 1.1,
        }}
      >
        {price}
      </div>
    </div>
  );
};

interface SocialBadgeProps {
  platform: string;
  handle: string;
  delay?: number;
  color?: string;
  icon?: string;
}

export const SocialBadge: React.FC<SocialBadgeProps> = ({
  platform,
  handle,
  delay = 0,
  color = COLORS.green,
  icon = "📱",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const adjustedFrame = Math.max(0, frame - delay);
  const sc = spring({ frame: adjustedFrame, fps, config: { damping: 14, stiffness: 90 } });
  const translateY = interpolate(adjustedFrame, [0, 25], [40, 0], {
    extrapolateRight: "clamp",
  });
  const opacity = interpolate(adjustedFrame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        transform: `scale(${sc}) translateY(${translateY}px)`,
        opacity,
        display: "flex",
        alignItems: "center",
        gap: 18,
        background: `linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,0,0,0.5))`,
        border: `2px solid ${color}88`,
        borderRadius: 60,
        padding: "16px 32px",
        backdropFilter: "blur(10px)",
      }}
    >
      <span style={{ fontSize: 40 }}>{icon}</span>
      <div>
        <div
          style={{
            fontSize: 26,
            color: color,
            fontFamily: "'Arial', sans-serif",
            fontWeight: "700",
            lineHeight: 1,
          }}
        >
          {platform}
        </div>
        <div
          style={{
            fontSize: 34,
            color: COLORS.white,
            fontFamily: "'Arial', sans-serif",
            fontWeight: "400",
            lineHeight: 1.2,
          }}
        >
          {handle}
        </div>
      </div>
    </div>
  );
};

interface NarratorBoxProps {
  text: string;
  delay?: number;
}

export const NarratorBox: React.FC<NarratorBoxProps> = ({ text, delay = 0 }) => {
  const frame = useCurrentFrame();
  const adjustedFrame = Math.max(0, frame - delay);
  const opacity = interpolate(adjustedFrame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(adjustedFrame, [0, 25], [40, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${translateY}px)`,
        background: "linear-gradient(135deg, rgba(46,204,64,0.2), rgba(0,0,0,0.8))",
        border: "2px solid rgba(46,204,64,0.6)",
        borderRadius: 24,
        padding: "28px 40px",
        backdropFilter: "blur(16px)",
        maxWidth: 920,
        textAlign: "center",
        boxShadow: "0 8px 40px rgba(0,0,0,0.5)",
      }}
    >
      <div
        style={{
          fontSize: 36,
          color: COLORS.white,
          fontFamily: "'Georgia', serif",
          fontStyle: "italic",
          lineHeight: 1.5,
          textShadow: "0 2px 10px rgba(0,0,0,0.8)",
        }}
      >
        {text}
      </div>
    </div>
  );
};

interface DialogueProps {
  speaker: string;
  text: string;
  delay?: number;
  speakerColor?: string;
  align?: "left" | "right";
}

export const DialogueBubble: React.FC<DialogueProps> = ({
  speaker,
  text,
  delay = 0,
  speakerColor = COLORS.green,
  align = "left",
}) => {
  const frame = useCurrentFrame();
  const adjustedFrame = Math.max(0, frame - delay);
  const opacity = interpolate(adjustedFrame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });
  const translateX = interpolate(
    adjustedFrame,
    [0, 20],
    [align === "left" ? -60 : 60, 0],
    { extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        opacity,
        transform: `translateX(${translateX}px)`,
        display: "flex",
        flexDirection: "column",
        alignItems: align === "left" ? "flex-start" : "flex-end",
        maxWidth: 860,
        alignSelf: align === "left" ? "flex-start" : "flex-end",
      }}
    >
      <div
        style={{
          fontSize: 30,
          color: speakerColor,
          fontFamily: "'Arial Black', sans-serif",
          fontWeight: "900",
          marginBottom: 6,
          textShadow: `0 0 20px ${speakerColor}88`,
          textTransform: "uppercase",
          letterSpacing: "0.1em",
        }}
      >
        {speaker}
      </div>
      <div
        style={{
          background: "linear-gradient(135deg, rgba(0,0,0,0.8), rgba(20,20,20,0.9))",
          border: `2px solid ${speakerColor}66`,
          borderRadius: 20,
          padding: "22px 32px",
          backdropFilter: "blur(16px)",
          boxShadow: `0 8px 30px rgba(0,0,0,0.6), 0 0 20px ${speakerColor}22`,
        }}
      >
        <div
          style={{
            fontSize: 40,
            color: COLORS.white,
            fontFamily: "'Georgia', serif",
            fontStyle: "italic",
            lineHeight: 1.4,
            textShadow: "0 1px 8px rgba(0,0,0,0.8)",
          }}
        >
          "{text}"
        </div>
      </div>
    </div>
  );
};
