import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { products } from "@/data/products";
import { stones } from "@/data/stones";

const baseUrl = "https://clinicadomarmore.pt";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/empresa",
    "/projetos",
    "/produtos",
    "/tratamentos",
    "/pedras",
    "/contacto",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const projectPages = projects.map((p) => ({
    url: `${baseUrl}/projetos/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const productPages = products.map((p) => ({
    url: `${baseUrl}/produtos/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const stonePages = stones.map((s) => ({
    url: `${baseUrl}/pedras/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...projectPages, ...productPages, ...stonePages];
}
