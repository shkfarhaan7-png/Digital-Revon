"use client";

import AnimatedSection from "./AnimatedSection";

interface Video {
  title: string;
  subtitle: string;
  thumbnail: string;
}

export default function ClientSuccessStories() {
  const videos: Video[] = [
    {
      title: "Solitaire Group",
      subtitle: "500+ Leads Generated",
      thumbnail:
        "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400",
    },
    {
      title: "Greenfield Developers",
      subtitle: "3X ROI in 60 Days",
      thumbnail:
        "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=400",
    },
    {
      title: "Skyline Properties",
      subtitle: "₹5Cr Sales in 3 Months",
      thumbnail:
        "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400",
    },
    {
      title: "Royal Builders",
      subtitle: "Sold Out in 45 Days",
      thumbnail:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400",
    },
    {
      title: "Urban Nest Realty",
      subtitle: "1000+ Quality Leads",
      thumbnail:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400",
    },
    {
      title: "Prime Estates",
      subtitle: "200% Lead Increase",
      thumbnail:
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=400",
    },
  ];

  return (
    <section id="case-studies" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Client <span className="text-gradient">Success Stories</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our greatest achievement lies in the success of our clients.
              Here&apos;s their journey to explosive growth, increased
              visibility, and a thriving market presence with DigitalRevon.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video, index) => (
            <AnimatedSection key={index} delay={index * 100}>
              <div className="group relative bg-gray-900 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-56 object-cover opacity-80 group-hover:opacity-60 transition-opacity duration-300"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center play-btn shadow-xl group-hover:bg-emerald-500">
                    <svg
                      className="w-6 h-6 text-white ml-1"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <h3 className="text-white font-bold">{video.title}</h3>
                  <p className="text-emerald-400 text-sm">{video.subtitle}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
