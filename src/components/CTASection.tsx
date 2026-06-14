"use client";

import AnimatedSection from "./AnimatedSection";

export default function CTASection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="relative overflow-hidden">
            {/* CTA Container with curved shape */}
            <div className="relative bg-gradient-to-r from-emerald-800 via-emerald-700 to-emerald-800 rounded-l-[80px] rounded-r-2xl px-8 sm:px-12 lg:px-16 py-10 lg:py-12 mr-0 lg:mr-8">
              {/* Subtle pattern overlay */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-full h-full" style={{
                  backgroundImage: `radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%),
                                    radial-gradient(circle at 80% 50%, rgba(255,255,255,0.05) 0%, transparent 40%)`
                }}></div>
              </div>

              {/* Content */}
              <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-12">
                {/* Left - Text */}
                <div className="text-center lg:text-left">
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
                    Generate{" "}
                    <span className="text-emerald-300">leads</span>, enhance{" "}
                    <span className="text-emerald-300">branding</span>, and drive{" "}
                    <span className="text-emerald-300">sales</span>
                    <br className="hidden sm:block" />
                    <span className="text-white/90"> effortlessly with us</span>
                  </h3>
                </div>

                {/* Right - Button */}
                <div className="flex-shrink-0">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-amber-400 hover:bg-amber-300 text-emerald-900 font-bold text-lg rounded-full shadow-lg shadow-amber-400/30 hover:shadow-amber-400/50 hover:scale-105 transition-all duration-300"
                  >
                    Get Started
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Decorative circles */}
              <div className="absolute -left-10 top-1/2 -translate-y-1/2 w-32 h-32 bg-emerald-600/30 rounded-full blur-2xl"></div>
              <div className="absolute -right-10 top-1/2 -translate-y-1/2 w-24 h-24 bg-emerald-500/20 rounded-full blur-xl"></div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
