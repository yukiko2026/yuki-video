import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { z } from "zod";

export const announcementSchema = z.object({
  label: z.string().default("お知らせ"),
  title: z.string().default("Harmonia 6月開催"),
  body: z.string().default("本来のわたしで在るための\nオンラインサロン"),
  date: z.string().default("2026年6月14日（日）"),
  time: z.string().default("10:00〜12:00"),
  cta: z.string().default("詳細はプロフィールリンクから"),
});

type Props = z.infer<typeof announcementSchema>;

export const Announcement: React.FC<Props> = ({ label, title, body, date, time, cta }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bgScale = spring({ frame, fps, config: { damping: 20 }, from: 1.1, to: 1 });
  const headerOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });

  const labelY = spring({ frame, fps, config: { damping: 15 }, from: -30, to: 0 });
  const titleY = spring({ frame: frame - 10, fps, config: { damping: 15 }, from: 50, to: 0 });
  const titleOpacity = interpolate(frame, [10, 30], [0, 1], { extrapolateRight: "clamp" });

  const bodyOpacity = interpolate(frame, [30, 55], [0, 1], { extrapolateRight: "clamp" });
  const bodyY = spring({ frame: frame - 30, fps, config: { damping: 18 }, from: 30, to: 0 });

  const detailOpacity = interpolate(frame, [50, 70], [0, 1], { extrapolateRight: "clamp" });
  const ctaOpacity = interpolate(frame, [70, 90], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#F8F3E8",
        fontFamily: "Hiragino Mincho ProN, serif",
        transform: `scale(${bgScale})`,
      }}
    >
      {/* ヘッダー帯 */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 280,
          backgroundColor: "#4A3828",
          opacity: headerOpacity,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            transform: `translateY(${labelY}px)`,
            fontSize: 36,
            color: "#B8972D",
            letterSpacing: "0.3em",
          }}
        >
          {label}
        </div>
      </div>

      {/* メインコンテンツ */}
      <div
        style={{
          position: "absolute",
          top: 320,
          left: 80,
          right: 80,
        }}
      >
        {/* タイトル */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            fontSize: 64,
            color: "#4A3828",
            letterSpacing: "0.08em",
            lineHeight: 1.4,
            marginBottom: 60,
          }}
        >
          {title}
        </div>

        {/* 区切り線 */}
        <div
          style={{
            width: "100%",
            height: 1,
            backgroundColor: "#D4C4A8",
            marginBottom: 60,
          }}
        />

        {/* 本文 */}
        <div
          style={{
            opacity: bodyOpacity,
            transform: `translateY(${bodyY}px)`,
            fontSize: 42,
            color: "#4A3828",
            lineHeight: 1.9,
            whiteSpace: "pre-wrap",
            marginBottom: 80,
          }}
        >
          {body}
        </div>

        {/* 日時詳細 */}
        <div
          style={{
            opacity: detailOpacity,
            backgroundColor: "#4A3828",
            padding: "48px 56px",
            borderRadius: 16,
            marginBottom: 60,
          }}
        >
          <div style={{ fontSize: 36, color: "#B8972D", marginBottom: 20, letterSpacing: "0.1em" }}>
            📅 {date}
          </div>
          <div style={{ fontSize: 36, color: "#F8F3E8", letterSpacing: "0.1em" }}>
            🕐 {time}
          </div>
        </div>
      </div>

      {/* CTA（下部） */}
      <div
        style={{
          position: "absolute",
          bottom: 120,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: ctaOpacity,
          fontSize: 30,
          color: "#B8972D",
          letterSpacing: "0.1em",
        }}
      >
        ▼ {cta}
      </div>
    </AbsoluteFill>
  );
};
