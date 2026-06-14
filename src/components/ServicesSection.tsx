"use client";

import { Layers } from "lucide-react";
import Image from "next/image";
import AnimatedSection from "./AnimatedSection";

interface Service {
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export default function ServicesSection() {
  const services: Service[] = [
    {
      title: "Targeted Lead Generation",
      description:
        "Generate high-quality leads that convert. Our data-driven approach ensures you connect with serious buyers actively looking for properties in your target locations.",
      icon: "🎯",
      features: [
        "Qualified Buyer Leads",
        "Location Targeting",
        "Intent-Based Campaigns",
      ],
    },
    {
      title: "Meta Ads (Facebook & Instagram)",
      description:
        "Leverage the power of Meta's advertising platform to reach millions of potential buyers. Our expert team creates compelling campaigns that drive real results.",
      icon: "📱",
      features: ["Custom Audiences", "Retargeting", "Lead Forms"],
    },
    {
      title: "Google Ads",
      description:
        "Capture high-intent buyers actively searching for properties. Our Google Ads strategies put your projects in front of the right people at the right time.",
      icon: "🔍",
      features: ["Search Campaigns", "Display Network", "YouTube Ads"],
    },
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-full text-emerald-700 text-sm font-medium mb-6">
              <Layers className="w-4 h-4" />
              Our Solutions
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Solution we <span className="text-gradient">Provide</span>
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              We offer a full suite of digital marketing and lead-generating
              solutions tailored to elevate your business. From lead generation
              to strategic advertising to end-to-end branding, marketing, and
              digital growth solutions for your business.
            </p>
          </div>
        </AnimatedSection>

        <div className="space-y-8">
          {services.map((service, index) => (
            <AnimatedSection key={index} delay={index * 50}>
              <div
                className={`flex flex-col ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                } gap-8 items-center bg-white rounded-3xl p-6 lg:p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100`}
              >
                {/* Icon/Image Side */}
                <div className="w-full lg:w-1/3 flex justify-center items-center">
                  {service.title === "Targeted Lead Generation" ? (
                    <Image
                      src="/targetted-leads.png"
                      alt="Targeted Lead Generation"
                      width={400}
                      height={400}
                      className="w-full max-w-xs h-auto rounded-xl shadow-lg"
                    />
                  ) : service.title === "Meta Ads (Facebook & Instagram)" ? (
                    <Image
                      src="/meta-ads.png"
                      alt="Meta Ads - Facebook & Instagram"
                      width={400}
                      height={400}
                      className="w-full max-w-xs h-auto rounded-2xl shadow-md"
                    />
                  ) : service.title === "Google Ads" ? (
                    <Image
                      src="/google-ads.png"
                      alt="Google Ads"
                      width={400}
                      height={400}
                      className="w-full max-w-xs h-auto rounded-2xl shadow-md"
                    />
                  ) : (
                    <div className="w-40 h-40 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-3xl flex items-center justify-center text-6xl shadow-inner">
                      {service.icon}
                    </div>
                  )}
                </div>

                {/* Content Side */}
                <div className="w-full lg:w-2/3">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <div className="flex flex-wrap gap-3 mb-6">
                    {service.features.map((feature, i) => (
                      <span
                        key={i}
                        className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full text-sm font-medium"
                      >
                        ✓ {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
