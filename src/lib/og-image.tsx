import { ImageResponse } from "next/og";
import fs from "fs";
import path from "path";

export const ogSize = { width: 1200, height: 630 };
export const ogAlt = "The CodeVerse Hub — We build open source. Together.";
export const ogContentType = "image/png";

let cachedLogo: string | null | undefined;

function getLogoDataUri(): string | null {
  if (cachedLogo !== undefined) return cachedLogo;
  try {
    const buffer = fs.readFileSync(path.join(process.cwd(), "public/logo.png"));
    cachedLogo = `data:image/png;base64,${buffer.toString("base64")}`;
  } catch {
    cachedLogo = null;
  }
  return cachedLogo;
}

export function createOgImage() {
  const logo = getLogoDataUri();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "radial-gradient(circle at 15% 20%, rgba(59,130,246,0.30), transparent 45%), radial-gradient(circle at 85% 85%, rgba(59,130,246,0.16), transparent 50%), #050505",
          color: "#fefefe",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          {logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={logo}
              alt=""
              width={64}
              height={64}
              style={{ borderRadius: "16px" }}
            />
          ) : null}
          <span style={{ fontSize: 30, fontWeight: 700, letterSpacing: "-0.02em" }}>
            The CodeVerse Hub
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <span
            style={{
              fontSize: 88,
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 1.02,
            }}
          >
            We build open source.
          </span>
          <span
            style={{
              fontSize: 88,
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 1.02,
              color: "#3b82f6",
            }}
          >
            Together.
          </span>
          <span style={{ fontSize: 28, color: "#a1a1aa", marginTop: "18px" }}>
            Developer community · Discord bots · Linux · developer tools
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 24,
            color: "#71717a",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: "24px",
          }}
        >
          <span>thecodeversehub.tech</span>
          <span>Write code. Review PRs. Ship together.</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
