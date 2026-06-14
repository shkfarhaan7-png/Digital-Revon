import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Google Ads for Real Estate: Complete Guide | DigitalRevon",
  description:
    "Learn how builders and developers can use Google Ads to generate high-quality real estate leads and increase sales.",
};

export default function GoogleAdsRealEstateGuidePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main>
        <article>
          <section className="relative overflow-hidden pt-32 pb-16 bg-white">
            <div className="absolute inset-0 hero-grid-bg bg-gradient-to-b from-emerald-50/50 via-white to-white opacity-70" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(5,150,105,0.08)_0%,transparent_70%)]" />
            <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-emerald-100 text-emerald-700 text-sm font-medium rounded-full border border-emerald-200">
                Marketing Insights
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-6 leading-tight">
                Google Ads for Real Estate: Complete Guide for Builders and
                Developers
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 max-w-3xl leading-relaxed mb-6">
                Learn how to use search intent, location targeting, landing
                pages, conversion tracking, and disciplined budgets to generate
                better real estate leads.
              </p>
              <div className="flex items-center gap-2 text-sm text-emerald-700 font-medium">
                <CalendarDays className="w-4 h-4" />
                <time dateTime="2026-06-14">June 14, 2026</time>
              </div>
            </div>
          </section>

          <section className="py-12">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="relative aspect-[16/9] overflow-hidden rounded-3xl shadow-xl border border-gray-100 bg-emerald-50 mb-12">
                <Image
                  src="/google-ads.png"
                  alt="Google Ads for real estate campaigns"
                  fill
                  priority
                  sizes="(min-width: 1024px) 960px, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="rounded-3xl bg-white border border-gray-100 shadow-sm p-6 sm:p-10 lg:p-12">
                <p className="text-lg text-gray-700 leading-8 mb-8">
                  Google Ads remains one of the most powerful channels for real
                  estate marketing because it connects builders and developers
                  with people who are already searching. A buyer typing a
                  property query into Google is not passively scrolling. They
                  are comparing locations, budgets, builders, possession dates,
                  and lifestyle needs. With the right structure, Google Ads can
                  help your project appear at the exact moment that buyer is
                  looking for options.
                </p>

                <section className="mb-10">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Why Google Ads Works
                  </h2>
                  <p className="text-gray-700 leading-8 mb-4">
                    Real estate has a long decision cycle, but search intent is
                    a strong signal. People search when they have a question or
                    need. That need may be &quot;flats near metro station&quot;, &quot;new
                    launch in Noida&quot;, &quot;villas in Pune&quot;, or &quot;best investment
                    property in Mumbai&quot;. Google Ads lets you place your project
                    in front of these prospects with a message that directly
                    answers their search.
                  </p>
                  <p className="text-gray-700 leading-8">
                    The platform also gives you measurable control. You can
                    track calls, forms, WhatsApp clicks, brochure downloads, and
                    site visit requests. This makes it possible to identify the
                    campaigns and keywords that generate qualified opportunities
                    rather than judging performance by impressions or traffic
                    alone.
                  </p>
                  <h3 className="text-2xl font-semibold text-gray-900 mt-6 mb-3">
                    High intent creates better conversations
                  </h3>
                  <p className="text-gray-700 leading-8">
                    A search user often has a more specific requirement than a
                    social media user. They may already know the preferred
                    micro-market, budget range, configuration, or builder
                    category. When your ads and landing pages reflect that
                    intent, the sales team receives enquiries with clearer
                    context and a better chance of progressing to a site visit.
                  </p>
                </section>

                <section className="mb-10">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Search Campaigns
                  </h2>
                  <p className="text-gray-700 leading-8 mb-4">
                    Search campaigns should be the foundation for most real
                    estate Google Ads accounts. They target people actively
                    typing relevant queries. Start by separating campaigns by
                    project, location, and intent level. A campaign for branded
                    project searches should not share a budget with generic
                    location keywords because the cost, conversion rate, and
                    lead quality will be different.
                  </p>
                  <h3 className="text-2xl font-semibold text-gray-900 mt-6 mb-3">
                    Structure by keyword theme
                  </h3>
                  <p className="text-gray-700 leading-8 mb-4">
                    Create tightly themed ad groups for phrases like &quot;2 BHK in
                    location&quot;, &quot;luxury apartments in location&quot;, &quot;new launch
                    projects&quot;, &quot;ready possession flats&quot;, and &quot;builder name
                    projects&quot;. This helps your ad copy stay relevant. If the
                    user searches for a location-specific project, your headline
                    should mention that location and your landing page should
                    support it immediately.
                  </p>
                  <p className="text-gray-700 leading-8">
                    Use responsive search ads with multiple headlines, but keep
                    them grounded in real project information. Highlight the
                    configuration, location, connectivity, possession status,
                    amenities, and enquiry action. Avoid vague lines that could
                    apply to any property campaign.
                  </p>
                </section>

                <section className="mb-10">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Location Targeting
                  </h2>
                  <p className="text-gray-700 leading-8 mb-4">
                    Location targeting is critical because most real estate
                    projects have a defined catchment. A premium project in one
                    city may attract buyers from nearby business districts,
                    existing residential pockets, investor-heavy markets, and
                    NRI audiences. A budget housing project may need a tighter
                    radius around employment hubs and transport routes.
                  </p>
                  <h3 className="text-2xl font-semibold text-gray-900 mt-6 mb-3">
                    Target presence, not only interest
                  </h3>
                  <p className="text-gray-700 leading-8">
                    Review Google Ads location settings carefully. In many
                    cases, you want people who are present in or regularly in
                    your selected locations, not users merely showing interest
                    from unrelated geographies. Study location reports after the
                    campaign starts. If certain areas spend budget without
                    producing qualified enquiries, exclude or reduce focus on
                    them.
                  </p>
                </section>

                <section className="mb-10">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Budget Planning
                  </h2>
                  <p className="text-gray-700 leading-8 mb-4">
                    Budget planning should begin with sales goals, not arbitrary
                    daily spend. Estimate the number of bookings needed, the
                    site visit to booking ratio, the qualified lead to site
                    visit ratio, and the expected cost per qualified lead. This
                    gives you a more realistic media budget and prevents
                    underfunded campaigns from producing weak data.
                  </p>
                  <p className="text-gray-700 leading-8">
                    In competitive real estate markets, cost per click can be
                    high. That is not automatically a problem if the lead quality
                    and booking value justify it. The bigger issue is spending
                    on irrelevant clicks, poor landing pages, or weak tracking.
                    Start with enough budget to test meaningful keyword themes,
                    then move spend toward campaigns that produce qualified
                    calls and site visits.
                  </p>
                </section>

                <section className="mb-10">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Conversion Tracking
                  </h2>
                  <p className="text-gray-700 leading-8 mb-4">
                    Conversion tracking is the difference between guessing and
                    optimizing. At minimum, track form submissions, phone calls,
                    click-to-call actions, WhatsApp clicks, and brochure
                    downloads. For stronger reporting, connect offline
                    conversions from your CRM so Google Ads can learn which
                    leads became qualified, visited the site, or booked a unit.
                  </p>
                  <h3 className="text-2xl font-semibold text-gray-900 mt-6 mb-3">
                    Measure qualified outcomes
                  </h3>
                  <p className="text-gray-700 leading-8">
                    Not every enquiry has equal value. A student looking for a
                    job, a broker researching inventory, and a buyer with the
                    right budget should not all be treated as identical
                    conversions. Feed lead quality back into reporting wherever
                    possible. This helps bidding strategies optimize toward
                    business outcomes instead of raw form volume.
                  </p>
                </section>

                <section className="mb-10">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Landing Pages
                  </h2>
                  <p className="text-gray-700 leading-8 mb-4">
                    Google Ads traffic should rarely go to a generic homepage.
                    A campaign needs a dedicated landing page that matches the
                    keyword and ad promise. The page should be fast, mobile
                    first, and direct. Real estate buyers want project facts:
                    location, price indication, configurations, floor plans,
                    possession status, amenities, connectivity, gallery, and
                    trust signals.
                  </p>
                  <p className="text-gray-700 leading-8">
                    Keep the enquiry action visible throughout the page. Use
                    sticky call or WhatsApp buttons on mobile, clear form
                    labels, and concise copy. The landing page should reduce
                    uncertainty. If users have to hunt for pricing, location, or
                    configuration details, many will leave without enquiring.
                  </p>
                </section>

                <section className="mb-10">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Keyword Strategy
                  </h2>
                  <p className="text-gray-700 leading-8 mb-4">
                    Keyword strategy should balance reach with precision. Start
                    with high-intent terms around configuration, location,
                    project type, possession stage, and builder brand. Use exact
                    and phrase match to control spend while you learn. Once
                    conversion tracking and negative keyword lists are strong,
                    carefully test broader match types with smart bidding.
                  </p>
                  <h3 className="text-2xl font-semibold text-gray-900 mt-6 mb-3">
                    Build a negative keyword system
                  </h3>
                  <p className="text-gray-700 leading-8">
                    Negative keywords are essential in real estate. Exclude
                    terms related to jobs, careers, rent if you sell only,
                    construction suppliers, free listings, legal templates,
                    unrelated cities, and low-fit property types. Review search
                    term reports weekly during launch periods. This habit keeps
                    budgets focused on buyers instead of curiosity clicks.
                  </p>
                </section>

                <section className="mb-10">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Common Mistakes
                  </h2>
                  <p className="text-gray-700 leading-8 mb-4">
                    Many real estate campaigns fail because they chase traffic
                    instead of intent. Broad keywords, weak negative lists,
                    generic ad copy, and homepage traffic can burn budget
                    quickly. Another mistake is changing campaigns too often
                    before enough data has accumulated. Google Ads needs
                    consistent signals to optimize well.
                  </p>
                  <p className="text-gray-700 leading-8">
                    Builders and developers also lose performance when sales
                    teams do not update lead status. If marketing cannot see
                    which leads were qualified, visited the site, or booked, it
                    becomes difficult to scale the right campaigns. A strong
                    Google Ads setup includes both media optimization and sales
                    feedback.
                  </p>
                </section>

                <section>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Conclusion
                  </h2>
                  <p className="text-gray-700 leading-8 mb-6">
                    Google Ads can be a high-performing channel for real estate
                    when it is built around buyer intent. The strongest accounts
                    use clear campaign structure, precise location targeting,
                    realistic budgets, reliable conversion tracking, dedicated
                    landing pages, and disciplined keyword management. When
                    these pieces work together, Google Ads becomes more than a
                    lead source. It becomes a measurable sales pipeline.
                  </p>
                  <p className="text-gray-700 leading-8 mb-8">
                    To see how Google Ads fits into a complete marketing
                    pipeline, read our guide on{" "}
                    <Link
                      href="/blog/how-to-generate-real-estate-leads-in-2026"
                      className="font-semibold text-emerald-700 hover:text-emerald-800"
                    >
                      generating high-quality real estate leads in 2026
                    </Link>
                    .
                  </p>
                  <Link
                    href="/blog"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#059669] hover:bg-emerald-700 text-white font-semibold rounded-full shadow-lg shadow-emerald-500/25 transition-all duration-300"
                  >
                    Back to Blog
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </section>
              </div>
            </div>
          </section>
        </article>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
