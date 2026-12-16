import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Clock, ArrowRight, Zap } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { buildMetadata } from '@/lib/seo/metadata';
import { breadcrumbSchema } from '@/lib/seo/schema';
import { getAllDevices } from '@/lib/setup';
import { SITE } from '@/lib/data/site';

export const revalidate = 3600;

export const metadata: Metadata = buildMetadata({
  title: `Best IPTV App & Setup Guides (2026) | Firestick, Smart TV & IPTV Box — ${SITE.name}`,
  description:
    'Step-by-step IPTV app and player setup guides for Amazon Firestick, Android TV, Apple TV, Samsung/LG Smart TVs, Windows, Mac, and IPTV boxes.',
  path: '/setup',
  keywords: ['Best IPTV App', 'Best IPTV Player', 'IPTV Box', 'Best IPTV for Firestick', 'Best IPTV USA setup guide'],
});

export default async function SetupIndexPage() {
  const devices = await getAllDevices();

  const breadcrumbsJsonLd = breadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Setup Guides', url: '/setup' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />

      <main className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <Badge variant="cyan" className="text-xs uppercase font-bold tracking-wider mb-2">
              Multi-Device Walkthroughs
            </Badge>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              Best IPTV App &amp; Device Setup Guides — Firestick, Smart TV &amp; IPTV Box
            </h1>
            <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Follow our verified walkthroughs to install and tune {SITE.name} on Amazon Firestick, Google TV, Apple TV 4K, Samsung or LG Smart TVs, Windows, and Mac with smooth 60 FPS playback.
            </p>
          </div>

          {/* Hardware Acceleration Note */}
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 mb-8 space-y-3 text-slate-300 text-xs sm:text-sm leading-relaxed">
            <h3 className="text-base font-bold text-white">Hardware Acceleration &amp; Display Calibration</h3>
            <p>
              For consistent 4K and 8K 60 FPS sports playback without screen tearing, enable hardware video decoding inside your IPTV player settings. Offloading HEVC decompression to your device GPU preserves memory for network buffering.
            </p>
            <p>
              Setting your television to Movie or Filmmaker mode and enabling HDMI 2.1 enhanced format also improves HDR contrast and reduces motion judder.
            </p>
          </div>

          <div className="border-b border-slate-800 pb-4 mb-8">
            <h2 className="text-2xl font-bold text-white">Setup Tutorials by Streaming Device</h2>
            <p className="text-xs text-slate-400 mt-1">
              Select your hardware below for recommended player apps and step-by-step instructions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {devices.map((device) => (
              <Card
                key={device.deviceSlug}
                className="group border-slate-800 bg-slate-900/50 hover:bg-slate-900/80 hover:border-emerald-500/40 transition-all flex flex-col justify-between overflow-hidden shadow-xl"
              >
                <div>
                  <div className="relative aspect-[16/9] w-full bg-slate-950 overflow-hidden">
                    <Image
                      src={device.image}
                      alt={`IPTV Setup Guide — ${device.title}`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
                    <div className="absolute top-3 right-3">
                      <Badge variant="secondary" className="text-[10px] font-bold">
                        {device.difficulty}
                      </Badge>
                    </div>
                    <div className="absolute bottom-3 left-3 text-xs text-slate-300 flex items-center gap-1.5 font-medium">
                      <Clock className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{device.estimatedTime}</span>
                    </div>
                  </div>

                  <CardHeader className="p-6 pb-3 space-y-2">
                    <CardTitle className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                      <Link href={`/setup/${device.deviceSlug}`}>{device.device}</Link>
                    </CardTitle>
                    <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                      {device.description}
                    </p>
                  </CardHeader>

                  <CardContent className="px-6 pb-4">
                    <div className="text-[11px] text-slate-400">
                      <span className="font-semibold text-slate-300">Recommended Player:</span>{' '}
                      <span className="text-emerald-400 font-mono">{device.recommendedApp}</span>
                    </div>
                  </CardContent>
                </div>

                <CardFooter className="p-6 pt-0 border-t border-slate-800/80 mt-4 flex items-center justify-between">
                  <span className="text-xs text-slate-500">Step-by-Step Guide</span>
                  <Link
                    href={`/setup/${device.deviceSlug}`}
                    className="text-xs font-bold text-emerald-400 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                  >
                    <span>Read Tutorial</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>

          {/* Multi-Device Overview */}
          <section className="mb-16 p-6 sm:p-8 rounded-2xl border border-slate-800 bg-slate-900/30 space-y-6">
            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Effortless Xtream Codes &amp; M3U Integration
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {SITE.name} connects directly with leading streaming applications via standard Xtream Codes API and M3U Plus URLs—no custom firmware or complicated DNS rewrites required. Within 3 minutes of receiving your welcome email, your player populates all {SITE.stats.liveChannels} channels and 7-day EPG data.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
                <h3 className="text-sm font-bold text-emerald-400">Amazon Firestick</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Install TiviMate or IPTV Smarters on Fire TV Cube and 4K Max sticks with hardware decoding enabled.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
                <h3 className="text-sm font-bold text-cyan-400">Smart TVs (Samsung &amp; LG)</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Download IBO Player or Nanomid straight from the official LG webOS or Samsung Tizen store.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
                <h3 className="text-sm font-bold text-teal-400">Apple TV &amp; iOS</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Pair Apple TV 4K with GSE Smart IPTV or IPTVX for fast channel switching and crisp AirPlay support.
                </p>
              </div>
            </div>
          </section>

          {/* Bandwidth Checklist */}
          <div className="p-8 rounded-2xl border border-slate-800 bg-slate-900/40 text-center max-w-4xl mx-auto space-y-4 mb-16">
            <h2 className="text-2xl font-bold text-white">
              Pre-Installation Network Checklist
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left max-w-2xl mx-auto pt-4 text-xs text-slate-300">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <h3 className="font-bold text-white text-sm">Recommended Bandwidth</h3>
                <p>
                  Aim for at least 25 Mbps for smooth 4K sports streaming and 50 Mbps+ when running multiple simultaneous connections at home.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <h3 className="font-bold text-white text-sm">Ethernet or 5GHz Wi-Fi</h3>
                <p>
                  Use wired Ethernet whenever practical or connect to a 5GHz Wi-Fi band to avoid 2.4GHz interference. Need help? Contact {SITE.email} or WhatsApp {SITE.whatsapp}.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Button asChild variant="gradient" size="lg">
                <Link href="/free-trial">
                  <Zap className="w-4 h-4 mr-1.5 fill-current" />
                  Start 24-Hour Free Trial
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/pricing">View Plans &amp; Pricing</Link>
              </Button>
            </div>
          </div>
        </div>

        <FinalCTA
          headline={`Start Streaming With ${SITE.name} Today`}
          subheadline={`Enjoy ${SITE.stats.liveChannels} channels with ${SITE.stats.serverUptime} anti-freeze stability and instant 3-minute activation.`}
          primaryCta={{ label: 'Claim 24-Hour Free Trial', href: '/free-trial' }}
          secondaryCta={{ label: 'View Subscription Plans', href: '/pricing' }}
        />
      </main>
    </>
  );
}
