import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { z } from "zod";

export const harmoniaTitleSchema = z.object({
  title: z.string().default("Harmonia"),
  subtitle: z.string().default("5月② わたしを知る"),
  date: z.string().default("2026年5月"),
  tagline: z.string().default("本来のわたしで、在る。"),
});

type Props = z.infer<typeof harmoniaTitleSchema>;

export const HarmoniaTitle: React.FC<Props> = ({ title, subtitle, date, tagline }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bgOpacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: "clamp" });

  const titleY = spring({ frame, fps, config: { damping: 12 }, from: 80, to: 0 });
  const titleOpacity = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: "clamp" });

  const subtitleOpacity = interpolate(frame, [25, 50], [0, 1], { extrapolateRight: "clamp" });
  const subtitleY = spring({ frame: frame - 25, fps, config: { damping: 15 }, from: 40, to: 0 });

  const lineScale = interpolate(frame, [15, 50], [0, 1], { extrapolateRight: "clamp" });

  const dateOpacity = interpolate(frame, [55, 75], [0, 1], { extrapolateRight: "clamp" });
  const taglineOpacity = interpolate(frame, [70, 90], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        fontFamily: "Hiragino Mincho ProN, serif",
        overflow: "hidden",
      }}
    >
      {/* 背景 グラデーション */}
      <AbsoluteFill
        style={{
          background: "linear-gradient(135deg, #4A3828 0%, #6B5040 50%, #4A3828 100%)",
          opacity: bgOpacity,
        }}
      />

      {/* 金箔テクスチャ風オーバーレイ */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 30% 40%, rgba(184,151,45,0.15) 0%, transparent 60%)",
        }}
      />

      {/* 中央コンテンツ */}
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 0,
        }}
      >
        {/* メインタイトル */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            fontSize: 120,
            color: "#B8972D",
            letterSpacing: "0.2em",
            marginBottom: 24,
          }}
        >
          {title}
        </div>

        {/* アクセントライン */}
        <div
          style={{
            width: `${lineScale * 400}px`,
            height: 1,
            backgroundColor: "#B8972D",
            opacity: 0.6,
            marginBottom: 48,
          }}
        />

        {/* サブタイトル */}
        <div
          style={{
            opacity: subtitleOpacity,
            transform: `translateY(${subtitleY}px)`,
            fontSize: 52,
            color: "#F8F3E8",
            letterSpacing: "0.15em",
            marginBottom: 80,
          }}
        >
          {subtitle}
        </div>

        {/* タグライン */}
        <div
          style={{
            opacity: taglineOpacity,
            fontSize: 32,
            color: "#D4C4A8",
            letterSpacing: "0.2em",
          }}
        >
          {tagline}
        </div>
      </AbsoluteFill>

      {/* 日付（右下） */}
      <div
        style={{
          position: "absolute",
          bottom: 60,
          right: 80,
          opacity: dateOpacity,
          fontSize: 26,
          color: "#D4C4A8",
          letterSpacing: "0.1em",
        }}
      >
        {date}
      </div>
    </AbsoluteFill>
  );
};
