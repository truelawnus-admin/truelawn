import type { MetadataRoute } from "next";
import { services, serviceAreas, slugifyCity } from "@/lib/business";

export const dynamic = "force-static";

const siteUrl = "https://truelawn.us";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/services",
    "/areas",
    "/gallery",
    "/about",
    "/contact",
  ].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
  }));

  const serviceRoutes = services.map((service) => ({
    url: `${siteUrl}/services/${service.slug}`,
    lastModified: new Date(),
  }));

  const areaRoutes = serviceAreas.map((city) => ({
    url: `${siteUrl}/areas/${slugifyCity(city)}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...serviceRoutes, ...areaRoutes];
}
