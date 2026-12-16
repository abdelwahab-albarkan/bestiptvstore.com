import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Check, ShieldCheck, Lock } from 'lucide-react';
import { PricingTable } from '@/components/sections/PricingTable';
import { FAQ } from '@/components/sections/FAQ';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { buildMetadata } from '@/lib/seo/metadata';
import { productSchema, breadcrumbSchema } from '@/lib/seo/schema';
import { getPricingPlans, getFaqs } from '@/lib/data/loaders';
import { SITE } from '@/lib/data/site';

export const revalidate = 3600;

export const metadata: Metadata = buildMetadata({
  title: `Premium IPTV Subscription USA (2026) | Best IPTV Service Plans & Pricing — ${SITE.name}`,
  description:
    'Subscribe to our Best IPTV Service USA plans with 40,000+ live channels, 200,000+ VODs, and 60 FPS sports. Instant 3-minute activation and a 7-day money-back guarantee.',
  path: '/pricing',
  keywords: [
    'Premium IPTV Subscription',
    'IPTV Subscription USA',
    'IPTV Subscribe',
    'Best IPTV Service',
    'Best IPTV USA',
    'IPTV Pricing',
  ],
});

export default function PricingPage() {
  const plans = getPricingPlans();
  const allFaqs = getFaqs();
  const billingFaqs = allFaqs
    .filter((f) => f.category === 'billing' || f.id.includes('trial') || f.id.includes('guarantee'))
    .slice(0, 3);

  const productsGraphJsonLd = {
    '@context': 'https://schema.org',
    '@graph': plans.map((plan) => productSchema(plan)),
  };

  const breadcrumbsJsonLd = breadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Pricing & Plans', url: '/pricing' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productsGraphJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />

      <main className="py-12">
        {/* Header Hero */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-8">
          <Badge variant="default" className="text-xs uppercase font-bold tracking-wider mb-3">
            Simple &amp; Transparent
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
            Premium IPTV Subscription USA — Best IPTV Service Plans &amp; Pricing (2026)
          </h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto mt-4">
            Choose an <strong>IPTV Subscription USA</strong> tier tailored to your household screens. Every plan unlocks{' '}
            {SITE.stats.liveChannels} live channels, all sports passes, and 4K/8K Ultra HD playback. Looking for specific networks?{' '}
            <Link href="/channels" className="text-emerald-400 font-semibold underline hover:text-emerald-300">
              Browse our complete channels directory
            </Link>
            .
          </p>
        </div>

        {/* Pricing Cards */}
        <PricingTable plans={plans} compact={true} />

        {/* Detailed Plan Comparison Table */}
        <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Plan Feature Comparison &amp; Multi-Screen Specs
            </h2>
            <p className="text-sm text-slate-400">
              Every {SITE.name} plan includes full channel access, EPG guide sync, and automated 3-minute delivery.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur-sm shadow-xl">
            <table className="w-full text-left text-sm text-slate-300">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/80 text-xs uppercase tracking-wider text-slate-400">
                  <th scope="col" className="p-4 sm:p-5 font-bold text-white min-w-[200px]">
                    Features Included
                  </th>
                  {plans.map((p) => (
                    <th
                      key={p.id}
                      scope="col"
                      className={`p-4 sm:p-5 font-bold text-center min-w-[120px] ${
                        p.isBestValue ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-200'
                      }`}
                    >
                      <div>{p.name}</div>
                      <div className="text-base text-white font-extrabold normal-case mt-1">
                        ${p.price}
                      </div>
                      <div className="text-[11px] text-slate-400 font-normal lowercase">
                        (${p.monthlyEquivalent.toFixed(2)}/mo)
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 text-xs sm:text-sm">
                {plans[0].features.map((featureName, fIdx) => (
                  <tr key={fIdx} className="hover:bg-slate-800/30 transition-colors">
                    <td className="p-4 sm:p-5 font-medium text-slate-200">
                      {featureName}
                    </td>
                    {plans.map((p) => (
                      <td
                        key={p.id}
                        className={`p-4 sm:p-5 text-center ${
                          p.isBestValue ? 'bg-emerald-500/5' : ''
                        }`}
                      >
                        <Check className="w-4 h-4 text-emerald-400 mx-auto" />
                      </td>
                    ))}
                  </tr>
                ))}

                <tr className="hover:bg-slate-800/30 transition-colors">
                  <td className="p-4 sm:p-5 font-medium text-slate-200">
                    Access Duration
                  </td>
                  {plans.map((p) => (
                    <td
                      key={p.id}
                      className={`p-4 sm:p-5 text-center font-semibold text-slate-200 ${
                        p.isBestValue ? 'bg-emerald-500/5 text-emerald-300' : ''
                      }`}
                    >
                      {p.duration}
                    </td>
                  ))}
                </tr>

                <tr className="hover:bg-slate-800/30 transition-colors">
                  <td className="p-4 sm:p-5 font-medium text-slate-200">
                    Savings vs 3-Month Term
                  </td>
                  {plans.map((p) => (
                    <td
                      key={p.id}
                      className={`p-4 sm:p-5 text-center font-bold ${
                        p.savingsPercent > 0 ? 'text-emerald-400' : 'text-slate-500'
                      } ${p.isBestValue ? 'bg-emerald-500/5' : ''}`}
                    >
                      {p.savingsPercent > 0 ? `Save ${p.savingsPercent}%` : 'Standard Rate'}
                    </td>
                  ))}
                </tr>

                <tr className="hover:bg-slate-800/30 transition-colors">
                  <td className="p-4 sm:p-5 font-medium text-slate-200">
                    Money-Back Guarantee
                  </td>
                  {plans.map((p) => (
                    <td
                      key={p.id}
                      className={`p-4 sm:p-5 text-center text-emerald-400 font-semibold ${
                        p.isBestValue ? 'bg-emerald-500/5' : ''
                      }`}
                    >
                      {SITE.stats.guaranteePeriod} 100% Risk-Free
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Payment Methods Section */}
        <section className="py-12 border-y border-slate-800/80 bg-slate-900/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <div className="flex items-center justify-center gap-2 text-emerald-400 text-xs uppercase font-bold tracking-wider">
              <Lock className="w-4 h-4" />
              <span>Safe &amp; Encrypted 256-Bit Checkout</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Supported Payment Methods
            </h2>
            <p className="text-slate-400 text-sm max-w-xl mx-auto">
              All orders trigger automated Xtream Codes &amp; M3U playlist delivery to your inbox within 3 minutes.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-6 pt-2">
              <div className="flex items-center gap-3 px-5 py-3 rounded-xl bg-slate-950 border border-slate-800">
                <Image
                  src="/images/visa-logo.webp"
                  alt="Visa card checkout"
                  width={50}
                  height={28}
                  className="object-contain max-h-7"
                />
                <span className="text-xs font-semibold text-slate-200">Visa</span>
              </div>
              <div className="flex items-center gap-3 px-5 py-3 rounded-xl bg-slate-950 border border-slate-800">
                <Image
                  src="/images/mastercard-logo.webp"
                  alt="Mastercard checkout"
                  width={40}
                  height={28}
                  className="object-contain max-h-7"
                />
                <span className="text-xs font-semibold text-slate-200">Mastercard</span>
              </div>
              <div className="flex items-center gap-3 px-5 py-3 rounded-xl bg-slate-950 border border-slate-800">
                <Image
                  src="/images/paypal-logo.webp"
                  alt="PayPal checkout"
                  width={45}
                  height={28}
                  className="object-contain max-h-7"
                />
                <span className="text-xs font-semibold text-slate-200">PayPal</span>
              </div>
              <div className="flex items-center gap-3 px-5 py-3 rounded-xl bg-slate-950 border border-slate-800">
                <Image
                  src="/images/crypto-logo.webp"
                  alt="Cryptocurrency checkout"
                  width={40}
                  height={28}
                  className="object-contain max-h-7"
                />
                <span className="text-xs font-semibold text-slate-200">Bitcoin &amp; USDT</span>
              </div>
            </div>
          </div>
        </section>

        {/* Value Analysis */}
        <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Built for American Cord-Cutters Seeking Real Value
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-3xl mx-auto">
              Traditional US cable bundles plus streaming add-ons easily top $135 to $190 per month. {SITE.name} brings live channels, regional sports, pay-per-view cards, and 200,000+ movies and series together starting at $6.67/month on our annual pass.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-3">
              <h3 className="text-base font-bold text-emerald-400">
                Multi-Screen Flexibility
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Pick 1, 2, 3, or 4 simultaneous connections so living room TVs, bedrooms, and mobile screens stream independently without interruptions.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-3">
              <h3 className="text-base font-bold text-cyan-400">
                Anti-Freeze™ 9.2 Stability
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Dedicated North American Tier-1 CDN nodes and automated failover protect Sunday sports and prime-time broadcasts against ISP throttling.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-3">
              <h3 className="text-base font-bold text-teal-400">
                7-Day Money-Back Guarantee
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Every subscription includes a full 7-day refund window plus round-the-clock support at {SITE.email} and WhatsApp ({SITE.whatsapp}).
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/30 border border-slate-800 space-y-4 text-slate-300 text-sm leading-relaxed">
            <h3 className="text-lg font-bold text-white">
              Reliable Uptime &amp; Instant Credential Delivery
            </h3>
            <p>
              Unlike short-lived resellers that disappear when traffic spikes, {SITE.name} operates redundant US edge clusters targeting {SITE.stats.serverUptime} uptime. Within 3 minutes of checkout, your Xtream Codes API login and M3U playlist URL are delivered automatically.
            </p>
            <p>
              Every active account receives daily XMLTV Electronic Program Guide (EPG) updates, sub-second channel zapping, and direct 24/7 assistance from our engineering desk.
            </p>
          </div>
        </section>

        {/* Refund Policy Summary Card */}
        <section className="py-14 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950/30 via-slate-900 to-slate-900 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 text-xs text-emerald-400 font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>100% Risk-Free Guarantee</span>
              </div>
              <h3 className="text-xl font-bold text-white">
                {SITE.stats.guaranteePeriod} Money-Back Promise
              </h3>
              <p className="text-sm text-slate-300 max-w-lg leading-relaxed">
                If you run into any playback issue our 24/7 team cannot resolve, email{' '}
                <span className="text-emerald-400 font-mono">{SITE.email}</span> within 7 days for a prompt full refund.
              </p>
            </div>
            <div className="shrink-0 flex flex-col sm:flex-row gap-3">
              <Button asChild variant="outline" size="sm">
                <Link href="/refund-policy">Read Refund Policy</Link>
              </Button>
              <Button asChild variant="gradient" size="sm">
                <Link href="/free-trial">Try 24-Hour Free Trial</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Billing-Specific FAQ */}
        <div className="py-8">
          <div className="text-center max-w-3xl mx-auto mb-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Billing &amp; Activation Questions
            </h2>
            <p className="text-sm text-slate-400 mt-2">
              Answers on trial passes, renewals, and our 7-day refund policy:
            </p>
          </div>
          <FAQ faqs={billingFaqs} showCategories={false} />
        </div>

        {/* Final Conversion Section */}
        <FinalCTA
          headline={`Ready to Cut Cable With ${SITE.name}?`}
          subheadline={`Every subscription is backed by our ${SITE.stats.guaranteePeriod} money-back guarantee, or start with a free ${SITE.stats.trialDuration} test pass first.`}
          primaryCta={{ label: 'Claim 24-Hour Free Trial', href: '/free-trial' }}
          secondaryCta={{ label: 'Browse Channels List', href: '/channels' }}
        />
      </main>
    </>
  );
}
