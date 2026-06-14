"use client";

import AnimatedSection from "./AnimatedSection";

interface Work {
  title: string;
  category: string;
  image: string;
}

export default function Portfolio() {
  const works: Work[] = [
    {
      title: "Luxury Villa Campaign",
      category: "Social Media",
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400",
    },
    {
      title: "Skyline Towers Launch",
      category: "Digital Ads",
      image:
        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=400",
    },
    {
      title: "Green Meadows Branding",
      category: "Brand Identity",
      image:
        "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=400",
    },
    {
      title: "Marina Heights Creative",
      category: "Print & Digital",
      image:
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=400",
    },
    {
      title: "Urban Living Campaign",
      category: "Social Media",
      image:
        "https://images.unsplash.com/photo-1605146769289-440113cc3d00?w=400",
    },
    {
      title: "Paradise Residency",
      category: "Video Production",
      image:
        "https://images.unsplash.com/photo-1600573472591-ee6c563aaec9?w=400",
    },
  ];

  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="text-gradient">Creative Magic</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              At DigitalRevon, we create show-stopping visuals and campaigns
              that captivate audiences, grab attention across every platform and
              drive results in real estate brands.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {works.map((work, index) => (
            <AnimatedSection key={index} delay={index * 100}>
              <div className="group relative rounded-2xl overflow-hidden cursor-pointer">
                <img
                  src={work.image}
                  alt={work.title}
                  className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/90 via-emerald-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-emerald-300 text-sm font-medium">
                    {work.category}
                  </span>
                  <h3 className="text-white font-bold text-xl">{work.title}</h3>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
