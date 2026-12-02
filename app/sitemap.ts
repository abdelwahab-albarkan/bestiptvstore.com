import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/data/site';
import { ROUTES, getBlogRoutes, getGuideRoutes, getSeoRoutes } from '@/lib/seo/routes';
import { getCanonicalUrl } from '@/lib/seo/metadata';

// Generate the sitemap once at build time (where data/ and content/ are on disk).
// Runtime ISR regeneration on Vercel ran without those files and silently produced
// a sitemap containing only the 16 core routes.
export const dynamic = 'force-static';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [dynamicBlogRoutes, seoRoutes, guideRoutes] = await Promise.all([
    getBlogRoutes(),
    getSeoRoutes(),
    getGuideRoutes(),
  ]);

  // Aggregate all registered marketing, blog, programmatic SEO and guide routes
  const allRoutes = [...ROUTES, ...dynamicBlogRoutes, ...seoRoutes, ...guideRoutes];
  const now = new Date();

  const seenUrls = new Set<string>();
  const sitemapEntries: MetadataRoute.Sitemap = [];

  for (const route of allRoutes) {
    if (!route || !route.path) continue;

    // Guard: exclude any internal, admin, or checkout routes from sitemap
    if (
      route.path.startsWith('/api') ||
      route.path.startsWith('/admin') ||
      route.path.startsWith('/checkout')
    ) {
      continue;
    }

    // Generate normalized absolute canonical URL
    const url = getCanonicalUrl(route.path);

    // Deduplicate URLs to avoid duplicate entries in sitemap XML
    if (seenUrls.has(url)) {
      continue;
    }
    seenUrls.add(url);

    sitemapEntries.push({
      url,
      lastModified: route.lastModified || now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    });
  }

  return sitemapEntries;
}

