import { ImageResponse } from "next/og";
import { hero, profile, work } from "@/content/site";

/** The card shown when the site is shared on LinkedIn, Slack, X and so on. Built once, from the content file. */
export const alt = `${profile.name}: ${hero.middle.headline} ${hero.middle.mark}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ACCENT = "#2456d6";
const MUTED = "#55585f";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#f6f5f1",
          color: "#0c0d0f",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 30, color: MUTED }}>
          <div style={{ width: 18, height: 18, borderRadius: 9, background: ACCENT, marginRight: 16 }} />
          {profile.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -3, lineHeight: 1.05 }}>{hero.middle.headline}</div>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -3, lineHeight: 1.05, color: ACCENT }}>{hero.middle.mark}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: MUTED }}>
          <div>{work.headline.replace(/\.$/, "")}</div>
          <div>{profile.location}</div>
        </div>
      </div>
    ),
    size,
  );
}
