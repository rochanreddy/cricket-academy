import { Trophy, Target, Building, Users, Medal, Award } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const milestones = [
  {
    year: "2015",
    title: "Academy Founded",
    description: "INSports Cricket Academy opens its doors with 15 students and a vision to create champions.",
    icon: Building,
  },
  {
    year: "2017",
    title: "First District Championship Win",
    description: "Our U-14 team clinches the district championship, marking our first major victory.",
    icon: Trophy,
  },
  {
    year: "2019",
    title: "Indoor Training Center Launched",
    description: "State-of-the-art indoor facility with bowling machines and video analysis systems.",
    icon: Target,
  },
  {
    year: "2021",
    title: "15 State Team Selections",
    description: "A record year with 15 students selected for various state-level teams.",
    icon: Users,
  },
  {
    year: "2023",
    title: "Bowling Labs Expansion",
    description: "Advanced bowling analysis lab added with high-speed cameras and AI-powered feedback.",
    icon: Medal,
  },
  {
    year: "2024",
    title: "State U-16 Champions",
    description: "Our U-16 squad wins the state championship with an unbeaten run.",
    icon: Award,
  },
];

const TimelineSection = () => {
  const [visibleItems, setVisibleItems] = useState<number[]>([]);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute("data-index") || "0");
            setVisibleItems((prev) => [...new Set([...prev, index])]);
          }
        });
      },
      { threshold: 0.3 }
    );

    const items = timelineRef.current?.querySelectorAll(".timeline-item");
    items?.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="legacy" className="section-padding bg-dark-green relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container-custom relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-gold font-heading font-semibold tracking-wider uppercase text-sm">
            Our Journey
          </span>
          <h2 className="section-title text-primary-foreground mt-2">The INSports Legacy</h2>
          <p className="section-subtitle text-primary-foreground/70">
            A journey built on passion and performance
          </p>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gold/30 md:-translate-x-px" />

          {milestones.map((milestone, index) => {
            const Icon = milestone.icon;
            const isVisible = visibleItems.includes(index);
            const isEven = index % 2 === 0;

            return (
              <div
                key={milestone.year}
                data-index={index}
                className={`timeline-item relative flex items-center mb-12 last:mb-0 ${
                  isVisible ? "opacity-100" : "opacity-0"
                } transition-opacity duration-700`}
              >
                {/* Desktop: Alternating Layout */}
                <div className={`hidden md:flex w-full items-center ${isEven ? "flex-row" : "flex-row-reverse"}`}>
                  {/* Content */}
                  <div className={`w-5/12 ${isEven ? "pr-12 text-right" : "pl-12 text-left"}`}>
                    <div
                      className={`bg-charcoal/50 backdrop-blur-sm p-6 rounded-lg border border-gold/20 card-hover ${
                        isVisible ? (isEven ? "animate-slide-in-left" : "animate-slide-in-right") : ""
                      }`}
                    >
                      <span className="text-gold font-heading font-bold text-2xl">{milestone.year}</span>
                      <h3 className="font-heading font-semibold text-xl text-primary-foreground mt-2">
                        {milestone.title}
                      </h3>
                      <p className="text-primary-foreground/70 mt-2 text-sm">
                        {milestone.description}
                      </p>
                    </div>
                  </div>

                  {/* Center Icon */}
                  <div className="w-2/12 flex justify-center">
                    <div className={`w-12 h-12 rounded-full bg-gold flex items-center justify-center shadow-gold ${
                      isVisible ? "animate-scale-in" : ""
                    }`}>
                      <Icon className="w-6 h-6 text-charcoal" />
                    </div>
                  </div>

                  {/* Empty Space */}
                  <div className="w-5/12" />
                </div>

                {/* Mobile Layout */}
                <div className="md:hidden flex items-start">
                  {/* Icon */}
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gold flex items-center justify-center shadow-gold z-10">
                    <Icon className="w-4 h-4 text-charcoal" />
                  </div>

                  {/* Content */}
                  <div className="ml-6 flex-1">
                    <div className={`bg-charcoal/50 backdrop-blur-sm p-4 rounded-lg border border-gold/20 ${
                      isVisible ? "animate-fade-up" : ""
                    }`}>
                      <span className="text-gold font-heading font-bold text-xl">{milestone.year}</span>
                      <h3 className="font-heading font-semibold text-lg text-primary-foreground mt-1">
                        {milestone.title}
                      </h3>
                      <p className="text-primary-foreground/70 mt-2 text-sm">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
