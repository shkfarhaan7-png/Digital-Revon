import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Layers } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { blogs } from "@/data/blogs";

export const metadata: Metadata = {
  title: "DigitalRevon Blog | Real Estate Marketing Insights",
  description:
    "Expert insights on real estate marketing, lead generation, Meta Ads, Google Ads, landing pages, and CRM follow up from DigitalRevon.",
};

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main>
        <section className="relative overflow-hidden pt-32 pb-20 bg-white">
          <div className="absolute inset-0 hero-grid-bg bg-gradient-to-b from-emerald-50/50 via-white to-white opacity-70" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(5,150,105,0.08)_0%,transparent_70%)]" />
          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-emerald-100 text-emerald-700 text-sm font-medium rounded-full border border-emerald-200">
              <Layers className="w-4 h-4" />
              Marketing Insights
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-6">
              <span className="text-gradient">DigitalRevon</span> Blog
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Expert insights on real estate marketing, lead generation, Meta
              Ads, and Google Ads.
            </p>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 md:grid-cols-2">
              {blogs.map((blog) => (
                <article
                  key={blog.slug}
                  className="group overflow-hidden rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
                >
                  <Link href={`/blog/${blog.slug}`} className="block">
                    <div className="relative aspect-[16/10] overflow-hidden bg-emerald-50">
                      <Image
                        src={blog.image}
                        alt={blog.title}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6 sm:p-8">
                      <div className="flex items-center gap-2 text-sm text-emerald-700 font-medium mb-4">
                        <CalendarDays className="w-4 h-4" />
                        <time dateTime="2026-06-14">{blog.date}</time>
                      </div>
                      <h2 className="text-2xl font-bold text-gray-900 mb-4 leading-tight group-hover:text-emerald-700 transition-colors">
                        {blog.title}
                      </h2>
                      <p className="text-gray-600 leading-relaxed mb-6">
                        {blog.excerpt}
                      </p>
                      <span className="inline-flex items-center gap-2 text-emerald-700 font-semibold">
                        Read Article
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
