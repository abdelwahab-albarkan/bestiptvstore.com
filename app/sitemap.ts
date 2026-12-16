import type { MetadataRoute } from 'next';
import { MAX_TOTAL_PUBLIC_PAGES, ROUTES, getBlogRoutes, getSeoRoutes } from '@/lib/seo/routes';
import { getCanonicalUrl } from '@/lib/seo/metadata';

// Generate the sitemap once at build time (where data/ and content/ are on disk).
export const dynamic = 'force-static';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [dynamicBlogRoutes, seoRoutes] = await Promise.all([
    getBlogRoutes(),
    getSeoRoutes(),
  ]);

  // Aggregate core, blog, and active programmatic SEO routes within the 500-page cap
  const allRoutes = [...ROUTES, ...dynamicBlogRoutes, ...seoRoutes];
  const now = new Date();

  const seenUrls = new Set<string>();
  const sitemapEntries: MetadataRoute.Sitemap = [];

  for (const route of allRoutes) {
    if (sitemapEntries.length >= MAX_TOTAL_PUBLIC_PAGES) break;
    if (!route || !route.path) continue;

    // Guard: exclude any internal, admin, or checkout routes from sitemap
    if (
      route.path.startsWith('/api') ||
      route.path.startsWith('/admin') ||
      route.path.startsWith('/checkout') ||
      route.path.startsWith('/guide')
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

