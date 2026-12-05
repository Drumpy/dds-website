import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale, locales } from "@/i18n/locale";
import { siteName, siteUrl, socialImageSize } from "@/lib/site";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function GET(_request: Request, context: RouteContext<"/og/[locale]">) {
  const { locale } = await context.params;
  if (!isLocale(locale)) {
    return new Response(null, { status: 404 });
  }

  const { meta } = getDictionary(locale);
  const icon = await readFile(join(process.cwd(), "src/app/apple-icon.png"), "base64");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 76px 72px",
          backgroundColor: "#101012",
          backgroundImage:
            "radial-gradient(ellipse at 95% 0%, #1e90ff 0%, #191970 40%, transparent 72%), linear-gradient(145deg, #191970 0%, #101012 72%)",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/png;base64,${icon}`} alt="" width={56} height={56} />
          <span style={{ color: "#e1e9ff", fontSize: 28 }}>{siteUrl.hostname.replace("www.", "")}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <span style={{ fontSize: 96, fontWeight: 700, letterSpacing: -5, lineHeight: 1 }}>
            {siteName}
          </span>
          <span style={{ color: "#e1e9ff", fontSize: 39, lineHeight: 1.2 }}>{meta.role}</span>
        </div>
      </div>
    ),
    socialImageSize,
  );
}
