import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { createClient } from "@/lib/supabase/server";

const routes = [
  "",
  "/about",
  "/services",
  "/services/website-design",
  "/services/business-websites",
  "/services/ecommerce",
  "/services/custom-website-design",
  "/projects",
  "/pricing",
  "/quote",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = routes.map((route) => ({
    url: new URL(route, SITE_URL).toString(),
  }));

  try {
    const supabase = await createClient();
    const { data: projects, error } = await supabase
      .from("projects")
      .select("slug")
      .eq("is_active", true);

    if (error || !projects?.length) return staticRoutes;

    const projectRoutes: MetadataRoute.Sitemap = projects
      .filter((project) => Boolean(project.slug))
      .map((project) => ({
        url: new URL(`/projects/${project.slug}`, SITE_URL).toString(),
      }));

    return [...staticRoutes, ...projectRoutes];
  } catch {
    // Keep the static sitemap available if the CMS is temporarily unreachable.
    return staticRoutes;
  }
}
