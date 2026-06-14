"use client";

import AnimatedSection from "./AnimatedSection";

export default function AwardsSection() {
  return (
    <section className="py-20 bg-emerald-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection>
            <div className="relative">
              <div className="bg-emerald-800 rounded-3xl p-8 lg:p-12">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl flex items-center justify-center text-3xl shadow-xl">
                    🏆
                  </div>
                  <div className="text-emerald-100">
                    <p className="text-sm font-medium">EXCELLENCE AWARD 2024</p>
                    <p className="text-xl font-bold text-white">
                      Best Real Estate Marketing Agency
                    </p>
                  </div>
                </div>
                <img
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=500"
                  alt="Award Ceremony"
                  className="w-full h-64 object-cover rounded-2xl"
                  loading="lazy"
                />
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <div className="text-white">
              <p className="text-emerald-300 font-semibold mb-4">
                PROUD MOMENT
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                Awards & Recognitions
              </h2>
              <p className="text-emerald-100 mb-6 text-lg">
                DigitalRevon being hailed as a Best Real Estate Performance
                Marketing Agency in 2024.
              </p>
              <p className="text-emerald-100 mb-8">
                Getting Excellence Architecture Award by Yogendra Aggrwal,
                Honourable Ex. Minister of Higher Education, Minister of Science
                and Technology.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-3 bg-emerald-800/50 rounded-xl px-4 py-3">
                  <span className="text-2xl">🥇</span>
                  <span className="font-medium">Top Agency 2024</span>
                </div>
                <div className="flex items-center gap-3 bg-emerald-800/50 rounded-xl px-4 py-3">
                  <span className="text-2xl">⭐</span>
                  <span className="font-medium">5-Star Rated</span>
                </div>
                <div className="flex items-center gap-3 bg-emerald-800/50 rounded-xl px-4 py-3">
                  <span className="text-2xl">🎖️</span>
                  <span className="font-medium">Certified Partner</span>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
