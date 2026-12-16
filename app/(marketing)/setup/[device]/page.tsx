import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  AlertTriangle,
  ArrowRight,
  Tv,
  Clock,
  Zap,
  ChevronLeft,
} from 'lucide-react';
import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo/metadata';
import { breadcrumbSchema, howToSchema } from '@/lib/seo/schema';
import { getAllDevices, getDeviceContent } from '@/lib/setup';
import { SITE } from '@/lib/data/site';

export const revalidate = 3600;

function renderInlineMarkdown(text: string): React.ReactNode {
  const parts: React.ReactNode[] = [];
  const tokenRegex = /(\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    if (match[2] && match[3]) {
      const href = match[3];
      if (href.startsWith('/')) {
        parts.push(
          <Link key={match.index} href={href} className="text-emerald-400 hover:underline font-semibold">
            {match[2]}
          </Link>
        );
      } else {
        parts.push(
          <a
            key={match.index}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-400 hover:underline font-semibold"
          >
            {match[2]}
          </a>
        );
      }
    } else if (match[4]) {
      parts.push(
        <strong key={match.index} className="text-white font-semibold">
          {match[4]}
        </strong>
      );
    } else if (match[5]) {
      parts.push(
        <em key={match.index} className="text-slate-200 italic">
          {match[5]}
        </em>
      );
    } else if (match[6]) {
      parts.push(
        <code key={match.index} className="px-1.5 py-0.5 rounded bg-slate-800 text-emerald-300 font-mono text-xs">
          {match[6]}
        </code>
      );
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts.length > 0 ? parts : text;
}

function renderSetupMarkdown(content: string) {
  const blocks = content.split(/\r?\n\r?\n/);
  return blocks.map((block, idx) => {
    const trimmed = block.trim();
    if (!trimmed) return null;

    if (trimmed.startsWith('## ')) {
      return (
        <h2 key={idx} className="text-xl sm:text-2xl font-bold text-white pt-4 border-t border-slate-800/80 tracking-tight">
          {renderInlineMarkdown(trimmed.slice(3).trim())}
        </h2>
      );
    }
    if (trimmed.startsWith('### ')) {
      return (
        <h3 key={idx} className="text-lg font-bold text-emerald-400 pt-2 tracking-tight">
          {renderInlineMarkdown(trimmed.slice(4).trim())}
        </h3>
      );
    }
    if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      const items = trimmed.split(/\r?\n/).map((line) => line.replace(/^[-*]\s+/, '').trim());
      return (
        <ul key={idx} className="space-y-2 pl-5 list-disc text-slate-300 text-sm sm:text-base leading-relaxed">
          {items.map((item, i) => (
            <li key={i}>{renderInlineMarkdown(item)}</li>
          ))}
        </ul>
      );
    }
    if (/^\d+\.\s+/.test(trimmed)) {
      const items = trimmed.split(/\r?\n/).map((line) => line.replace(/^\d+\.\s+/, '').trim());
      return (
        <ol key={idx} className="space-y-2 pl-5 list-decimal text-slate-300 text-sm sm:text-base leading-relaxed">
          {items.map((item, i) => (
            <li key={i}>{renderInlineMarkdown(item)}</li>
          ))}
        </ol>
      );
    }
    return (
      <p key={idx} className="text-slate-300 text-sm sm:text-base leading-relaxed">
        {renderInlineMarkdown(trimmed)}
      </p>
    );
  });
}

interface SetupDevicePageProps {
  params: Promise<{ device: string }>;
}

export async function generateStaticParams() {
  const devices = await getAllDevices();
  return devices.map((d) => ({
    device: d.deviceSlug,
  }));
}

export async function generateMetadata({
  params,
}: SetupDevicePageProps): Promise<Metadata> {
  const { device } = await params;
  const data = await getDeviceContent(device);
  if (!data) {
    return {
      title: `Setup Guide Not Found | ${SITE.name}`,
      robots: {
        index: false,
        follow: false,
        googleBot: {
          index: false,
          follow: false,
        },
      },
    };
  }

  const kw = data.frontmatter.focusKeyword || data.frontmatter.title;
  return buildMetadata({
    title: `${kw} | 4K Setup Guide (2026) — ${SITE.name}`,
    description: data.frontmatter.description,
    path: `/setup/${device}`,
    image: data.frontmatter.image,
    keywords: [kw, `IPTV setup ${data.frontmatter.device}`, SITE.primaryKeyword],
  });
}

export default async function SetupDevicePage({ params }: SetupDevicePageProps) {
  const { device } = await params;
  const data = await getDeviceContent(device);

  if (!data) {
    notFound();
  }

  const { frontmatter, content } = data;

  const breadcrumbsJsonLd = breadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Device Setup Guides', url: '/setup' },
    { name: frontmatter.device, url: `/setup/${frontmatter.deviceSlug}` },
  ]);

  const howToJsonLd = howToSchema({
    name: frontmatter.focusKeyword
      ? `${frontmatter.focusKeyword} — ${frontmatter.device} Setup Guide`
      : frontmatter.title,
    description: frontmatter.description,
    steps: frontmatter.steps.map((s) => ({
      name: s.name,
      text: s.text,
    })),
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
      />

      <main className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Link */}
          <div className="mb-6">
            <Link
              href="/setup"
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-emerald-400 font-semibold transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>View All Supported Devices &amp; Setup Guides</span>
            </Link>
          </div>

          {/* Header */}
          <div className="text-center mb-10 space-y-3">
            <div className="inline-flex items-center gap-2">
              <Badge variant="cyan" className="text-xs uppercase font-bold tracking-wider">
                Verified 2026 Tutorial
              </Badge>
              <Badge variant="secondary" className="text-xs">
                {frontmatter.estimatedTime} • {frontmatter.difficulty}
              </Badge>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              {frontmatter.title}
            </h1>

            <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Set up {SITE.name} on your <strong>{frontmatter.device}</strong> in under 3 minutes with Anti-Freeze™ 9.2 routing, {SITE.stats.liveChannels} live channels, and smooth 4K playback.
            </p>
          </div>

          {/* Quick Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/60 text-center space-y-1">
              <div className="text-xs text-slate-400 uppercase font-semibold">Estimated Time</div>
              <div className="text-base font-bold text-white flex items-center justify-center gap-1.5">
                <Clock className="w-4 h-4 text-emerald-400" />
                <span>{frontmatter.estimatedTime}</span>
              </div>
            </div>
            <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/60 text-center space-y-1">
              <div className="text-xs text-slate-400 uppercase font-semibold">Difficulty Level</div>
              <div className="text-base font-bold text-emerald-400">
                {frontmatter.difficulty}
              </div>
            </div>
            <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/60 text-center space-y-1">
              <div className="text-xs text-slate-400 uppercase font-semibold">Recommended App</div>
              <div className="text-sm font-bold text-white truncate px-2">
                {frontmatter.recommendedApp}
              </div>
            </div>
          </div>

          {/* Device Showcase Image */}
          <div className="relative aspect-[16/9] max-w-2xl mx-auto rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 mb-12 shadow-2xl">
            <Image
              src={frontmatter.image}
              alt={frontmatter.focusKeyword ? `${frontmatter.focusKeyword} — ${frontmatter.device} setup guide` : `How to set up IPTV on ${frontmatter.device}`}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 800px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs">
              <Badge className="bg-emerald-500/90 text-slate-950 font-bold">
                {frontmatter.device}
              </Badge>
              <span className="text-slate-300 font-mono text-[11px] bg-slate-900/80 px-2 py-0.5 rounded border border-slate-700">
                Anti-Freeze 9.2 Ready
              </span>
            </div>
          </div>

          {/* Editorial Walkthrough Content */}
          <article className="p-6 sm:p-8 rounded-2xl border border-slate-800 bg-slate-900/40 mb-12 space-y-4">
            {renderSetupMarkdown(content)}
          </article>

          {/* Numbered Steps */}
          <section className="space-y-6 mb-16">
            <div className="border-b border-slate-800 pb-4">
              <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
                <Tv className="w-5 h-5 text-emerald-400" />
                <span>Step-by-Step Installation for {frontmatter.device}</span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Follow each step in order to sync your channels and 7-day EPG schedule cleanly.
              </p>
            </div>

            <div className="space-y-4">
              {frontmatter.steps.map((step, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-xl border border-slate-800 bg-slate-900/50 space-y-2 hover:border-emerald-500/30 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold text-xs flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <h3 className="text-lg font-bold text-white">Step {idx + 1}: {step.name}</h3>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed pl-10">{step.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Performance Tips */}
          <section className="mb-16 p-6 sm:p-8 rounded-2xl border border-slate-800 bg-slate-900/30 space-y-6">
            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Performance Tips for {frontmatter.device}
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Because {SITE.name} delivers high-bitrate 60 FPS video feeds, enabling hardware decoding inside your player shifts decompression directly to your {frontmatter.device} GPU—preventing dropped frames and audio sync drift.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-300">
              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-2">
                <h3 className="font-bold text-emerald-400">Prefer Xtream Codes API</h3>
                <p>
                  Signing in via Xtream Codes API rather than plain M3U files keeps live bouquets, VOD categories, and EPG schedules automatically updated on {frontmatter.device}.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-2">
                <h3 className="font-bold text-cyan-400">Tune Player Buffer Size</h3>
                <p>
                  Setting a 2–3 second playback buffer absorbs brief Wi-Fi spikes during live broadcasts without slowing down channel switching.
                </p>
              </div>
            </div>
          </section>

          {/* Troubleshooting Section */}
          {frontmatter.troubleshooting.length > 0 && (
            <section className="space-y-6 mb-16">
              <div className="border-b border-slate-800 pb-4">
                <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-400" />
                  <span>Common Troubleshooting for {frontmatter.device}</span>
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Quick fixes for playback or network issues—or reach us 24/7 at {SITE.email} / WhatsApp {SITE.whatsapp}.
                </p>
              </div>

              <div className="space-y-4">
                {frontmatter.troubleshooting.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 space-y-2"
                  >
                    <div className="font-semibold text-white text-sm flex items-start gap-2">
                      <span className="text-amber-400 font-bold shrink-0">Issue:</span>
                      <span>{item.issue}</span>
                    </div>
                    <div className="text-xs sm:text-sm text-slate-400 pl-6 flex items-start gap-2">
                      <span className="text-emerald-400 font-bold shrink-0">Fix:</span>
                      <span>{item.fix}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* CTA Box */}
          <section className="p-8 rounded-2xl border border-emerald-500/30 bg-gradient-to-r from-emerald-950/40 via-slate-900 to-slate-900 text-center space-y-4">
            <h2 className="text-2xl font-bold text-white">
              Ready to Stream on Your {frontmatter.device}?
            </h2>
            <p className="text-sm text-slate-300 max-w-lg mx-auto">
              Start a free {SITE.stats.trialDuration} trial with zero credit card required. Credentials arrive in your inbox within 3 minutes.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Button asChild size="lg" variant="gradient">
                <Link href="/free-trial">
                  <Zap className="w-4 h-4 mr-1.5 fill-current" />
                  Start 24-Hour Free Trial
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/pricing">View Subscription Plans</Link>
              </Button>
              <Button asChild size="lg" variant="ghost" className="text-slate-300 hover:text-emerald-400">
                <Link href="/channels" className="flex items-center gap-1.5">
                  <span>Explore {SITE.stats.liveChannels} Channels</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
