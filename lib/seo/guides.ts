import fs from 'fs';
import path from 'path';
import { getAllSeoPageSlugs } from '@/lib/seo/pages';

/**
 * Guide pages from data/pages_4000.json, served at /guide/[slug].
 *
 * Read from disk at build time only: /guide pages are fully static (dynamicParams = false),
 * so the 31 MB data file never has to ship with a serverless function.
 *
 * Keywords that already have a page at /<slug> (seo_pages_master.json) are skipped, so the
 * same keyword never has two competing URLs.
 */

export interface GuideSection {
  title: string;
  content: string;
}

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface GuideSpec {
  label: string;
  value: string;
}

export interface GuideRelatedLink {
  slug: string;
  title: string;
  path: string;
  primaryKeyword: string;
}

export interface GuidePage {
  id: number;
  slug: string;
  path: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  clusterId: string;
  cluster: string;
  title: string;
  h1: string;
  metaDescription: string;
  searchIntent: string;
  readTime: string;
  image: string;
  specs: GuideSpec[];
  sections: GuideSection[];
  faqs: GuideFaq[];
  isIndexable: boolean;
  lastModified: string;
  relatedLinks: GuideRelatedLink[];
}

const DATA_FILE = path.join(process.cwd(), 'data', 'pages_4000.json');

let cache: { all: GuidePage[]; bySlug: Map<string, GuidePage>; masterSlugs: Set<string> } | null = null;

function load() {
  if (cache) return cache;
  if (!fs.existsSync(DATA_FILE)) {
    throw new Error(`[Guides Loader] Missing data file at ${DATA_FILE}`);
  }
  const raw = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')) as GuidePage[];
  const masterSlugs = new Set(getAllSeoPageSlugs());
  const seen = new Set<string>();
  const all = raw.filter((p) => {
    if (!p.isIndexable || masterSlugs.has(p.slug) || seen.has(p.slug)) return false;
    seen.add(p.slug);
    return true;
  });
  cache = { all, bySlug: new Map(all.map((p) => [p.slug, p])), masterSlugs };
  return cache;
}

export function getAllGuides(): GuidePage[] {
  return load().all;
}

export function getGuideBySlug(slug: string): GuidePage | null {
  return load().bySlug.get(slug) ?? null;
}

export function getAllGuideSlugs(): string[] {
  return load().all.map((p) => p.slug);
}

/** Old titles end with the previous brand; the layout template adds the current one. */
export function cleanGuideTitle(title: string): string {
  return title.replace(/\s*\|\s*IPTVSubs8K\s*$/i, '').trim();
}

/**
 * Where a related link should point: the /guide page if it exists, the existing /<slug>
 * page when that keyword lives there, or nowhere (link dropped).
 */
export function resolveGuideLink(slug: string): string | null {
  const { bySlug, masterSlugs } = load();
  if (bySlug.has(slug)) return `/guide/${slug}`;
  if (masterSlugs.has(slug)) return `/${slug}`;
  return null;
}
