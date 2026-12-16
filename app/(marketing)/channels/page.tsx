import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Zap, ArrowRight } from 'lucide-react';
import { ChannelGrid } from '@/components/sections/ChannelGrid';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { buildMetadata } from '@/lib/seo/metadata';
import { breadcrumbSchema } from '@/lib/seo/schema';
import { getChannelCategories } from '@/lib/data/loaders';
import { SITE } from '@/lib/data/site';

export const revalidate = 3600;

export const metadata: Metadata = buildMetadata({
  title: `Best IPTV USA Channels List (2026) | 40,000+ 4K IPTV Streaming Channels — ${SITE.name}`,
  description:
    'Explore the complete Best IPTV USA channels list from our top rated IPTV service provider: 40,000+ live stations, US local networks, and 4K/8K sports.',
  path: '/channels',
  keywords: ['Best IPTV USA channels list', 'IPTV Streaming', '4K IPTV', 'USA IPTV channels', 'IPTV Providers'],
});

interface ChannelsPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function ChannelsPage({ searchParams }: ChannelsPageProps) {
  const resolvedParams = await searchParams;
  const initialCategory = typeof resolvedParams.category === 'string' ? resolvedParams.category : undefined;
  const initialQuery = typeof resolvedParams.q === 'string' ? resolvedParams.q : undefined;

  const categories = getChannelCategories();

  const breadcrumbsJsonLd = breadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Channels List', url: '/channels' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />

      <main className="py-12">
        {/* Header Hero */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-10">
          <Badge variant="cyan" className="text-xs uppercase font-bold tracking-wider mb-3">
            Official 2026 Channel Directory
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
            Best IPTV USA Channels List — {SITE.stats.liveChannels} Live 4K IPTV Streaming Channels
          </h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto mt-4 leading-relaxed">
            Browse our full lineup of USA IPTV channels, including local ABC, CBS, NBC, and FOX affiliates in all 50 states, regional sports networks, and international broadcasts in 4K and 1080p 60 FPS.
          </p>
        </div>

        {/* Category Breakdown Cards */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="text-center mb-6">
            <h2 className="text-xl font-bold text-white">
              Channel Packages &amp; Category Breakdown
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Curated bouquets organized for fast navigation and instant zapping.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="p-5 rounded-2xl border border-slate-800 bg-slate-900/60 flex items-center justify-between"
              >
                <div className="space-y-1">
                  <div className="text-sm font-bold text-white">{cat.name}</div>
                  <div className="text-xs text-slate-400">{cat.count}</div>
                </div>
                <Badge variant="secondary" className="text-[10px] uppercase font-bold">
                  {cat.badge}
                </Badge>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Channel Filter Grid */}
        <ChannelGrid
          categories={categories}
          initialCategory={initialCategory}
          initialQuery={initialQuery}
        />

        {/* Editorial Channel Overview */}
        <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 border-t border-slate-800/80 mt-16">
          <div className="text-center space-y-3">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Broadcast-Grade Picture Quality Across Every Category
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-3xl mx-auto">
              Traditional cable restricts channels to compressed 720p or 1080i streams. {SITE.name} delivers native 1080p 60 FPS, 4K Ultra HD, and select 8K streams routed automatically through the closest North American edge server to your home.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-3">
              <h3 className="text-base font-bold text-emerald-400">
                Live US Sports Lineup
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Follow NFL Sunday Ticket, NBA League Pass, MLB Extra Innings, NHL Center Ice, and major UFC pay-per-view cards without regional blackouts.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-3">
              <h3 className="text-base font-bold text-cyan-400">
                Local Broadcast Stations
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Stay connected to hometown news and weather with local ABC, CBS, NBC, FOX, PBS, and CW affiliates across every major US metro area.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-3">
              <h3 className="text-base font-bold text-teal-400">
                4K Cinema &amp; VOD Library
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Browse {SITE.stats.vodMovies} on-demand movies and complete TV series box sets updated daily with multi-language subtitles and surround audio.
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/30 border border-slate-800 space-y-4 text-slate-300 text-sm leading-relaxed">
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Integrated 7-Day Electronic Program Guide (EPG)
            </h2>
            <p>
              Navigating {SITE.stats.liveChannels} channels is effortless with daily XMLTV EPG synchronization inside TiviMate, IPTV Smarters Pro, IBO Player, and XCIPTV across Firestick, Nvidia Shield, Apple TV, and Smart TVs.
            </p>
            <p>
              Want to check your favorite local stations or sports feeds firsthand? Start an instant 24-hour free trial or reach our support team at {SITE.email}.
            </p>
          </div>
        </section>

        {/* Quick Navigation Banner */}
        <section className="py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="p-8 rounded-2xl border border-slate-800 bg-slate-900/50 space-y-4">
            <h3 className="text-2xl font-bold text-white">
              Watch on Firestick, Smart TV, or Mobile
            </h3>
            <p className="text-sm text-slate-300 max-w-lg mx-auto">
              Verify stream clarity on your own television with a risk-free 24-hour trial, or compare our multi-screen subscription tiers.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Button asChild variant="gradient" size="lg">
                <Link href="/free-trial">
                  <Zap className="w-4 h-4 mr-1.5 fill-current" />
                  Claim {SITE.stats.trialDuration} Free Trial
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/pricing">View Plans &amp; Pricing</Link>
              </Button>
              <Button asChild variant="ghost" size="lg" className="text-slate-300 hover:text-emerald-400">
                <Link href="/setup/firestick" className="flex items-center gap-1.5">
                  <span>Firestick Setup Tutorial</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <FinalCTA
          headline={`Stream ${SITE.stats.liveChannels} Live Channels With ${SITE.name}`}
          subheadline="Cut the cable bill without missing Sunday football, local evening news, or live PPV events. Instant activation in under 3 minutes."
          primaryCta={{ label: 'Start 24-Hour Free Trial', href: '/free-trial' }}
          secondaryCta={{ label: 'View Plans & Pricing', href: '/pricing' }}
        />
      </main>
    </>
  );
}
