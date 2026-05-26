import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { z } from "zod";

export const instagramReelSchema = z.object({
  title: z.string().default("今日の問い"),
  subtitle: z.string().default("あなたにとって、大切なものは何ですか？"),
  name: z.string().default("こばしりゆきこ"),
  bgColor: z.string().default("#F8F3E8"),
  textColor: z.string().default("#4A3828"),
  accentColor: z.string().default("#B8972D"),
});

type Props = z.infer<typeof instagramReelSchema>;

export const InstagramReel: React.FC<Props> = ({
  title,
  subtitle,
  name,
  bgColor,
  textColor,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });
  const titleY = spring({ frame, fps, config: { damping: 15 }, from: 60, to: 0 });

  const subtitleOpacity = interpolate(frame, [20, 45], [0, 1], {
    extrapolateRight: "clamp",
  });
  const subtitleY = spring({
    frame: frame - 20,
    fps,
    config: { damping: 15 },
    from: 40,
    to: 0,
  });

  const lineScale = interpolate(frame, [10, 40], [0, 1], {
    extrapolateRight: "clamp",
  });

  const nameOpacity = interpolate(frame, [50, 70], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: bgColor, fontFamily: "Hiragino Mincho ProN, serif" }}>
      {/* 上部アクセントライン */}
      <div
        style={{
          position: "absolute",
          top: 120,
          left: "50%",
          transform: `translateX(-50%) scaleX(${lineScale})`,
          width: 80,
          height: 3,
          backgroundColor: accentColor,
          transformOrigin: "center",
        }}
      />

      {/* 中央コンテンツ */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
          width: "80%",
        }}
      >
        {/* タイトル */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            fontSize: 56,
            color: accentColor,
            letterSpacing: "0.1em",
            marginBottom: 48,
          }}
        >
          {title}
        </div>

        {/* 区切り線 */}
        <div
          style={{
            width: `${lineScale * 100}%`,
            height: 1,
            backgroundColor: "#D4C4A8",
            margin: "0 auto 48px",
          }}
        />

        {/* サブタイトル（問い） */}
        <div
          style={{
            opacity: subtitleOpacity,
            transform: `translateY(${subtitleY}px)`,
            fontSize: 40,
            color: textColor,
            lineHeight: 1.8,
            letterSpacing: "0.05em",
            whiteSpace: "pre-wrap",
          }}
        >
          {subtitle}
        </div>
      </div>

      {/* 下部 名前 */}
      <div
        style={{
          position: "absolute",
          bottom: 180,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: nameOpacity,
          fontSize: 28,
          color: "#D4C4A8",
          letterSpacing: "0.15em",
        }}
      >
        {name}
      </div>

      {/* 下部アクセントライン */}
      <div
        style={{
          position: "absolute",
          bottom: 120,
          left: "50%",
          transform: `translateX(-50%) scaleX(${lineScale})`,
          width: 80,
          height: 3,
          backgroundColor: accentColor,
          transformOrigin: "center",
        }}
      />
    </AbsoluteFill>
  );
};
