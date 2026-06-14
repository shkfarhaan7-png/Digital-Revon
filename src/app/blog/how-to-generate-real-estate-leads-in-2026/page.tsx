import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "How to Generate High-Quality Real Estate Leads in 2026 | DigitalRevon",
  description:
    "Learn proven real estate lead generation strategies using Google Ads, Meta Ads, landing pages, and CRM systems.",
};

export default function RealEstateLeadsGuidePage() {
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
                How to Generate High-Quality Real Estate Leads in 2026
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 max-w-3xl leading-relaxed mb-6">
                A practical, SEO-friendly guide for builders, developers, and
                real estate teams that want enquiries from serious buyers, not
                just inflated lead counts.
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
                  src="/targetted-leads.png"
                  alt="Targeted real estate lead generation dashboard"
                  fill
                  priority
                  sizes="(min-width: 1024px) 960px, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="prose-content rounded-3xl bg-white border border-gray-100 shadow-sm p-6 sm:p-10 lg:p-12">
                <p className="text-lg text-gray-700 leading-8 mb-8">
                  Real estate lead generation has changed dramatically. Buyers
                  research online before they visit a site, compare projects
                  across locations, check reviews, speak to multiple brokers,
                  and expect quick answers on price, possession, amenities, and
                  finance. In 2026, the winning real estate brands are not the
                  ones collecting the largest number of form fills. They are the
                  ones building a repeatable system that attracts high-intent
                  buyers, qualifies them fast, and follows up with discipline.
                </p>

                <section className="mb-10">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Why Lead Generation Matters
                  </h2>
                  <p className="text-gray-700 leading-8 mb-4">
                    For builders and developers, every project has a defined
                    sales window. Inventory, cash flow, launch momentum, and
                    channel partner confidence all depend on a strong pipeline.
                    A professional lead generation system helps your sales team
                    speak to buyers who are actively searching for properties in
                    your price range and location. It also gives management
                    visibility into cost per qualified lead, site visit rate,
                    booking rate, and campaign return on investment.
                  </p>
                  <p className="text-gray-700 leading-8">
                    Good lead generation is not only advertising. It is the
                    alignment of targeting, messaging, landing pages, tracking,
                    sales scripts, CRM follow up, and reporting. When these
                    pieces work together, your campaigns stop feeling like a
                    gamble and start becoming a predictable growth engine.
                  </p>
                  <h3 className="text-2xl font-semibold text-gray-900 mt-6 mb-3">
                    Quality matters more than volume
                  </h3>
                  <p className="text-gray-700 leading-8">
                    A campaign that produces 1,000 low-intent leads can waste
                    more sales time than a campaign that produces 150 qualified
                    enquiries. High-quality real estate leads usually have clear
                    location interest, budget fit, buying timeline, contact
                    accuracy, and a reason to engage. Your marketing should be
                    measured against these signals, not against form submissions
                    alone.
                  </p>
                </section>

                <section className="mb-10">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Google Ads Strategies
                  </h2>
                  <p className="text-gray-700 leading-8 mb-4">
                    Google Ads is one of the strongest channels for real estate
                    because it captures demand that already exists. Someone
                    searching for &quot;2 BHK flats in Thane&quot;, &quot;luxury apartments in
                    Gurgaon&quot;, or &quot;new launch projects near metro&quot; is showing
                    intent. The role of your campaign is to appear for those
                    searches with a relevant message and send the visitor to a
                    page that answers their immediate questions.
                  </p>
                  <h3 className="text-2xl font-semibold text-gray-900 mt-6 mb-3">
                    Build campaigns around buyer intent
                  </h3>
                  <p className="text-gray-700 leading-8 mb-4">
                    Separate campaigns by location, project category, and stage
                    of intent. Branded searches, competitor searches, project
                    type searches, and generic location searches behave
                    differently. Each group should have its own keywords, ad
                    copy, landing page, and budget expectations. This structure
                    makes optimization easier because you can see which themes
                    are producing qualified calls and site visits.
                  </p>
                  <p className="text-gray-700 leading-8">
                    Use phrase and exact match for high-intent terms, then
                    expand carefully with broad match only when conversion
                    tracking is reliable. Add negative keywords for jobs,
                    rentals, free listings, construction materials, and other
                    irrelevant searches. Review search terms regularly because
                    small leaks can become expensive at real estate CPCs.
                  </p>
                </section>

                <section className="mb-10">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Meta Ads Strategies
                  </h2>
                  <p className="text-gray-700 leading-8 mb-4">
                    Meta Ads works differently from Google. Instead of waiting
                    for a search, Meta helps you create demand through visual
                    storytelling, audience signals, and retargeting. It is
                    especially useful for new launches, premium positioning,
                    amenity-led projects, location education, and remarketing to
                    users who have already interacted with your brand.
                  </p>
                  <h3 className="text-2xl font-semibold text-gray-900 mt-6 mb-3">
                    Use creative that qualifies the buyer
                  </h3>
                  <p className="text-gray-700 leading-8 mb-4">
                    Real estate creatives should do more than look attractive.
                    They should communicate location, configuration, starting
                    price, key amenities, possession stage, and a strong reason
                    to enquire. If your ad hides the price range completely, you
                    may generate more leads but lower quality. If your ad
                    communicates the right project facts, your sales team gets
                    fewer surprises and better conversations.
                  </p>
                  <p className="text-gray-700 leading-8">
                    Test video walkthroughs, carousel ads, site progress
                    updates, floor plan explainers, and testimonials. Build
                    retargeting audiences from website visitors, Instagram
                    engagers, video viewers, and lead form openers. Warm
                    audiences often convert at a better rate because they have
                    already seen the project once.
                  </p>
                </section>

                <section className="mb-10">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Landing Pages
                  </h2>
                  <p className="text-gray-700 leading-8 mb-4">
                    Your landing page has one job: convert traffic into
                    qualified enquiries. It should load quickly, look credible
                    on mobile, and make the next action obvious. The page should
                    include the project name, location, configurations, price
                    indication, RERA details where applicable, amenities,
                    connectivity highlights, gallery, map context, and a clear
                    form or call button.
                  </p>
                  <h3 className="text-2xl font-semibold text-gray-900 mt-6 mb-3">
                    Match the page to the ad promise
                  </h3>
                  <p className="text-gray-700 leading-8">
                    If an ad promotes &quot;3 BHK sea-facing residences&quot;, the
                    landing page should immediately continue that story. Message
                    mismatch increases bounce rate and lowers trust. Keep forms
                    short, but ask enough to qualify the lead. Name, phone,
                    preferred configuration, budget, and timeline can be more
                    valuable than a generic name and number form.
                  </p>
                </section>

                <section className="mb-10">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Lead Qualification
                  </h2>
                  <p className="text-gray-700 leading-8 mb-4">
                    Lead qualification protects the sales team from chasing
                    every enquiry with the same intensity. A qualified real
                    estate lead should be evaluated on budget, preferred
                    location, configuration, purchase timeline, funding status,
                    and level of project awareness. The faster your team
                    separates hot, warm, and cold leads, the faster they can
                    focus on conversations most likely to become site visits.
                  </p>
                  <h3 className="text-2xl font-semibold text-gray-900 mt-6 mb-3">
                    Call speed is a conversion advantage
                  </h3>
                  <p className="text-gray-700 leading-8">
                    Many buyers submit enquiries to multiple projects. Calling
                    within the first few minutes can dramatically improve
                    connection rate. Use auto-assignment, instant alerts, and
                    predefined scripts so no lead waits in a spreadsheet. The
                    first call should confirm interest, answer the biggest
                    questions, and move the buyer toward a site visit or
                    detailed consultation.
                  </p>
                </section>

                <section className="mb-10">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    CRM Follow Up
                  </h2>
                  <p className="text-gray-700 leading-8 mb-4">
                    A CRM is essential because real estate decisions are rarely
                    instant. Buyers may need to discuss with family, compare
                    locations, arrange finance, or wait for a launch offer. A
                    structured CRM ensures every enquiry has a status, owner,
                    next follow-up date, source, budget, and notes from the last
                    conversation.
                  </p>
                  <p className="text-gray-700 leading-8">
                    Build follow-up sequences for different stages. A hot lead
                    may need a quick callback, brochure, pricing sheet, and site
                    visit reminder. A warm lead may need project updates,
                    location benefits, loan support, and urgency around limited
                    inventory. A cold lead should still enter a nurturing
                    sequence because their buying timeline can change.
                  </p>
                </section>

                <section className="mb-10">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Common Mistakes
                  </h2>
                  <p className="text-gray-700 leading-8 mb-4">
                    The most common mistake is optimizing campaigns for cheap
                    leads instead of qualified leads. Low cost per lead can look
                    good in a report while producing poor sales conversations.
                    Another mistake is sending every campaign to the same
                    generic landing page. Buyers searching for different
                    configurations, locations, and budgets need different
                    messages.
                  </p>
                  <p className="text-gray-700 leading-8">
                    Teams also lose performance when they ignore conversion
                    tracking, skip negative keywords, use weak creatives, delay
                    follow up, or fail to connect marketing data with sales
                    outcomes. If you cannot see which campaigns produced site
                    visits and bookings, you cannot confidently scale budget.
                  </p>
                </section>

                <section>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Conclusion
                  </h2>
                  <p className="text-gray-700 leading-8 mb-6">
                    High-quality real estate lead generation in 2026 is a
                    system. Google Ads captures active demand, Meta Ads builds
                    awareness and retargets prospects, landing pages convert
                    attention into enquiries, qualification protects the sales
                    team, and CRM follow up turns interest into site visits and
                    bookings. When every part is measured and improved, your
                    marketing becomes more predictable.
                  </p>
                  <p className="text-gray-700 leading-8 mb-8">
                    If you want to go deeper into the highest-intent channel,
                    read our complete guide to{" "}
                    <Link
                      href="/blog/google-ads-for-real-estate-complete-guide"
                      className="font-semibold text-emerald-700 hover:text-emerald-800"
                    >
                      Google Ads for real estate builders and developers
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
