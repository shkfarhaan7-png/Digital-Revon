"use client";

import AnimatedSection from "./AnimatedSection";

export default function TrustLogos() {
  const logos = [
    "/adanirealty.svg",
    "/bhutani.svg",
    "/danube.svg",
    "/godrej.svg",
    "/herorealty.svg",
    "/hometrust.svg",
    "/m3m.svg",
    "/raymond.svg",
    "/ruparel.svg",
    "/rustomjee.svg",
    "/smartworld.svg",
    "/tibeca.svg",
    "/yugen.svg",
  ];
  const allLogos = [...logos, ...logos]; // duplicate for a seamless loop

  return (
    <section className="relative">
      {/* Top - "Loved and Trusted by" on light background */}
      <div className="bg-white py-8">
        <AnimatedSection>
          <h3 className="text-center text-2xl sm:text-3xl font-bold text-gray-900">
            Loved and Trusted by
          </h3>
        </AnimatedSection>
      </div>

      {/* Dark emerald section with logos */}
      <div className="bg-[#14532d] py-10 overflow-hidden">
        <div className="overflow-hidden w-full">
          <div className="flex flex-nowrap items-center gap-12 animate-scroll whitespace-nowrap w-max hover:pause">
            {allLogos.map((logo, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl px-8 py-5 flex items-center justify-center min-w-[220px] h-[120px] overflow-hidden"
              >
                <img
                  src={logo}
                  alt="client-logo"
                  className="h-24 w-auto object-contain scale-110 contrast-110"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
