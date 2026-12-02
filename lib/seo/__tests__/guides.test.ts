import { describe, it, expect } from 'vitest';
import { cleanGuideTitle, getAllGuides, getGuideBySlug, resolveGuideLink } from '../guides';
import { getAllSeoPageSlugs } from '../pages';

describe('Guide pages (/guide/[slug] from pages_4000.json)', () => {
  it('loads the guides with unique slugs and no keyword that already has a /<slug> page', () => {
    const guides = getAllGuides();
    const master = new Set(getAllSeoPageSlugs());
    expect(guides.length).toBeGreaterThan(2000);
    expect(new Set(guides.map((g) => g.slug)).size).toBe(guides.length);
    expect(guides.some((g) => master.has(g.slug))).toBe(false);
  });

  it('every guide has the content the page renders', () => {
    for (const g of getAllGuides()) {
      expect(g.slug).toMatch(/^[a-z0-9-]+$/);
      expect(g.h1.length).toBeGreaterThan(5);
      expect(g.metaDescription.length).toBeGreaterThan(50);
      expect(g.sections.length).toBeGreaterThan(0);
      expect(g.image.startsWith('/images/')).toBe(true);
    }
  });

  it('resolves related links to the guide, the existing /<slug> page, or nothing', () => {
    const guide = getAllGuides()[0]!;
    expect(resolveGuideLink(guide.slug)).toBe(`/guide/${guide.slug}`);
    const masterSlug = getAllSeoPageSlugs()[0]!;
    expect(resolveGuideLink(masterSlug)).toBe(`/${masterSlug}`);
    expect(resolveGuideLink('no-such-page-xyz')).toBeNull();
    expect(getGuideBySlug(masterSlug)).toBeNull();
  });

  it('strips the old brand suffix from titles', () => {
    expect(cleanGuideTitle('Roku Tv: Review (2026) | IPTVSubs8K')).toBe('Roku Tv: Review (2026)');
  });
});
