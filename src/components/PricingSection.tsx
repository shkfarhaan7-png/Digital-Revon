"use client";

import { Check } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

export default function PricingSection() {
  const leftFeatures = [
    "Meta & Google Ads Management",
    "CRM Integration & Setup",
    "Lead Qualification System",
    "Dedicated Account Manager",
  ];

  const rightFeatures = [
    "High-Converting Landing Pages",
    "WhatsApp Automation",
    "Weekly Performance Reports",
    "A/B Testing & Optimization",
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection>
          <div className="text-center mb-12">
            <div className="inline-flex items-center px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-full text-emerald-700 text-sm font-medium mb-6">
              Special Offer
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Simple, Transparent
              <br />
              <span className="text-gradient">Pricing</span>
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              No hidden fees, no long-term contracts. Get everything you need to
              generate quality leads for your real estate business.
            </p>
          </div>
        </AnimatedSection>

        {/* Pricing Card */}
        <AnimatedSection delay={100}>
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl shadow-gray-200/60 overflow-hidden">
              {/* Green Header */}
              <div className="relative bg-emerald-600 px-8 py-10 text-center overflow-hidden">
                {/* Decorative circles */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/30 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-emerald-500/20 rounded-full translate-y-1/2 -translate-x-1/2"></div>
                
                <div className="relative z-10">
                  <div className="inline-flex items-center px-4 py-1.5 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-5">
                    Most Popular
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                    Complete Lead Generation Package
                  </h3>
                  <p className="text-emerald-100 text-base">
                    Everything you need to scale your real estate sales
                  </p>
                </div>
              </div>

              {/* Price Section */}
              <div className="px-8 py-8 text-center border-b border-gray-100">
                <div className="flex items-baseline justify-center">
                  <span className="text-5xl sm:text-6xl font-bold text-gray-900">
                    ₹45,000
                  </span>
                  <span className="text-gray-500 text-xl ml-2">/month</span>
                </div>
                <p className="text-gray-400 text-sm mt-3">
                  Including Ad spend
                </p>
              </div>

              {/* Features Grid */}
              <div className="px-8 py-8">
                <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
                  {/* Left Column */}
                  <div className="space-y-4">
                    {leftFeatures.map((feature, index) => (
                      <AnimatedSection key={index} delay={200 + index * 50}>
                        <div className="flex items-center gap-3">
                          <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <Check className="w-3 h-3 text-emerald-600" strokeWidth={3} />
                          </div>
                          <span className="text-gray-700 text-sm">
                            {feature}
                          </span>
                        </div>
                      </AnimatedSection>
                    ))}
                  </div>

                  {/* Right Column */}
                  <div className="space-y-4">
                    {rightFeatures.map((feature, index) => (
                      <AnimatedSection key={index} delay={200 + index * 50}>
                        <div className="flex items-center gap-3">
                          <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <Check className="w-3 h-3 text-emerald-600" strokeWidth={3} />
                          </div>
                          <span className="text-gray-700 text-sm">
                            {feature}
                          </span>
                        </div>
                      </AnimatedSection>
                    ))}
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <div className="px-8 pb-6">
                <AnimatedSection delay={400}>
                  <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/25 hover:scale-[1.02] active:scale-[0.98]">
                    Get Started Today →
                  </button>
                </AnimatedSection>
              </div>

              {/* Footer Notes */}
              <div className="px-8 pb-8 text-center">
                <p className="text-gray-400 text-sm mb-2">
                  14-day money-back guarantee. Cancel anytime.
                </p>
                <p className="text-gray-400 text-xs">
                  Need a custom solution for your enterprise?{" "}
                  <a
                    href="#contact"
                    className="text-emerald-600 hover:text-emerald-700 font-medium transition-colors"
                  >
                    Contact us for a custom quote
                  </a>
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
