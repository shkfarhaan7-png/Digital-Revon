"use client";

import { Target, Users, Settings, Rocket, Zap, MessageSquare } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

interface ProcessStep {
  step: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export default function ProcessSection() {
  const steps: ProcessStep[] = [
    {
      step: "01",
      title: "Project & Goal Alignment",
      description:
        "We start by understanding your project, target audience, and sales goals to create a customized strategy.",
      icon: <Target className="w-6 h-6 text-emerald-600" />,
    },
    {
      step: "02",
      title: "Audience Research",
      description:
        "Deep dive into buyer personas, market segments, and competitor analysis to identify your ideal customers.",
      icon: <Users className="w-6 h-6 text-emerald-600" />,
    },
    {
      step: "03",
      title: "Campaign Setup",
      description:
        "Build high-converting ad creatives, landing pages, and tracking systems tailored for real estate.",
      icon: <Settings className="w-6 h-6 text-emerald-600" />,
    },
    {
      step: "04",
      title: "Launch & Optimize",
      description:
        "Deploy campaigns across Meta & Google, continuously optimizing for better performance and lower cost.",
      icon: <Rocket className="w-6 h-6 text-emerald-600" />,
    },
    {
      step: "05",
      title: "Automation Integration",
      description:
        "Set up CRM, WhatsApp automation, and lead nurturing sequences for instant follow-ups.",
      icon: <Zap className="w-6 h-6 text-emerald-600" />,
    },
    {
      step: "06",
      title: "Lead Delivery",
      description:
        "Deliver qualified, verified leads directly to your sales team with all the information they need.",
      icon: <MessageSquare className="w-6 h-6 text-emerald-600" />,
    },
  ];

  return (
    <section id="process" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection>
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-full text-emerald-700 text-sm font-medium mb-6">
              Our Process
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              How We Generate
              <br />
              <span className="text-gradient">Highly Qualified Leads</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our proven 6-step process ensures consistent, high-quality lead
              generation for your real estate business.
            </p>
          </div>
        </AnimatedSection>

        {/* Process Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <AnimatedSection key={index} delay={index * 100}>
              <div className="relative bg-gradient-to-br from-gray-50 to-white border border-gray-100 rounded-2xl p-6 transition-all duration-300 ease-out hover:shadow-xl hover:shadow-emerald-500/10 hover:-translate-y-1 hover:border-emerald-200 group h-full">
                {/* Step Number Badge */}
                <div className="absolute top-4 right-4">
                  <div className="w-10 h-10 bg-emerald-600 text-white rounded-xl flex items-center justify-center text-sm font-bold shadow-lg shadow-emerald-500/30">
                    {step.step}
                  </div>
                </div>

                {/* Icon */}
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110">
                  {step.icon}
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-2 pr-12">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
