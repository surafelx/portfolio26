import { ImageResponse } from "next/og";
import { site } from "@/lib/content";

/** The card shown when the site is shared on LinkedIn, Slack, X and so on. Built from the profile, at build time. */
export const alt = site.profile.seoTitle || site.profile.shortName;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const { profile, settings } = site;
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
        <div style={{ display: "flex", alignItems: "center", fontSize: 30, color: "#55585f" }}>
          <div style={{ width: 18, height: 18, borderRadius: 9, background: settings.accentLight, marginRight: 16 }} />
          {profile.shortName || profile.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -3, lineHeight: 1.05 }}>{profile.headline}</div>
          {profile.headlineMuted && (
            <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -3, lineHeight: 1.05, color: settings.accentLight }}>
              {profile.headlineMuted}
            </div>
          )}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#55585f" }}>
          <div>{profile.location}</div>
          <div>{profile.availability}</div>
        </div>
      </div>
    ),
    size,
  );
}
