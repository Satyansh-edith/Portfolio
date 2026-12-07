import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://satyanshdubey.vercel.app/" },
    { url: "https://satyanshdubey.vercel.app/projects/maitri" },
  ];
}
