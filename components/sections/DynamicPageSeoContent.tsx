import React from 'react';
import Link from 'next/link';
import { Award, Cpu, Server, Wifi, ShieldCheck, Tv, Sparkles, ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { SITE } from '@/lib/data/site';

interface DynamicPageSeoContentProps {
  primaryKeyword: string;
  silo: string;
  cluster: string;
  entity?: string;
}

interface SiloProfile {
  badge: string;
  heading: (kw: string) => string;
  intro: (kw: string, cluster: string) => string;
  pillars: { title: string; body: (kw: string) => string }[];
  deepHeading: (kw: string) => string;
  deepParagraphs: (kw: string) => string[];
}

const SILO_PROFILES: Record<string, SiloProfile> = {
  'Apps & Players': {
    badge: 'Player Performance & Setup Benchmark',
    heading: (kw) => `Optimizing ${kw} for Smooth 60 FPS Live Streaming`,
    intro: (kw, cluster) =>
      `Choosing and tuning the right player for ${kw} makes a noticeable difference in channel switching speed, EPG responsiveness, and 4K HDR playback. Within the ${cluster} ecosystem, pairing clean Xtream Codes API credentials with hardware-accelerated decoding prevents stutter and keeps streams synchronized.`,
    pillars: [
      {
        title: 'Xtream Codes & XMLTV Sync',
        body: (kw) =>
          `Connecting ${kw} via Xtream Codes API automatically pulls live TV bouquets, VOD libraries, and 7-day XMLTV program guides without manual M3U file edits.`,
      },
      {
        title: 'Hardware Video Decoding',
        body: (kw) =>
          `Enabling hardware acceleration inside ${kw} offloads HEVC (H.265) 4K decompression from the CPU to the GPU, keeping temperatures low and frame rates locked at 60 FPS.`,
      },
      {
        title: 'Smart Buffer Sizing',
        body: (kw) =>
          `Setting a 2-to-3 second playback buffer in ${kw} absorbs brief Wi-Fi jitter during live sports broadcasts without slowing down channel zapping.`,
      },
    ],
    deepHeading: (kw) => `Real-World Playback Tuning for ${kw}`,
    deepParagraphs: (kw) => [
      `When configuring ${kw} on a Firestick, Google TV, or Smart TV, most playback hiccups come from software-only decoding or outdated playlist caches. Refreshing your EPG data daily and clearing stale player cache keeps navigation crisp across ${SITE.stats.liveChannels} live stations.`,
      `${SITE.name} supplies direct Xtream Codes and M3U Plus endpoints routed over Tier-1 US edge nodes (${SITE.email} / ${SITE.whatsapp} support available 24/7). You can benchmark ${kw} firsthand with a zero-obligation 24-hour free trial before committing to any plan.`,
    ],
  },
  'Hardware & Devices': {
    badge: 'Device Compatibility & Network Tuning',
    heading: (kw) => `Hardware & Network Best Practices for ${kw}`,
    intro: (kw, cluster) =>
      `Getting reliable 4K and 8K playback on ${kw} depends on both device chipset support and local network stability. For setups in the ${cluster} category, clean 5GHz Wi-Fi or wired Ethernet ensures high-bitrate sports feeds run smoothly without frame drops.`,
    pillars: [
      {
        title: 'HEVC & HDMI 2.1 Support',
        body: (kw) =>
          `Modern streaming hardware running ${kw} handles native H.265 compression efficiently, delivering sharper 4K sports and cinema at roughly half the bandwidth of legacy H.264 streams.`,
      },
      {
        title: '5GHz Wi-Fi or Ethernet',
        body: (kw) =>
          `Connecting ${kw} to a 5GHz band or Ethernet adapter avoids 2.4GHz interference from household devices and maintains steady 25–50 Mbps throughput.`,
      },
      {
        title: 'US Edge Server Routing',
        body: (kw) =>
          `${SITE.name} routes ${kw} traffic through low-latency North American nodes in New York, Ashburn, Dallas, Chicago, and Los Angeles to minimize ping.`,
      },
    ],
    deepHeading: (kw) => `Preparing ${kw} for Peak Sports & Live TV`,
    deepParagraphs: (kw) => [
      `Before loading your playlist onto ${kw}, verify that your display refresh rate matches the broadcast (60Hz for live US sports and news, 24Hz for movies) and disable aggressive battery optimization that might pause background guide updates.`,
      `Every ${SITE.name} subscription works seamlessly on ${kw} with instant 3-minute credential delivery and a 7-day money-back guarantee. Test full channel stability with our 24-hour free trial first.`,
    ],
  },
  'Sports & 4K Streaming': {
    badge: '60 FPS Sports & Low-Latency Routing',
    heading: (kw) => `Stream ${kw} in True 60 FPS With Zero Blackouts`,
    intro: (kw, cluster) =>
      `Live sports demand higher frame rates and lower latency than ordinary television. In the ${cluster} lineup, ${SITE.name} delivers native 1080p 60 FPS and 4K feeds for ${kw} across redundant US edge servers built to handle weekend kickoff and PPV traffic spikes.`,
    pillars: [
      {
        title: 'True 60 FPS Motion Clarity',
        body: (kw) =>
          `Unlike 30 FPS streams that blur fast plays, ${kw} feeds run at native 60 frames per second so footballs, pucks, and basketball passes stay razor sharp.`,
      },
      {
        title: 'Multi-CDN Failover',
        body: (kw) =>
          `Anti-Freeze™ 9.2 load balancing continuously monitors stream health for ${kw}, shifting traffic across backup mirrors in milliseconds during major live events.`,
      },
      {
        title: 'Encrypted Packet Delivery',
        body: (kw) =>
          `TLS-encrypted transport helps prevent ISP bandwidth throttling during peak evening games so ${kw} stays consistent from opening whistle to final buzzer.`,
      },
    ],
    deepHeading: (kw) => `Built for Peak Weekend Broadcasts on ${kw}`,
    deepParagraphs: (kw) => [
      `Traditional cable and satellite packages split regional sports networks, out-of-market passes, and pay-per-view cards into expensive add-ons. With ${SITE.name}, ${kw} coverage—alongside local ABC, CBS, NBC, and FOX affiliates—is included under one straightforward plan.`,
      `Try ${kw} live during your next game day with an instant 24-hour free trial, or choose a 3, 6, or 12-month subscription backed by 24/7 support via ${SITE.email} and WhatsApp (${SITE.whatsapp}).`,
    ],
  },
  'Pricing & Value': {
    badge: 'Cord-Cutting Cost Breakdown',
    heading: (kw) => `Evaluating ${kw}: Real Savings vs. Traditional Cable`,
    intro: (kw, cluster) =>
      `American households routinely pay $130 to $180 per month for cable bundles plus set-top box fees. Within ${cluster}, comparing ${kw} against legacy contracts highlights how much you can save without sacrificing live channels, local news, or sports.`,
    pillars: [
      {
        title: 'Transparent Flat Pricing',
        body: (kw) =>
          `Options for ${kw} start at $39.99 for 3 months ($13.33/mo) and drop to $79.99 for 12 months ($6.67/mo)—with zero hidden broadcast surcharges or box rentals.`,
      },
      {
        title: 'Flexible Multi-Screen Tiers',
        body: (kw) =>
          `Scale ${kw} from 1 screen up to 4 simultaneous household connections so living room TVs, bedrooms, and tablets stream independently.`,
      },
      {
        title: '7-Day Money-Back Guarantee',
        body: (kw) =>
          `Every ${SITE.name} plan tied to ${kw} includes a 7-day refund window plus a free 24-hour test line so you never buy blind.`,
      },
    ],
    deepHeading: (kw) => `What Makes ${kw} Worth It in 2026`,
    deepParagraphs: (kw) => [
      `Ultra-cheap $2 playlists often overload single servers and vanish mid-season. ${SITE.name} invests in redundant 10 Gbps US infrastructure so ${kw} remains dependable for everyday family viewing and major live broadcasts alike.`,
      `Automated provisioning delivers your login credentials in about 3 minutes—with no long-term lock-in and full support at ${SITE.email}.`,
    ],
  },
  'Plans & Subscription': {
    badge: 'Subscription Tiers & Multi-Connection Setup',
    heading: (kw) => `Choosing the Right ${kw} Plan for Your Household`,
    intro: (kw, cluster) =>
      `Selecting a ${kw} package in the ${cluster} category depends on how many screens you stream simultaneously and your preferred billing cycle. ${SITE.name} offers 3, 6, and 12-month terms supporting 1 to 4 concurrent devices with identical channel and VOD access.`,
    pillars: [
      {
        title: '1 to 4 Concurrent Streams',
        body: (kw) =>
          `Every ${kw} tier lets you pick single-screen access or multi-room family passes for up to 4 simultaneous TVs and mobile devices.`,
      },
      {
        title: 'Instant Credential Delivery',
        body: (kw) =>
          `Orders for ${kw} activate automatically within 3 minutes—delivering Xtream Codes API details, M3U URLs, and 7-day EPG setup instructions.`,
      },
      {
        title: 'No Contracts or Auto-Fees',
        body: (kw) =>
          `Unlike cable lock-ins, ${kw} subscriptions carry zero hardware rental charges, zero cancellation penalties, and a 7-day money-back guarantee.`,
      },
    ],
    deepHeading: (kw) => `How to Test ${kw} Before Choosing a Term`,
    deepParagraphs: (kw) => [
      `If you are unsure which ${kw} duration fits best, start with our free 24-hour trial line to verify channel loading speed and local station coverage on your primary television.`,
      `Our 24/7 support desk (${SITE.email} and WhatsApp ${SITE.whatsapp}) can help match your devices and connection count before or after checkout.`,
    ],
  },
  'Safety & Compliance': {
    badge: 'Privacy, Security & Connection Best Practices',
    heading: (kw) => `Privacy, Encryption & Safe Streaming Practices for ${kw}`,
    intro: (kw, cluster) =>
      `Questions around ${kw} in the ${cluster} space typically center on connection security, ISP throttling, and payment privacy. Understanding how encrypted streaming transport and reputable VPN tools work helps keep your home network protected.`,
    pillars: [
      {
        title: 'TLS-Encrypted Delivery',
        body: (kw) =>
          `${SITE.name} routes ${kw} media sessions over HTTPS/TLS transport streams, reducing packet inspection and ISP video throttling during peak hours.`,
      },
      {
        title: 'Zero Viewing Logs',
        body: (kw) =>
          `We collect only your email address for credential delivery—no browsing logs, watch history, or financial card numbers are stored on our streaming nodes.`,
      },
      {
        title: 'VPN Compatibility',
        body: (kw) =>
          `For users seeking extra privacy with ${kw}, our servers work cleanly alongside WireGuard-based VPNs such as NordVPN, ExpressVPN, and Surfshark.`,
      },
    ],
    deepHeading: (kw) => `Protecting Your Network While Using ${kw}`,
    deepParagraphs: (kw) => [
      `Always stick to verified official apps from Google Play, Apple App Store, or trusted developer repositories when setting up ${kw}, and avoid unverified third-party APKs from unknown forums.`,
      `For billing, privacy, or refund questions, contact our team directly at ${SITE.email} or review our published Privacy Policy and 7-Day Refund Policy.`,
    ],
  },
  'Reseller Program': {
    badge: 'Panel Management & Reseller Infrastructure',
    heading: (kw) => `Scaling ${kw} With High-Uptime US Edge Servers`,
    intro: (kw, cluster) =>
      `Launching or growing a ${kw} operation within ${cluster} depends on low-churn server stability and responsive technical escalation. ${SITE.name} supports multi-connection provisioning backed by redundant North American infrastructure and 24/7 engineering support.`,
    pillars: [
      {
        title: 'High-Retention Uptime',
        body: (kw) =>
          `99.9% uptime across 5 US data center hubs ensures customers using ${kw} stay active through football season and major PPV events.`,
      },
      {
        title: 'Broad Device Compatibility',
        body: (kw) =>
          `Standard Xtream Codes API and M3U Plus support makes onboarding ${kw} users straightforward on Firestick, TiviMate, Smarters, and Smart TVs.`,
      },
      {
        title: 'Direct Engineering Support',
        body: (kw) =>
          `Reach our operations desk anytime via ${SITE.email} or WhatsApp (${SITE.whatsapp}) for volume inquiries, routing checks, and client troubleshooting.`,
      },
    ],
    deepHeading: (kw) => `What Customers Expect From ${kw} Providers`,
    deepParagraphs: (kw) => [
      `End users quickly leave services that buffer on Sunday afternoons or lack working EPG schedules. Pairing ${kw} with 60 FPS feeds and daily XMLTV guide updates keeps retention strong.`,
      `Test server speed and channel lineup quality firsthand with a 24-hour evaluation pass before scaling your customer base.`,
    ],
  },
  'Best IPTV Services': {
    badge: 'Service Benchmarks & Provider Comparison',
    heading: (kw) => `What Separates a Top-Tier ${kw} Provider in 2026`,
    intro: (kw, cluster) =>
      `Searching for ${kw} inside ${cluster} turns up hundreds of look-alike claims. Real-world streaming quality comes down to verifiable server routing, native 60 FPS sports bitrates, complete EPG coverage, and transparent support.`,
    pillars: [
      {
        title: '40,000+ Live Channels & VOD',
        body: (kw) =>
          `A dependable ${kw} platform covers US local affiliates (ABC, CBS, NBC, FOX), regional sports networks, and ${SITE.stats.vodMovies} on-demand titles.`,
      },
      {
        title: '60 FPS Sports & 4K/8K Feeds',
        body: (kw) =>
          `High-motion broadcasts on ${kw} require full 60 FPS encoding and 10 Gbps edge uplinks so live action never blurs or stalls.`,
      },
      {
        title: '24h Trial & 7-Day Refund',
        body: (kw) =>
          `Verify ${kw} quality risk-free before paying, and rely on a 7-day money-back guarantee plus 24/7 WhatsApp (${SITE.whatsapp}) support.`,
      },
    ],
    deepHeading: (kw) => `Evaluating ${kw} on Your Own Home Connection`,
    deepParagraphs: (kw) => [
      `The fastest way to compare any ${kw} option is a live evening test during high network traffic. Request an instant 24-hour trial line (no credit card required) and benchmark channel switching on your Firestick or Smart TV.`,
      `Questions about channel availability or multi-device setup? Reach our US support desk at ${SITE.email}.`,
    ],
  },
};

const DEFAULT_PROFILE: SiloProfile = {
  badge: 'Technical & Editorial Overview',
  heading: (kw) => `Complete Guide to ${kw} with ${SITE.name}`,
  intro: (kw, cluster) =>
    `Evaluating ${kw} in the ${cluster} category comes down to stream uptime, picture clarity, and reliable device support. ${SITE.name} pairs ${SITE.stats.liveChannels} live channels and ${SITE.stats.vodMovies} on-demand titles with dedicated US edge servers engineered for consistent 4K and 8K playback.`,
  pillars: [
    {
      title: 'North American Edge Mesh',
      body: (kw) =>
        `Dedicated data centers across Atlanta, Chicago, Dallas, Los Angeles, and New York keep ${kw} latency low and channel switching under half a second.`,
    },
    {
      title: 'Anti-Freeze™ 9.2 Stability',
      body: (kw) =>
        `Dynamic traffic balancing and encrypted TLS delivery protect ${kw} streams against evening congestion and ISP video throttling.`,
    },
    {
      title: 'Universal Player Support',
      body: (kw) =>
        `Run ${kw} on Firestick, Google TV, Apple TV, Samsung/LG Smart TVs, Windows, or Mac using Xtream Codes API or M3U Plus links.`,
    },
  ],
  deepHeading: (kw) => `Why US Cord-Cutters Choose ${SITE.name} for ${kw}`,
  deepParagraphs: (kw) => [
    `Replacing a $140/month cable bundle only works if live television feels effortless. ${SITE.name} includes a 7-day XMLTV program guide, local US network affiliates, full sports coverage, and multi-connection plans for up to 4 screens.`,
    `You can verify ${kw} performance on your own internet connection with a free 24-hour trial (no credit card required), backed by 24/7 customer support via ${SITE.email} and WhatsApp (${SITE.whatsapp}).`,
  ],
};

export function DynamicPageSeoContent({
  primaryKeyword,
  silo,
  cluster,
}: DynamicPageSeoContentProps) {
  const kw = primaryKeyword;
  const profile = SILO_PROFILES[silo] || DEFAULT_PROFILE;

  const icons = [Server, Cpu, Wifi];

  return (
    <article className="space-y-10 border-t border-slate-800 pt-14">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
          <Award className="w-4 h-4" />
          <span>{profile.badge}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          {profile.heading(kw)}
        </h2>
        <p className="text-slate-300 text-base leading-relaxed">
          {profile.intro(kw, cluster)}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {profile.pillars.map((pillar, idx) => {
          const Icon = icons[idx % icons.length];
          return (
            <Card key={pillar.title} className="p-6 border-slate-800 bg-slate-900/40 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white">{pillar.title}</h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                {pillar.body(kw)}
              </p>
            </Card>
          );
        })}
      </div>

      <div className="space-y-4 rounded-2xl bg-slate-900/30 border border-slate-800 p-6 sm:p-8">
        <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{profile.deepHeading(kw)}</span>
        </h3>
        <div className="text-slate-300 text-sm sm:text-base leading-relaxed space-y-4">
          {profile.deepParagraphs(kw).map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
        <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold">
          <Link href="/channels" className="text-emerald-400 hover:underline inline-flex items-center gap-1">
            <Tv className="w-3.5 h-3.5" />
            <span>Browse Channel Lineup</span>
          </Link>
          <Link href="/setup" className="text-cyan-400 hover:underline inline-flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Device Setup Guides</span>
          </Link>
          <Link href="/pricing" className="text-teal-400 hover:underline inline-flex items-center gap-1">
            <span>Compare Plans</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
