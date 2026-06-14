"use client";

import Link from "next/link";
import AnimatedSection from "./AnimatedSection";

interface Testimonial {
  name: string;
  role: string;
  text: string;
  leads: string;
  image: string;
}

const TestimonialCard = ({
  testimonial,
  className = "",
}: {
  testimonial: Testimonial;
  className?: string;
}) => (
  <div
    className={`bg-white/90 backdrop-blur-md rounded-2xl shadow-md hover:shadow-xl p-5 w-[260px] transform-gpu will-change-transform border border-gray-100/80 transition-all duration-300 hover:-translate-y-1 ${className}`}
  >
    <div className="flex items-center gap-3 mb-3">
      <img
        src={testimonial.image}
        alt={testimonial.name}
        className="w-10 h-10 rounded-full object-cover border-2 border-emerald-100 shadow-sm"
      />
      <div>
        <div className="font-semibold text-sm text-gray-900">
          {testimonial.name}
        </div>
      </div>
    </div>
    <div className="flex items-center gap-1.5 text-emerald-600 pt-2 border-t border-gray-100">
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
      <span className="text-xs font-bold">{testimonial.leads}</span>
    </div>
  </div>
);

export default function HeroSection() {
  const leftTestimonials: Testimonial[] = [
    {
      name: "Vipin Sharma",
      role: "Founder At Aarize",
      text: "We've worked with many agencies, but none delivered leads like...",
      leads: "12k Plus Leads",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Shrishram Yadav",
      role: "Founder At Yugenfra",
      text: "DigitalRevon helped us not only run high-performing ad campaigns...",
      leads: "15k Plus Leads",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
    },
    {
      name: "Sunil Bhambani",
      role: "Founder At Realty Canvas",
      text: "We needed leads that convert, not just numbers. DigitalRevon...",
      leads: "7.5k Plus Leads",
      image: "https://randomuser.me/api/portraits/men/52.jpg",
    },
  ];

  const rightTestimonials: Testimonial[] = [
    {
      name: "Tushar Agrawal",
      role: "Founder At Dream Fillers",
      text: "From setting up targeted ads to filtering quality leads, DigitalRevon...",
      leads: "8.5k Plus Leads",
      image: "https://randomuser.me/api/portraits/men/67.jpg",
    },
    {
      name: "Ratnesh Mishra",
      role: "CEO & Founder At Prime Luxuries",
      text: "Thanks to DigitalRevon, our digital ads finally started bringing...",
      leads: "4.3k Plus Leads",
      image: "https://randomuser.me/api/portraits/men/75.jpg",
    },
    {
      name: "Sunita Bishnoi",
      role: "Founder At Let's Movin",
      text: "Thanks to DigitalRevon, our digital ads finally started bringing...",
      leads: "6.5k Plus Leads",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
    },
  ];

  const leftOffsets = ["mt-0", "mt-6", "mt-12"];
  const rightOffsets = ["mt-4", "mt-10", "mt-16"];
  const leftRotations = ["-rotate-2", "rotate-1", "-rotate-1"];
  const rightRotations = ["rotate-2", "-rotate-1", "rotate-1"];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16"
    >
      {/* Background with subtle grid pattern */}
      <div className="absolute inset-0 hero-grid-bg bg-gradient-to-b from-emerald-50/30 via-white to-white opacity-60"></div>

      {/* Radial gradient behind content */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(5,150,105,0.08)_0%,transparent_70%)]"></div>

      {/* Soft gradient overlays */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-emerald-100/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-1/4 w-[400px] h-[400px] bg-emerald-50/40 rounded-full blur-3xl"></div>
      </div>

      {/* LEFT SIDE - Testimonial Cards */}
      <div className="hidden xl:flex flex-col gap-6 items-end absolute left-4 2xl:left-16 top-1/2 -translate-y-1/2 z-20">
        {leftTestimonials.map((testimonial, index) => (
          <AnimatedSection key={index} delay={400 + index * 150}>
            <TestimonialCard
              testimonial={testimonial}
              className={`${leftOffsets[index]} ${leftRotations[index]}`}
            />
          </AnimatedSection>
        ))}
      </div>

      {/* RIGHT SIDE - Testimonial Cards */}
      <div className="hidden xl:flex flex-col gap-6 items-start absolute right-4 2xl:right-16 top-1/2 -translate-y-1/2 z-20">
        {rightTestimonials.map((testimonial, index) => (
          <AnimatedSection key={index} delay={400 + index * 150}>
            <TestimonialCard
              testimonial={testimonial}
              className={`${rightOffsets[index]} ${rightRotations[index]}`}
            />
          </AnimatedSection>
        ))}
      </div>

      {/* CENTER CONTENT */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12 lg:py-20">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-emerald-100 text-emerald-700 text-sm font-medium rounded-full border border-emerald-200">
            India&apos;s Real Estate Marketing Specialist
          </div>

          {/* Main Heading */}
          <AnimatedSection delay={100}>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold leading-tight tracking-tight mb-8 text-center mx-auto">
              <span className="relative inline-block bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 bg-clip-text text-transparent font-heading font-extrabold">
                Boost
                <span className="absolute -top-3 sm:-top-4 left-8 sm:left-10 text-emerald-400 text-sm animate-pulse">
                  ✦
                </span>
              </span>
              <span className="bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 bg-clip-text text-transparent font-heading font-extrabold">
                {" "}Your
              </span>
              <br />
              <span className="text-gray-900 font-heading font-bold mt-2 block">
                Real Estate Success
              </span>
            </h1>
          </AnimatedSection>

          {/* Subtext */}
          <AnimatedSection delay={200}>
            <p className="text-xl text-gray-600 mb-3 max-w-2xl mx-auto leading-relaxed">
              Generate leads, enhance branding, and drive sales effortlessly.
            </p>
            <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed">
              Unlock powerful marketing solutions tailored for you.
            </p>
          </AnimatedSection>

          {/* CTA Buttons */}
          <AnimatedSection delay={300}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
              <Link
                href="/schedule-meeting"
                className="inline-flex items-center px-8 py-4 bg-[#059669] hover:bg-emerald-700 text-white font-semibold rounded-full shadow-xl shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-105 transition-all duration-300"
              >
                Schedule A Meeting
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <a
                href="#services"
                className="inline-flex items-center px-8 py-4 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 ring-2 ring-gray-900/10"
              >
                Explore Services
              </a>
            </div>
          </AnimatedSection>

          {/* Supporting Text */}
          <AnimatedSection delay={400}>
            <p className="text-sm text-gray-500 mb-14">
              Get started today—it&apos;s quick, easy, and hassle-free!
            </p>
          </AnimatedSection>

          {/* Partner Badges */}
          <AnimatedSection delay={500}>
            <div className="flex flex-wrap justify-center items-center gap-5">
              {/* Google Partner */}
              <div className="flex items-center gap-3 w-[250px] px-5 py-4 bg-white/80 backdrop-blur-sm rounded-xl shadow-md border border-gray-100/80 hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer">
                <svg className="w-8 h-8 flex-shrink-0" viewBox="0 0 48 48">
                  <path
                    fill="#FFC107"
                    d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
                  />
                  <path
                    fill="#FF3D00"
                    d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
                  />
                  <path
                    fill="#4CAF50"
                    d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
                  />
                  <path
                    fill="#1976D2"
                    d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"
                  />
                </svg>
                <div className="flex flex-col leading-tight">
                  <span className="text-sm font-semibold text-gray-900">Google Partner</span>
                  <span className="text-xs text-gray-500">Certified Agency</span>
                </div>
              </div>

              {/* Facebook Ads */}
              <div className="flex items-center gap-3 w-[250px] px-5 py-4 bg-white/80 backdrop-blur-sm rounded-xl shadow-md border border-gray-100/80 hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer">
                <svg className="w-8 h-8 flex-shrink-0" viewBox="0 0 48 48">
                  <path
                    fill="#1877F2"
                    d="M24 4C12.954 4 4 12.954 4 24c0 9.983 7.314 18.257 16.875 19.757V29.625h-5.078V24h5.078v-4.29c0-5.016 2.988-7.79 7.554-7.79 2.19 0 4.477.39 4.477.39v4.922h-2.522c-2.484 0-3.259 1.542-3.259 3.123V24h5.547l-.887 5.625h-4.66v14.132C36.686 42.257 44 33.983 44 24c0-11.046-8.954-20-20-20z"
                  />
                  <path
                    fill="#FFFFFF"
                    d="M29.535 29.625L30.422 24h-5.547v-3.645c0-1.581.775-3.123 3.259-3.123h2.522v-4.922s-2.287-.39-4.477-.39c-4.566 0-7.554 2.774-7.554 7.79V24h-5.078v5.625h5.078v14.132a20.116 20.116 0 006.25 0V29.625h4.66z"
                  />
                </svg>
                <div className="flex flex-col leading-tight">
                  <span className="text-sm font-semibold text-gray-900">Facebook Ads</span>
                  <span className="text-xs text-gray-500">Advertising Platform</span>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>

      {/* Scroll indicator removed */}
    </section>
  );
}
