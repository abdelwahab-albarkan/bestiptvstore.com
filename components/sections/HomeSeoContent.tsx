import React from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  ShieldCheck,
  Zap,
  Tv,
  ArrowRight,
  TrendingDown,
  Layers,
  Server,
  Activity,
  HardDrive,
  Cpu,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { SITE } from '@/lib/data/site';

export function HomeSeoContent() {
  return (
    <section className="py-20 bg-slate-950 border-t border-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">

        {/* SECTION 1: EDITORIAL GUIDE TO BEST IPTV USA */}
        <div className="space-y-8 max-w-5xl mx-auto">
          <div className="text-center space-y-3">
            <Badge variant="cyan" className="uppercase font-bold tracking-wider text-xs">
              Complete Editorial Guide
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Why {SITE.name} Is Rated the Best IPTV USA Service in 2026
            </h2>
            <p className="text-emerald-400 font-semibold text-base sm:text-lg">
              High-Bitrate 4K &amp; 8K IPTV USA Architecture Built for Cord-Cutters
            </p>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300 text-base sm:text-lg leading-relaxed space-y-6">
            <p>
              With traditional US cable and satellite bills regularly exceeding $140 per month, American households are switching to a reliable <strong>IPTV Subscription USA</strong> to regain control over their entertainment budget. Internet Protocol Television delivers live local channels, sports, and cinema directly over broadband—eliminating coaxial boxes, satellite weather dropouts, and 24-month contracts.
            </p>
            <p>
              Choosing the <strong>Best IPTV USA</strong> and <strong>Best IPTV Service</strong> among dozens of <strong>IPTV providers</strong> comes down to server capacity and stream encoding. Overloaded offshore playlists freeze the moment a major game kicks off. {SITE.name} runs redundant 10 Gbps edge servers across North America, streaming {SITE.stats.liveChannels} live channels and {SITE.stats.vodMovies} on-demand movies and series in native 60 FPS HD, 4K, and <strong>8K IPTV USA</strong> quality.
            </p>
            <p>
              Whether you want local CBS, NBC, FOX, and ABC stations across all 50 states, weekend NFL and UFC events without blackouts, or a risk-free <strong>IPTV USA Free Trial</strong> to verify stream stability at home, our platform is backed by {SITE.stats.serverUptime} uptime and 24/7 support.
            </p>
          </div>
        </div>

        {/* SECTION 2: ANTI-FREEZE™ 9.2 SERVER INFRASTRUCTURE */}
        <div className="space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <Badge variant="default" className="uppercase font-bold tracking-wider text-xs">
              Enterprise Infrastructure
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Anti-Freeze™ 9.2 Zero-Buffering US Network
            </h2>
            <p className="text-slate-400 text-base leading-relaxed">
              Engineered to keep live broadcasts smooth at 60 FPS during peak evening and weekend viewing hours.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 border-slate-800 bg-slate-900/40 text-center space-y-2 hover:border-emerald-500/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mx-auto">
                <Server className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">99.98% Uptime SLA</h3>
              <p className="text-xs uppercase font-bold text-slate-400 tracking-wider">Verified Server Grid</p>
              <p className="text-xs text-slate-500">Continuous monitoring across 5 redundant North American data center hubs</p>
            </Card>

            <Card className="p-6 border-slate-800 bg-slate-900/40 text-center space-y-2 hover:border-emerald-500/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mx-auto">
                <Activity className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">&lt;15ms Edge Latency</h3>
              <p className="text-xs uppercase font-bold text-slate-400 tracking-wider">Ultra-Low Ping</p>
              <p className="text-xs text-slate-500">Caching nodes in Ashburn, Chicago, Dallas, Atlanta, and Los Angeles</p>
            </Card>

            <Card className="p-6 border-slate-800 bg-slate-900/40 text-center space-y-2 hover:border-emerald-500/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mx-auto">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">60 FPS Native</h3>
              <p className="text-xs uppercase font-bold text-slate-400 tracking-wider">True High Frame Rate</p>
              <p className="text-xs text-slate-500">Crisp motion clarity on NFL, NBA, Formula 1, and live PPV broadcasts</p>
            </Card>

            <Card className="p-6 border-slate-800 bg-slate-900/40 text-center space-y-2 hover:border-emerald-500/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 mx-auto">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">10 Gbps Uplinks</h3>
              <p className="text-xs uppercase font-bold text-slate-400 tracking-wider">Bonded Bandwidth</p>
              <p className="text-xs text-slate-500">Headroom built to absorb Super Bowl and championship traffic spikes</p>
            </Card>
          </div>

          <div className="p-8 rounded-2xl border border-slate-800 bg-slate-900/30 text-slate-300 text-base leading-relaxed space-y-4 max-w-5xl mx-auto">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              How Anti-Freeze™ 9.2 Prevents ISP Throttling &amp; Buffering
            </h3>
            <p>
              Major US internet providers often throttle streaming traffic during prime weekend sports hours. {SITE.name} wraps media delivery in encrypted TLS transport streams while continuously tracking packet loss and round-trip latency across every edge cluster.
            </p>
            <p>
              If any regional node hits congestion, active subscriber sessions fail over to an alternate mirror server in under 50 milliseconds—keeping your broadcast uninterrupted without manual reloads.
            </p>
          </div>
        </div>

        {/* SECTION 3: HEAD-TO-HEAD COMPARISON TABLE */}
        <div className="space-y-8 max-w-5xl mx-auto">
          <div className="text-center space-y-3">
            <Badge variant="cyan" className="uppercase font-bold tracking-wider text-xs">
              Direct Value Comparison
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {SITE.name} vs. Traditional US Cable &amp; Satellite TV
            </h2>
            <p className="text-slate-400 text-base">
              Compare monthly costs, channel variety, and sports coverage side by side.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/50 shadow-2xl">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-900/90 text-slate-200">
                  <th className="py-4 px-6 font-bold text-base">Feature / Capability</th>
                  <th className="py-4 px-6 font-bold text-base text-emerald-400 bg-emerald-950/20">
                    {SITE.name} (Our Service)
                  </th>
                  <th className="py-4 px-6 font-bold text-base text-slate-400">
                    US Cable TV (Xfinity / Spectrum)
                  </th>
                  <th className="py-4 px-6 font-bold text-base text-slate-500">
                    Unverified $2 Playlists
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                <tr className="hover:bg-slate-800/20 transition-colors">
                  <td className="py-4 px-6 font-semibold text-white">Monthly Cost</td>
                  <td className="py-4 px-6 font-extrabold text-emerald-400 bg-emerald-950/10">
                    From $6.67 / mo yearly ($13.33/mo 3-mo)
                  </td>
                  <td className="py-4 px-6 text-slate-300">$120 – $160 / mo</td>
                  <td className="py-4 px-6 text-slate-400">$2 – $5 / mo (unstable)</td>
                </tr>
                <tr className="hover:bg-slate-800/20 transition-colors">
                  <td className="py-4 px-6 font-semibold text-white">Live Channel Count</td>
                  <td className="py-4 px-6 font-semibold text-emerald-300 bg-emerald-950/10">
                    +40,000 Live HD/4K Channels
                  </td>
                  <td className="py-4 px-6 text-slate-300">140 – 220 Channels</td>
                  <td className="py-4 px-6 text-slate-400">Frequent dead links</td>
                </tr>
                <tr className="hover:bg-slate-800/20 transition-colors">
                  <td className="py-4 px-6 font-semibold text-white">4K &amp; 8K Live Sports</td>
                  <td className="py-4 px-6 font-semibold text-emerald-300 bg-emerald-950/10">
                    Included in All Plans (60 FPS)
                  </td>
                  <td className="py-4 px-6 text-slate-300">$15/mo extra 4K fee</td>
                  <td className="py-4 px-6 text-slate-400">Compressed 720p 30fps</td>
                </tr>
                <tr className="hover:bg-slate-800/20 transition-colors">
                  <td className="py-4 px-6 font-semibold text-white">Pay-Per-View (PPV) Events</td>
                  <td className="py-4 px-6 font-semibold text-emerald-300 bg-emerald-950/10">
                    UFC, Boxing &amp; WWE Included
                  </td>
                  <td className="py-4 px-6 text-slate-300">$79.99 – $89.99 per event</td>
                  <td className="py-4 px-6 text-slate-400">Buffers during main cards</td>
                </tr>
                <tr className="hover:bg-slate-800/20 transition-colors">
                  <td className="py-4 px-6 font-semibold text-white">Contracts &amp; Lock-In</td>
                  <td className="py-4 px-6 font-semibold text-emerald-300 bg-emerald-950/10">
                    Zero Contracts — Cancel Anytime
                  </td>
                  <td className="py-4 px-6 text-slate-300">24-Month Agreement</td>
                  <td className="py-4 px-6 text-slate-400">No support or guarantees</td>
                </tr>
                <tr className="hover:bg-slate-800/20 transition-colors">
                  <td className="py-4 px-6 font-semibold text-white">Box Rental Fees</td>
                  <td className="py-4 px-6 font-semibold text-emerald-300 bg-emerald-950/10">
                    $0 (Uses your Firestick / Smart TV)
                  </td>
                  <td className="py-4 px-6 text-slate-300">$15 – $25/mo per receiver</td>
                  <td className="py-4 px-6 text-slate-400">$0</td>
                </tr>
                <tr className="hover:bg-slate-800/20 transition-colors">
                  <td className="py-4 px-6 font-semibold text-white">Refund Guarantee</td>
                  <td className="py-4 px-6 font-semibold text-emerald-300 bg-emerald-950/10">
                    {SITE.stats.guaranteePeriod} Money-Back Policy
                  </td>
                  <td className="py-4 px-6 text-slate-300">Early Termination Fees ($250+)</td>
                  <td className="py-4 px-6 text-slate-400">No refunds</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between p-6 rounded-xl border border-emerald-500/30 bg-emerald-950/20 gap-4">
            <div className="flex items-center gap-3">
              <TrendingDown className="w-8 h-8 text-emerald-400 flex-shrink-0" />
              <div>
                <h4 className="text-white font-bold text-base">Save Over $1,400 Every Year on Television</h4>
                <p className="text-xs text-slate-300">
                  Switch from a $130/month cable bundle to an annual {SITE.name} pass at $79.99/year ($6.67/month).
                </p>
              </div>
            </div>
            <Button asChild size="lg" variant="gradient" className="w-full sm:w-auto font-bold flex-shrink-0">
              <Link href="/pricing">
                View Subscription Plans
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Link>
            </Button>
          </div>
        </div>

        {/* SECTION 4: SPORTS & PPV COVERAGE */}
        <div className="space-y-10 max-w-5xl mx-auto">
          <div className="text-center space-y-3">
            <Badge variant="cyan" className="uppercase font-bold tracking-wider text-xs">
              Stadium Experience at Home
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Every Live US League, Regional Network &amp; PPV in 60 FPS
            </h2>
            <p className="text-slate-400 text-base">
              Out-of-market matchups, regional sports networks, and championship fights in uncompressed 4K resolution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 border-slate-800 bg-slate-900/40 space-y-3">
              <div className="text-emerald-400 font-bold text-lg flex items-center gap-2">
                <Tv className="w-5 h-5" />
                <h3 className="font-bold text-lg text-emerald-400">US Major Leagues</h3>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span><strong>NFL:</strong> Sunday Ticket, RedZone &amp; Local Affiliates</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span><strong>NBA:</strong> League Pass &amp; Regional Team Feeds</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span><strong>MLB:</strong> Extra Innings &amp; Regional Sports Networks</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span><strong>NHL:</strong> Center Ice &amp; National Broadcasts</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6 border-slate-800 bg-slate-900/40 space-y-3">
              <div className="text-cyan-400 font-bold text-lg flex items-center gap-2">
                <Zap className="w-5 h-5" />
                <h3 className="font-bold text-lg text-cyan-400">Live PPV &amp; Combat Sports</h3>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <span><strong>UFC:</strong> Every Main Card &amp; Fight Night</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <span><strong>Boxing:</strong> Title Bouts &amp; Weekend Cards</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <span><strong>WWE &amp; AEW:</strong> All Premium Live Events</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <span><strong>Multi-Feed:</strong> Home &amp; Away Broadcast Audio</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6 border-slate-800 bg-slate-900/40 space-y-3">
              <div className="text-teal-400 font-bold text-lg flex items-center gap-2">
                <Activity className="w-5 h-5" />
                <h3 className="font-bold text-lg text-teal-400">Global Sports &amp; Racing</h3>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0" />
                  <span><strong>Soccer:</strong> Premier League, UCL &amp; La Liga</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0" />
                  <span><strong>Motorsports:</strong> Formula 1 in 4K 60fps &amp; NASCAR</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0" />
                  <span><strong>Tennis &amp; Golf:</strong> Grand Slams &amp; PGA Tour</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0" />
                  <span><strong>Redundant Links:</strong> Backup Mirrors for Live Events</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>

        {/* SECTION 5: DEVICE COMPATIBILITY */}
        <div className="space-y-10 max-w-5xl mx-auto">
          <div className="text-center space-y-3">
            <Badge variant="cyan" className="uppercase font-bold tracking-wider text-xs">
              Universal Cross-Platform
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Stream Seamlessly Across All Your Home Devices
            </h2>
            <p className="text-slate-400 text-base">
              Configure your subscription on any television, streaming stick, tablet, or computer in about 3 minutes.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
            <Link href="/setup/firestick" className="group p-5 rounded-2xl border border-slate-800 bg-slate-900/40 hover:border-emerald-500/40 hover:bg-slate-900/70 transition-all">
              <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-emerald-400 mx-auto group-hover:scale-110 transition-transform mb-3">
                <Tv className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors">Amazon Firestick</h3>
              <p className="text-[11px] text-slate-400 mt-1">4K Max &amp; Cube</p>
            </Link>

            <Link href="/setup/android" className="group p-5 rounded-2xl border border-slate-800 bg-slate-900/40 hover:border-emerald-500/40 hover:bg-slate-900/70 transition-all">
              <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-cyan-400 mx-auto group-hover:scale-110 transition-transform mb-3">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-white group-hover:text-cyan-400 transition-colors">Android &amp; Google TV</h3>
              <p className="text-[11px] text-slate-400 mt-1">Shield &amp; Chromecast</p>
            </Link>

            <Link href="/setup/smart-tv" className="group p-5 rounded-2xl border border-slate-800 bg-slate-900/40 hover:border-emerald-500/40 hover:bg-slate-900/70 transition-all">
              <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-teal-400 mx-auto group-hover:scale-110 transition-transform mb-3">
                <Tv className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-white group-hover:text-teal-400 transition-colors">Smart TVs</h3>
              <p className="text-[11px] text-slate-400 mt-1">Samsung &amp; LG</p>
            </Link>

            <Link href="/setup/ios" className="group p-5 rounded-2xl border border-slate-800 bg-slate-900/40 hover:border-emerald-500/40 hover:bg-slate-900/70 transition-all">
              <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-amber-400 mx-auto group-hover:scale-110 transition-transform mb-3">
                <HardDrive className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-white group-hover:text-amber-400 transition-colors">Apple TV &amp; iOS</h3>
              <p className="text-[11px] text-slate-400 mt-1">tvOS, iPhone &amp; iPad</p>
            </Link>

            <Link href="/setup/windows" className="group p-5 rounded-2xl border border-slate-800 bg-slate-900/40 hover:border-emerald-500/40 hover:bg-slate-900/70 transition-all">
              <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-indigo-400 mx-auto group-hover:scale-110 transition-transform mb-3">
                <Server className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-white group-hover:text-indigo-400 transition-colors">Windows PC</h3>
              <p className="text-[11px] text-slate-400 mt-1">Desktop &amp; Laptop</p>
            </Link>

            <Link href="/setup/mac" className="group p-5 rounded-2xl border border-slate-800 bg-slate-900/40 hover:border-emerald-500/40 hover:bg-slate-900/70 transition-all">
              <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-rose-400 mx-auto group-hover:scale-110 transition-transform mb-3">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-white group-hover:text-rose-400 transition-colors">macOS</h3>
              <p className="text-[11px] text-slate-400 mt-1">MacBook &amp; iMac</p>
            </Link>
          </div>
        </div>

        {/* SECTION 6: BUYER'S CHECKLIST */}
        <div className="space-y-8 max-w-5xl mx-auto">
          <div className="text-center space-y-3">
            <Badge variant="cyan" className="uppercase font-bold tracking-wider text-xs">
              Buyer&apos;s Checklist
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              6 Things to Check Before Choosing an IPTV Subscription USA
            </h2>
            <p className="text-slate-400 text-base">
              Key reliability benchmarks that separate premium US streaming services from unreliable resellers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 border-slate-800 bg-slate-900/30 space-y-2">
              <h3 className="text-white font-bold text-base flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-xs font-black">1</span>
                Redundant US Server Uptime (99.9%+)
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Look for multi-node North American edge clusters with automated failover rather than single residential servers that stall under heavy load.
              </p>
            </Card>

            <Card className="p-6 border-slate-800 bg-slate-900/30 space-y-2">
              <h3 className="text-white font-bold text-base flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-xs font-black">2</span>
                Complete 7-Day Program Guide (EPG)
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Accurate XMLTV schedules keep live sports, local news, and movie listings organized inside TiviMate, IPTV Smarters, and IBO Player.
              </p>
            </Card>

            <Card className="p-6 border-slate-800 bg-slate-900/30 space-y-2">
              <h3 className="text-white font-bold text-base flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-xs font-black">3</span>
                Uncompressed 60 FPS Video Feeds
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Low-grade streams downscale broadcasts to 30 FPS. Native 60 FPS 1080p and 4K feeds keep fast sports action smooth and clear.
              </p>
            </Card>

            <Card className="p-6 border-slate-800 bg-slate-900/30 space-y-2">
              <h3 className="text-white font-bold text-base flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-xs font-black">4</span>
                Instant Automated Provisioning
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Your Xtream Codes API login and M3U playlist link should arrive automatically in minutes—never after a 24-hour wait.
              </p>
            </Card>

            <Card className="p-6 border-slate-800 bg-slate-900/30 space-y-2">
              <h3 className="text-white font-bold text-base flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-xs font-black">5</span>
                Trial Access &amp; Refund Protection
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Always verify channel stability with a 24-hour free trial first and choose plans backed by a {SITE.stats.guaranteePeriod} money-back guarantee.
              </p>
            </Card>

            <Card className="p-6 border-slate-800 bg-slate-900/30 space-y-2">
              <h3 className="text-white font-bold text-base flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-xs font-black">6</span>
                Responsive 24/7 Human Support
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Our support desk assists around the clock via WhatsApp ({SITE.whatsapp}) and email ({SITE.email}) for setup help and player tuning.
              </p>
            </Card>
          </div>
        </div>

        {/* SECTION 7: POPULAR GUIDES FROM THE 500-PAGE DIRECTORY */}
        <div className="space-y-8 max-w-5xl mx-auto border-t border-slate-900 pt-16">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <Badge variant="cyan" className="uppercase font-bold tracking-wider text-xs">
                Resource Hub
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
                Popular Streaming Guides &amp; Device Tutorials
              </h2>
            </div>
            <Button asChild variant="outline" size="sm" className="text-xs font-semibold">
              <Link href="/directory">
                Browse Curated Guides Directory
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link href="/tivimate-companion" className="p-4 rounded-xl border border-slate-800 bg-slate-900/40 hover:border-emerald-500/40 transition-all flex flex-col justify-between group">
              <div>
                <span className="text-[10px] font-bold uppercase text-emerald-400 tracking-wider">Apps &amp; Players</span>
                <h3 className="text-sm font-semibold text-slate-200 group-hover:text-emerald-400 transition-colors mt-1">
                  TiviMate Companion Setup &amp; EPG Guide
                </h3>
              </div>
              <span className="text-xs text-slate-500 group-hover:text-emerald-400 mt-3 flex items-center gap-1">Read Tutorial <ArrowRight className="w-3 h-3" /></span>
            </Link>

            <Link href="/roku-tv" className="p-4 rounded-xl border border-slate-800 bg-slate-900/40 hover:border-cyan-500/40 transition-all flex flex-col justify-between group">
              <div>
                <span className="text-[10px] font-bold uppercase text-cyan-400 tracking-wider">Roku Ecosystem</span>
                <h3 className="text-sm font-semibold text-slate-200 group-hover:text-cyan-400 transition-colors mt-1">
                  Streaming on Roku TV via Screen Mirroring
                </h3>
              </div>
              <span className="text-xs text-slate-500 group-hover:text-cyan-400 mt-3 flex items-center gap-1">Read Tutorial <ArrowRight className="w-3 h-3" /></span>
            </Link>

            <Link href="/mag-box" className="p-4 rounded-xl border border-slate-800 bg-slate-900/40 hover:border-teal-500/40 transition-all flex flex-col justify-between group">
              <div>
                <span className="text-[10px] font-bold uppercase text-teal-400 tracking-wider">Hardware &amp; STB</span>
                <h3 className="text-sm font-semibold text-slate-200 group-hover:text-teal-400 transition-colors mt-1">
                  MAG Box Stalker Portal Configuration
                </h3>
              </div>
              <span className="text-xs text-slate-500 group-hover:text-teal-400 mt-3 flex items-center gap-1">Read Tutorial <ArrowRight className="w-3 h-3" /></span>
            </Link>

            <Link href="/pricing" className="p-4 rounded-xl border border-slate-800 bg-slate-900/40 hover:border-amber-500/40 transition-all flex flex-col justify-between group">
              <div>
                <span className="text-[10px] font-bold uppercase text-amber-400 tracking-wider">Pricing &amp; Deals</span>
                <h3 className="text-sm font-semibold text-slate-200 group-hover:text-amber-400 transition-colors mt-1">
                  Affordable 4K IPTV Streaming Plans
                </h3>
              </div>
              <span className="text-xs text-slate-500 group-hover:text-amber-400 mt-3 flex items-center gap-1">Compare Plans <ArrowRight className="w-3 h-3" /></span>
            </Link>

            <Link href="/superbox" className="p-4 rounded-xl border border-slate-800 bg-slate-900/40 hover:border-indigo-500/40 transition-all flex flex-col justify-between group">
              <div>
                <span className="text-[10px] font-bold uppercase text-indigo-400 tracking-wider">Android Boxes</span>
                <h3 className="text-sm font-semibold text-slate-200 group-hover:text-indigo-400 transition-colors mt-1">
                  Superbox Hardware &amp; Network Optimization
                </h3>
              </div>
              <span className="text-xs text-slate-500 group-hover:text-indigo-400 mt-3 flex items-center gap-1">Read Tutorial <ArrowRight className="w-3 h-3" /></span>
            </Link>

            <Link href="/iptv-sports" className="p-4 rounded-xl border border-slate-800 bg-slate-900/40 hover:border-rose-500/40 transition-all flex flex-col justify-between group">
              <div>
                <span className="text-[10px] font-bold uppercase text-rose-400 tracking-wider">Live Sports</span>
                <h3 className="text-sm font-semibold text-slate-200 group-hover:text-rose-400 transition-colors mt-1">
                  Live Sports Pass: NFL, NBA &amp; 60 FPS Streams
                </h3>
              </div>
              <span className="text-xs text-slate-500 group-hover:text-rose-400 mt-3 flex items-center gap-1">Read Tutorial <ArrowRight className="w-3 h-3" /></span>
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
