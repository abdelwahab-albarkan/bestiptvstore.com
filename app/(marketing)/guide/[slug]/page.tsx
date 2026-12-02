import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowRight, BookOpen, ChevronRight, Clock } from 'lucide-react';

import { cleanGuideTitle, getAllGuideSlugs, getGuideBySlug, resolveGuideLink } from '@/lib/seo/guides';
import { buildMetadata, getCanonicalUrl } from '@/lib/seo/metadata';
import { breadcrumbSchema, faqSchema } from '@/lib/seo/schema';
import { SITE } from '@/lib/data/site';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

// Every guide is prerendered at build time; unknown slugs are a real 404 and nothing reads
// data/pages_4000.json at runtime.
export const dynamicParams = false;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllGuideSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return { title: 'Page Not Found', robots: { index: false, follow: false } };

  return buildMetadata({
    title: cleanGuideTitle(guide.title),
    description: guide.metaDescription,
    path: `/guide/${guide.slug}`,
    image: guide.image,
    keywords: [guide.primaryKeyword, ...guide.secondaryKeywords.slice(0, 5)],
  });
}

const paragraphs = (text: string) => text.split(/\n{2,}|\n/).map((p) => p.trim()).filter(Boolean);

export default async function GuidePage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const url = getCanonicalUrl(`/guide/${guide.slug}`);
  const imageUrl = guide.image.startsWith('http') ? guide.image : `${SITE.url}${encodeURI(guide.image)}`;
  const related = guide.relatedLinks
    .map((r) => ({ ...r, href: resolveGuideLink(r.slug) }))
    .filter((r): r is typeof r & { href: string } => r.href !== null && r.slug !== guide.slug)
    .slice(0, 6);

  const jsonLd = [
    breadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Guides', url: '/directory' },
      { name: guide.h1, url: `/guide/${guide.slug}` },
    ]),
    faqSchema(guide.faqs.map((f) => ({ question: f.question, answer: f.answer }))),
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: guide.h1,
      description: guide.metaDescription,
      image: imageUrl,
      url,
      dateModified: guide.lastModified,
      author: { '@type': 'Organization', name: SITE.name },
      publisher: {
        '@type': 'Organization',
        name: SITE.name,
        logo: { '@type': 'ImageObject', url: `${SITE.url}/images/iptv/iptv-icon.webp` },
      },
    },
  ];

  return (
    <>
      {jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      <nav aria-label="Breadcrumb" className="border-b border-slate-800 bg-slate-950/80 py-3 text-xs text-slate-400">
        <div className="mx-auto flex max-w-5xl items-center space-x-2 overflow-x-auto whitespace-nowrap px-4 sm:px-6 lg:px-8">
          <Link href="/" className="transition-colors hover:text-emerald-400">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 flex-shrink-0 text-slate-600" />
          <Link href="/directory" className="transition-colors hover:text-emerald-400">
            Guides
          </Link>
          <ChevronRight className="h-3.5 w-3.5 flex-shrink-0 text-slate-600" />
          <span className="truncate font-medium text-slate-200" aria-current="page">
            {guide.primaryKeyword}
          </span>
        </div>
      </nav>

      <article>
        <header className="border-b border-slate-800 bg-gradient-to-b from-slate-900 to-slate-950 py-14 sm:py-20">
          <div className="mx-auto max-w-4xl space-y-5 px-4 text-center sm:px-6 lg:px-8">
            <div className="inline-flex flex-wrap items-center justify-center gap-3 text-xs text-slate-400">
              <Badge variant="cyan" className="px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                <BookOpen className="mr-1 h-3.5 w-3.5" />
                {guide.cluster}
              </Badge>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" /> {guide.readTime}
              </span>
            </div>
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">{guide.h1}</h1>
            <p className="mx-auto max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">{guide.metaDescription}</p>
          </div>
        </header>

        <div className="bg-slate-950 py-14">
          <div className="mx-auto max-w-4xl space-y-12 px-4 sm:px-6 lg:px-8">
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-slate-800">
              <Image
                src={guide.image}
                alt={guide.h1}
                fill
                priority
                sizes="(max-width: 896px) 100vw, 896px"
                className="object-cover"
              />
            </div>

            {guide.specs.length > 0 && (
              <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {guide.specs.map((s) => (
                  <div key={s.label} className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">{s.label}</dt>
                    <dd className="mt-1 text-sm font-medium text-slate-200">{s.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {guide.sections.map((section) => (
              <section key={section.title} className="space-y-4">
                <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">{section.title}</h2>
                <div className="space-y-4 text-base leading-relaxed text-slate-300">
                  {paragraphs(section.content).map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </section>
            ))}

            <div className="rounded-3xl border border-emerald-500/30 bg-gradient-to-r from-emerald-950/40 via-slate-900 to-teal-950/40 p-8 text-center sm:p-10">
              <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">Try {SITE.name} on your device</h2>
              <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button asChild size="lg" variant="gradient" className="h-12 w-full px-8 font-bold sm:w-auto">
                  <Link href="/free-trial">
                    Start 24-Hour Free Trial
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-12 w-full px-8 sm:w-auto">
                  <Link href="/pricing">View Plans</Link>
                </Button>
              </div>
            </div>

            {guide.faqs.length > 0 && (
              <section className="space-y-4" id="faq">
                <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">Frequently Asked Questions</h2>
                {guide.faqs.map((faq) => (
                  <details
                    key={faq.question}
                    className="group rounded-xl border border-slate-800 bg-slate-900/40 p-5 open:bg-slate-900/70"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between text-base font-semibold text-white group-hover:text-emerald-400">
                      <span>{faq.question}</span>
                      <ChevronRight className="ml-2 h-4 w-4 flex-shrink-0 text-slate-500 transition-transform group-open:rotate-90" />
                    </summary>
                    <p className="mt-3 border-t border-slate-800/80 pt-3 text-sm leading-relaxed text-slate-300">{faq.answer}</p>
                  </details>
                ))}
              </section>
            )}

            {related.length > 0 && (
              <section className="space-y-6 border-t border-slate-800 pt-10">
                <h2 className="text-xl font-bold text-white sm:text-2xl">Related guides</h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                  {related.map((r) => (
                    <Link
                      key={r.slug}
                      href={r.href}
                      className="group rounded-xl border border-slate-800 bg-slate-900/30 p-4 transition-all hover:border-emerald-500/40 hover:bg-slate-900/60"
                    >
                      <Card className="border-0 bg-transparent p-0 shadow-none">
                        <h3 className="line-clamp-2 text-sm font-semibold text-slate-200 group-hover:text-emerald-400">
                          {cleanGuideTitle(r.title)}
                        </h3>
                        <span className="mt-3 inline-flex items-center text-xs text-slate-500 group-hover:text-emerald-400">
                          Read guide <ArrowRight className="ml-1 h-3 w-3" />
                        </span>
                      </Card>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </article>
    </>
  );
}
