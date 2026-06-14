"use client";

import { Building, BadgeCheck, BarChart, Settings, Headphones, ShieldCheck } from "lucide-react";
import Image from "next/image";
import AnimatedSection from "./AnimatedSection";

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export default function WhyChooseUs() {
  const features: Feature[] = [
    {
      icon: <Building className="w-6 h-6 text-emerald-600" />,
      title: "Real Estate Expertise",
      description:
        "Specialized exclusively in real estate marketing with deep industry knowledge and proven strategies.",
    },
    {
      icon: <BadgeCheck className="w-6 h-6 text-emerald-600" />,
      title: "Proven Results",
      description:
        "Track record of generating thousands of qualified leads and helping clients achieve their sales targets.",
    },
    {
      icon: <BarChart className="w-6 h-6 text-emerald-600" />,
      title: "Data-Driven Strategy",
      description:
        "Every decision backed by data analytics, A/B testing, and continuous performance optimization.",
    },
    {
      icon: <Settings className="w-6 h-6 text-emerald-600" />,
      title: "Automation Systems",
      description:
        "Advanced automation for lead nurturing, follow-ups, and sales pipeline management.",
    },
    {
      icon: <Headphones className="w-6 h-6 text-emerald-600" />,
      title: "Dedicated Support",
      description:
        "Personal account manager and support to ensure smooth campaign execution.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
      title: "Transparent Reporting",
      description:
        "Real-time dashboards and detailed reports so you always know how your campaigns perform.",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection>
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-full text-emerald-700 text-sm font-medium mb-6">
              Why Choose Us
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              The Right Partner for
              <br />
              <span className="text-gradient">Real Estate Growth</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We combine deep real estate expertise with cutting-edge digital
              marketing to deliver leads that actually convert into sales.
            </p>
          </div>
        </AnimatedSection>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side - Big Card */}
          <AnimatedSection delay={100}>
            <div className="relative w-full max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/night.png"
                alt="Hero"
                width={1200}
                height={500}
                className="w-full h-[400px] object-cover"
              />
            </div>
          </AnimatedSection>

          {/* Right Side - Feature Cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <AnimatedSection key={index} delay={200 + index * 100}>
                <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm transition-all duration-300 ease-out hover:shadow-lg hover:shadow-emerald-500/5 hover:-translate-y-1 hover:border-emerald-200 group h-full">
                  <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-110">
                    {feature.icon}
                  </div>
                  <h3 className="text-base font-bold text-gray-900 mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
