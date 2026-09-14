import { NextResponse } from "next/server";
import projects from "@/app/data/projects.json";

const BASE_URL = "https://wahb.buttnetworks.com";

type Project = {
  id: string;
  title?: string;
  short?: string;
  updatedAt?: string;
  lastmod?: string;
  images?: string[];
  image?: string;
  video?: string;
  videos?: string[];
};

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toAbsoluteUrl(value: string): string {
  if (/^https?:\/\//i.test(value)) {
    return value;
  }

  return new URL(
    value.startsWith("/") ? value : `/${value}`,
    BASE_URL
  ).toString();
}

function getProjectLastMod(project: Project): string {
  const value = project.updatedAt ?? project.lastmod;

  if (!value) {
    return "2026-01-01";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "2026-01-01";
  }

  return date.toISOString();
}

function getUniqueUrls(values: string[] = []): string[] {
  return [...new Set(values.filter(Boolean).map(toAbsoluteUrl))];
}

export async function GET() {
  const urls = new Map<
    string,
    {
      lastmod?: string;
      images?: string[];
      videos?: {
        url: string;
        title: string;
        description: string;
      }[];
    }
  >();

  // Homepage
  urls.set(`${BASE_URL}/`, {
    lastmod: "2026-09-14",
  });

  // Projects index
  urls.set(`${BASE_URL}/projects`, {
    lastmod: "2026-09-14",
  });

  // Project pages
  for (const rawProject of projects as Project[]) {
    if (!rawProject?.id) continue;

    const loc = new URL(
      `/projects/${encodeURIComponent(rawProject.id)}`,
      BASE_URL
    ).toString();

    const images = getUniqueUrls([
      ...(rawProject.images ?? []),
      ...(rawProject.image ? [rawProject.image] : []),
    ]);

    const videoValues = getUniqueUrls([
      ...(rawProject.videos ?? []),
      ...(rawProject.video ? [rawProject.video] : []),
    ]);

    const videos = videoValues.map((url) => ({
      url,
      title: rawProject.title || rawProject.id,
      description: rawProject.short || rawProject.title || rawProject.id,
    }));

    // Deduplicate project IDs/URLs.
    if (!urls.has(loc)) {
      urls.set(loc, {
        lastmod: getProjectLastMod(rawProject),
        images,
        videos,
      });
    }
  }

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;

  xml += `<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
  xmlns:video="http://www.google.com/schemas/sitemap-video/1.1"
>\n`;

  for (const [loc, data] of urls) {
    xml += `  <url>\n`;
    xml += `    <loc>${escapeXml(loc)}</loc>\n`;

    if (data.lastmod) {
      xml += `    <lastmod>${escapeXml(data.lastmod)}</lastmod>\n`;
    }

    for (const image of data.images ?? []) {
      xml += `    <image:image>\n`;
      xml += `      <image:loc>${escapeXml(image)}</image:loc>\n`;
      xml += `    </image:image>\n`;
    }

    for (const video of data.videos ?? []) {
      xml += `    <video:video>\n`;
      xml += `      <video:content_loc>${escapeXml(video.url)}</video:content_loc>\n`;
      xml += `      <video:title>${escapeXml(video.title)}</video:title>\n`;
      xml += `      <video:description>${escapeXml(video.description)}</video:description>\n`;
      xml += `    </video:video>\n`;
    }

    xml += `  </url>\n`;
  }

  xml += `</urlset>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}