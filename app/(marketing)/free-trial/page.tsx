import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ShieldCheck,
  CheckCircle2,
  Tv,
  Zap,
  Mail,
  PlayCircle,
  ArrowRight,
  Clock,
} from 'lucide-react';
import { FreeTrialForm } from '@/components/sections/FreeTrialForm';
import { FAQ } from '@/components/sections/FAQ';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { buildMetadata } from '@/lib/seo/metadata';
import { breadcrumbSchema } from '@/lib/seo/schema';
import { getFaqs } from '@/lib/data/loaders';
import { SITE } from '@/lib/data/site';

export const revalidate = 3600;

export const metadata: Metadata = buildMetadata({
  title: `IPTV USA Free Trial (2026) | Test Our Best IPTV Service Free for 24 Hours — ${SITE.name}`,
  description:
    'Claim your IPTV USA free trial for 24 hours to test our top rated IPTV streaming service with 40,000+ live channels and 4K sports. No credit card required.',
  path: '/free-trial',
  keywords: ['IPTV USA Free Trial', 'Best IPTV Service', 'Best IPTV USA', 'IPTV Free Trial', 'IPTV Streaming Service'],
});

export default function FreeTrialPage() {
  const allFaqs = getFaqs();
  const trialFaqs = allFaqs
    .filter((f) => f.category === 'billing' || f.id.includes('trial') || f.id.includes('what-is-iptv'))
    .slice(0, 4);

  const breadcrumbsJsonLd = breadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Free Trial', url: '/free-trial' },
  ]);

  const claimSteps = [
    {
      num: '01',
      icon: Mail,
      title: 'Enter Your Email & Device',
      desc: 'Provide your name, email address, and primary device. No credit card or billing details required.',
    },
    {
      num: '02',
      icon: Clock,
      title: 'Receive Instant Login',
      desc: 'Within 3 minutes, our provisioning system generates your Xtream Codes API details and M3U playlist link.',
    },
    {
      num: '03',
      icon: PlayCircle,
      title: 'Connect Your Player App',
      desc: 'Follow our quick setup guide for TiviMate, IPTV Smarters, or IBO Player on your TV or streaming stick.',
    },
    {
      num: '04',
      icon: Zap,
      title: 'Stream Free for 24 Hours',
      desc: `Test all ${SITE.stats.liveChannels} live channels, sports passes, and 4K/8K feeds on your home connection.`,
    },
  ];

  const expectations = [
    {
      title: `Full ${SITE.stats.liveChannels} Live Channels`,
      desc: 'Access US local broadcast stations (ABC, CBS, NBC, FOX), regional sports networks, ESPN, NFL, NBA, and cinema channels.',
    },
    {
      title: 'Native 4K & 8K 60 FPS Quality',
      desc: 'Evaluate our high-bitrate feeds with crisp resolution and clear audio on your living room television.',
    },
    {
      title: 'Anti-Freeze™ 9.2 Routing',
      desc: 'Verify smooth playback during live sports and evening peak hours across our North American CDN nodes.',
    },
    {
      title: '100% Free — Zero Obligation',
      desc: 'No credit card required and zero auto-billing. Your test pass simply expires automatically after 24 hours.',
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />

      <main className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-10 space-y-3">
            <Badge variant="default" className="text-xs uppercase font-bold tracking-wider">
              Instant {SITE.stats.trialDuration} Pass
            </Badge>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              IPTV USA Free Trial — Test the Best IPTV Service Free for {SITE.stats.trialDuration}
            </h1>
            <p className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto">
              Test all {SITE.stats.liveChannels} channels and 4K/8K sports streams on your own device with{' '}
              <strong>{SITE.name}</strong> before subscribing. No credit card required.
            </p>
          </div>

          <FreeTrialForm />

          {/* Step-by-Step Claim Process */}
          <section className="mt-20">
            <div className="text-center mb-10 space-y-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                How Your 24-Hour Free Trial Works
              </h2>
              <p className="text-sm text-slate-400">
                From request to live streaming in under 3 minutes.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {claimSteps.map((step, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl border border-slate-800 bg-slate-900/50 hover:border-emerald-500/30 transition-all flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0 font-mono font-bold text-lg">
                    {step.num}
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-white">
                      Step {step.num}: {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* What to Expect Section */}
          <section className="mt-20">
            <div className="text-center mb-10 space-y-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                What Is Included in Your Test Pass
              </h2>
              <p className="text-sm text-slate-400">
                Trial lines connect to the exact same high-speed US server clusters as our paid plans.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {expectations.map((item, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl border border-slate-800 bg-slate-900/40 space-y-2"
                >
                  <h3 className="flex items-center gap-2 font-bold text-white text-base">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    <span>{item.title}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed pl-7">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Benchmark Section */}
          <section className="mt-20 p-6 sm:p-8 rounded-2xl border border-slate-800 bg-slate-900/40 space-y-6">
            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Why We Offer Full-Speed 24-Hour Trial Access
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Testing an IPTV service on your own router and TV matters before spending a dollar. When you request a Best IPTV USA free trial from {SITE.name}, your test credentials connect directly to our Tier-1 North American edge clusters—allowing you to benchmark channel zapping speed, XMLTV EPG accuracy, and 4K sports playback under real home conditions.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-300">
              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1.5">
                <span className="font-bold text-emerald-400">Zero Payment Details Required</span>
                <p>We never ask for credit cards or billing addresses to start a 24-hour test line.</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1.5">
                <span className="font-bold text-cyan-400">24/7 Setup Support</span>
                <p>Need help loading your line? Message WhatsApp ({SITE.whatsapp}) or email {SITE.email}.</p>
              </div>
            </div>
          </section>

          {/* Post-Trial Clarity */}
          <section className="mt-16 p-8 rounded-2xl border border-slate-800 bg-slate-900/70 text-center space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              What Happens After Your 24-Hour Trial Ends?
            </h2>
            <p className="text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Because we never collect payment details up front, you will <strong>never be auto-charged</strong>. Once 24 hours conclude, the trial simply expires. Ready to continue? Visit our{' '}
              <Link href="/pricing" className="text-emerald-400 underline font-semibold hover:text-emerald-300">
                pricing plans page
              </Link>{' '}
              to pick a 3, 6, or 12-month subscription.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400">
              <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                <ShieldCheck className="w-4 h-4" /> Zero Obligation
              </span>
              <span>•</span>
              <span>No Sales Calls</span>
              <span>•</span>
              <span>No Auto-Renewal</span>
            </div>
          </section>

          {/* Device Setup Assistance */}
          <section className="mt-16 p-6 rounded-2xl border border-emerald-500/30 bg-emerald-950/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div>
              <h3 className="text-white font-bold text-base flex items-center justify-center sm:justify-start gap-2">
                <Tv className="w-5 h-5 text-emerald-400" />
                <span>Installing on Amazon Firestick or Smart TV?</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Follow our step-by-step setup guide to connect your credentials in under 3 minutes.
              </p>
            </div>
            <div className="shrink-0 flex gap-2">
              <Button asChild variant="outline" size="sm">
                <Link href="/setup/firestick" className="flex items-center gap-1.5">
                  <span>Firestick Guide</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link href="/channels">Browse Channels</Link>
              </Button>
            </div>
          </section>

          {/* Trial FAQs */}
          <div className="mt-16">
            <div className="text-center mb-6">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Free Trial Frequently Asked Questions
              </h2>
            </div>
            <FAQ faqs={trialFaqs} showCategories={false} />
          </div>
        </div>
      </main>
    </>
  );
}
