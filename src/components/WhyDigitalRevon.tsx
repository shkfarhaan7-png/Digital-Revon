"use client";

import { useRef, useState, useEffect } from "react";
import { Target, Users, Rocket, TrendingUp } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

interface Stat {
  value: number;
  suffix: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
}

function CountUp({
  end,
  suffix,
  duration = 2000,
  startOnView = true,
}: {
  end: number;
  suffix: string;
  duration?: number;
  startOnView?: boolean;
}) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!startOnView) {
      animateCount();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
          animateCount();
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasStarted, startOnView]);

  const animateCount = () => {
    const startTime = performance.now();
    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * end));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  };

  const formattedCount = count.toLocaleString("en-IN");

  return (
    <span ref={ref}>
      {formattedCount}
      {suffix}
    </span>
  );
}

export default function WhyDigitalRevon() {
  const stats: Stat[] = [
    {
      value: 45000,
      suffix: "+",
      title: "Leads Generated",
      subtitle: "High-quality leads delivered",
      icon: <Target className="w-7 h-7 text-emerald-600" />,
    },
    {
      value: 400,
      suffix: "+",
      title: "Channel Partners",
      subtitle: "Active real estate partners",
      icon: <Users className="w-7 h-7 text-emerald-600" />,
    },
    {
      value: 7000,
      suffix: "+",
      title: "Campaigns Executed",
      subtitle: "Successful ad campaigns",
      icon: <Rocket className="w-7 h-7 text-emerald-600" />,
    },
    {
      value: 69,
      suffix: "%+",
      title: "Qualified Leads",
      subtitle: "Average qualification rate",
      icon: <TrendingUp className="w-7 h-7 text-emerald-600" />,
    },
  ];

  return (
    <section id="why-us" className="pt-24 pb-20 bg-[#F9FAFB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-full text-emerald-700 text-sm font-medium mb-6">
              <TrendingUp className="w-4 h-4" />
              Our Impact
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Numbers That Speak
              <br />
              <span className="text-gradient">For Themselves</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We have helped hundreds of real estate businesses scale their lead
              generation with proven, data-driven strategies.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <AnimatedSection key={index} delay={index * 150}>
              <div className="bg-gradient-to-br from-emerald-50 to-white border border-emerald-100 rounded-2xl p-8 text-center transition-all duration-300 ease-out hover:shadow-xl hover:shadow-emerald-500/10 hover:scale-105 hover:border-emerald-300 cursor-pointer group">
                <div className="w-14 h-14 mx-auto mb-4 bg-emerald-100 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  {stat.icon}
                </div>
                <div className="text-4xl font-extrabold text-emerald-600 mb-1 tracking-tight">
                  <CountUp end={stat.value} suffix={stat.suffix} duration={2500} />
                </div>
                <div className="text-gray-900 font-semibold text-lg mb-1">
                  {stat.title}
                </div>
                <div className="text-gray-500 text-sm">
                  {stat.subtitle}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={600}>
          <div className="mt-8 bg-emerald-600 rounded-2xl py-6 px-8 text-center">
            <p className="text-white text-lg font-medium">
              More leads. More conversions. More revenue.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
