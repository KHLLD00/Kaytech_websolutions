import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Kaytech Web Solutions — Website Design in Nigeria";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/logo-dark.svg"), "base64");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#10172a",
          color: "#e1e6f0",
          fontFamily: "sans-serif",
        }}
      >
        <img src={`data:image/svg+xml;base64,${logo}`} width={900} height={210} alt="" />
        <div style={{ marginTop: 56, fontSize: 36, fontWeight: 600 }}>
          Website Design in Nigeria
        </div>
      </div>
    ),
    size
  );
}
