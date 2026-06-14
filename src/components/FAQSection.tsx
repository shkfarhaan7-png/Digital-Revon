"use client";

import { useState } from "react";
import AnimatedSection from "./AnimatedSection";

interface FAQ {
  question: string;
  answer: string;
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const faqs: FAQ[] = [
    {
      question: "How can DigitalRevon help generate more leads?",
      answer:
        "We use a data-driven approach combining Meta Ads, Google Ads, and SEO strategies specifically optimized for real estate. Our targeted campaigns reach serious property buyers based on location, budget, and buying intent, ensuring you receive high-quality leads that convert.",
    },
    {
      question: "How Can DigitalRevon Enhance Your Website's Visibility?",
      answer:
        "We employ comprehensive SEO strategies including local SEO optimization, content marketing, and technical improvements. This helps your website rank higher in search results for relevant real estate keywords, driving organic traffic and reducing your advertising costs over time.",
    },
    {
      question: "How can I track the success of my campaigns?",
      answer:
        "We provide detailed monthly reports with real-time dashboards showing all key metrics including leads generated, cost per lead, conversion rates, and ROI. You'll have complete transparency into how your marketing budget is performing.",
    },
    {
      question:
        "Can DigitalRevon help with project branding and launch strategies?",
      answer:
        "Absolutely! We offer end-to-end branding services including logo design, visual identity, marketing collateral, and comprehensive launch strategies. We help position your project uniquely in the market and create buzz before and during the launch.",
    },
    {
      question: "What is your pricing structure?",
      answer:
        "Our pricing is customized based on your specific needs, market, and goals. We offer flexible packages starting from lead generation campaigns to full-service marketing retainers. Contact us for a free consultation and custom quote.",
    },
  ];

  return (
    <section id="faqs" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Everything You{" "}
              <span className="text-gradient">Need to Know</span>!
            </h2>
            <p className="text-gray-600">
              At DigitalRevon, we are more than just expert solutions in real
              estate marketing, lead generation, and branding to empower your
              real estate business&apos;s success with confidence for a
              sustainable business growth.
            </p>
          </div>
        </AnimatedSection>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <AnimatedSection key={index} delay={index * 50}>
              <div className="border border-gray-200 rounded-2xl overflow-hidden">
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? -1 : index)
                  }
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </span>
                  <div
                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                      openIndex === index
                        ? "bg-emerald-600 rotate-180"
                        : "bg-emerald-100"
                    }`}
                  >
                    <svg
                      className={`w-5 h-5 ${
                        openIndex === index
                          ? "text-white"
                          : "text-emerald-600"
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? "max-h-96" : "max-h-0"
                  }`}
                >
                  <div className="px-6 pb-5 text-gray-600">{faq.answer}</div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
