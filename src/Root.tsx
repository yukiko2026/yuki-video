import "./index.css";
import { Composition } from "remotion";
import { InstagramReel, instagramReelSchema } from "./compositions/InstagramReel";
import { HarmoniaTitle, harmoniaTitleSchema } from "./compositions/HarmoniaTitle";
import { Announcement, announcementSchema } from "./compositions/Announcement";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Instagram縦型 (1080x1920 / 15秒) */}
      <Composition
        id="InstagramReel"
        component={InstagramReel}
        schema={instagramReelSchema}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          title: "今日の問い",
          subtitle: "あなたにとって、\n大切なものは何ですか？",
          name: "こばしりゆきこ",
          bgColor: "#F8F3E8",
          textColor: "#4A3828",
          accentColor: "#B8972D",
        }}
      />

      {/* Harmonia・講座タイトル (1920x1080 / 8秒) */}
      <Composition
        id="HarmoniaTitle"
        component={HarmoniaTitle}
        schema={harmoniaTitleSchema}
        durationInFrames={120}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          title: "Harmonia",
          subtitle: "5月② わたしを知る",
          date: "2026年5月",
          tagline: "本来のわたしで、在る。",
        }}
      />

      {/* お知らせ縦型 (1080x1920 / 10秒) */}
      <Composition
        id="Announcement"
        component={Announcement}
        schema={announcementSchema}
        durationInFrames={120}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          label: "お知らせ",
          title: "Harmonia 6月開催",
          body: "本来のわたしで在るための\nオンラインサロン",
          date: "2026年6月14日（日）",
          time: "10:00〜12:00",
          cta: "詳細はプロフィールリンクから",
        }}
      />
    </>
  );
};
