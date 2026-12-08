import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Phayao Tourism",
    short_name: "Phayao Tourism",
    description: "เว็บไซต์ส่งเสริมการท่องเที่ยวจังหวัดพะเยา (Teawphayao)",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
