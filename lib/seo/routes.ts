import { getAllPosts } from '@/lib/blog';
import { getAllSeoPages, SeoPage } from '@/lib/seo/pages';
import { CURATED_SEO_SLUG_SET, SEO_SLUG_REDIRECTS } from '@/lib/seo/curation';

export type RouteEntry = {
  path: string;
  priority: number;
  changeFrequency: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  lastModified?: Date;
};

/** Strict public page cap across core routes, blog posts, and programmatic SEO pages. */
export const MAX_TOTAL_PUBLIC_PAGES = 500;

export const ROUTES: RouteEntry[] = [
  { path: '/', priority: 1.0, changeFrequency: 'weekly' },
  { path: '/pricing', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/channels', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/free-trial', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/setup', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/setup/firestick', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/setup/android', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/setup/ios', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/setup/smart-tv', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/setup/windows', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/setup/mac', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/blog', priority: 0.7, changeFrequency: 'daily' },
  { path: '/directory', priority: 0.7, changeFrequency: 'weekly' },
  { path: '/privacy', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/terms', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/refund-policy', priority: 0.3, changeFrequency: 'yearly' },
];

/**
 * Returns the curated, non-cannibalizing subset of programmatic SEO pages
 * within the strict 500-page public cap. Excludes any slug that 301-redirects
 * or falls outside the verified US IPTV topical allowlist.
 */
export async function getActiveSeoPages(): Promise<SeoPage[]> {
  const [posts, pages] = await Promise.all([getAllPosts(), Promise.resolve(getAllSeoPages())]);
  const reservedCount = ROUTES.length + posts.length;
  const maxSeoPages = Math.max(0, MAX_TOTAL_PUBLIC_PAGES - reservedCount);

  const curated = pages.filter(
    (p) => CURATED_SEO_SLUG_SET.has(p.slug) && !SEO_SLUG_REDIRECTS[`/${p.slug}`]
  );

  return curated.slice(0, maxSeoPages);
}

export async function getActiveSeoPageBySlug(slug: string): Promise<SeoPage | null> {
  const activePages = await getActiveSeoPages();
  return activePages.find((p) => p.slug === slug) || null;
}

export async function getActiveSeoPageSlugs(): Promise<string[]> {
  const activePages = await getActiveSeoPages();
  return activePages.map((p) => p.slug);
}

/**
 * Returns dynamic blog routes populated from the MDX blog loader.
 */
export async function getBlogRoutes(): Promise<RouteEntry[]> {
  try {
    const posts = await getAllPosts();
    return posts.map((post) => ({
      path: `/blog/${post.slug}`,
      priority: 0.6,
      changeFrequency: 'monthly',
      lastModified: new Date(post.frontmatter.date),
    }));
  } catch (err) {
    console.error('[getBlogRoutes Error]', err);
    throw err;
  }
}

/**
 * Returns dynamic programmatic SEO routes capped to keep total site pages at 500.
 */
export async function getSeoRoutes(): Promise<RouteEntry[]> {
  try {
    const activePages = await getActiveSeoPages();

    return activePages.map((page) => {
      let priority = 0.7;
      if (page.priority.startsWith('P1')) priority = 0.9;
      else if (page.priority.startsWith('P2')) priority = 0.8;
      else if (page.priority.startsWith('P3')) priority = 0.7;
      else if (page.priority.startsWith('P4')) priority = 0.6;

      return {
        path: `/${page.slug}`,
        priority,
        changeFrequency: 'weekly',
        lastModified: new Date('2026-12-14'),
      };
    });
  } catch (err) {
    // Never ship a silently truncated sitemap: fail loudly so the build/revalidation errors out.
    console.error('[getSeoRoutes Error]', err);
    throw err;
  }
}

/**
 * Guide routes (/guide/[slug]) are intentionally excluded from the 500-page public cap
 * to prevent scaled-content index bloat.
 */
export async function getGuideRoutes(): Promise<RouteEntry[]> {
  return [];
}
