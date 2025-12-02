import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const achievements = [
  {
    id: 1,
    image: "/images/Screenshot 2025-12-02 222405.png",
    caption: "U-14 District Champions 2023",
    category: "Championship",
  },
  {
    id: 2,
    image: "/images/Screenshot 2025-12-02 222638.png",
    caption: "Best Coaching Academy Award 2022",
    category: "Award",
  },
  {
    id: 3,
    image: "/images/Screenshot 2025-12-02 222523.png",
    caption: "State Level Cricket Tournament Winners",
    category: "Championship",
  },
  {
    id: 4,
    image: "/images/Screenshot 2025-12-02 222609.png",
    caption: "Inter-Academy Trophy 2023",
    category: "Trophy",
  },
  {
    id: 5,
    image: "/images/Screenshot 2025-12-02 222638.png",
    caption: "Excellence in Sports Training Certificate",
    category: "Certificate",
  },
  {
    id: 6,
    image: "/images/Screenshot 2025-12-02 222745.png",
    caption: "Outstanding Achievement Award",
    category: "Award",
  },
];

const AchievementsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [slidesToShow, setSlidesToShow] = useState(3);

  useEffect(() => {
    const updateSlidesToShow = () => {
      if (window.innerWidth < 640) setSlidesToShow(1);
      else if (window.innerWidth < 1024) setSlidesToShow(2);
      else setSlidesToShow(3);
    };

    updateSlidesToShow();
    window.addEventListener("resize", updateSlidesToShow);
    return () => window.removeEventListener("resize", updateSlidesToShow);
  }, []);

  const maxIndex = Math.max(0, achievements.length - slidesToShow);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  return (
    <section id="achievements" className="section-padding bg-cream relative overflow-hidden">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-gold font-heading font-semibold tracking-wider uppercase text-sm">
            Our Pride
          </span>
          <h2 className="section-title text-charcoal mt-2">Awards & Achievements</h2>
          <p className="section-subtitle">
            Celebrating victories that define us
          </p>
        </div>

        {/* Carousel */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * (100 / slidesToShow)}%)` }}
            >
              {achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className="flex-shrink-0 px-3"
                  style={{ width: `${100 / slidesToShow}%` }}
                >
                  <div className="group relative overflow-hidden rounded-xl shadow-card card-hover">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={achievement.image}
                        alt={achievement.caption}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                      />
                    </div>
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <span className="inline-block px-3 py-1 bg-gold text-charcoal text-xs font-heading font-semibold rounded-full mb-2">
                        {achievement.category}
                      </span>
                      <h3 className="text-primary-foreground font-heading font-semibold text-lg">
                        {achievement.caption}
                      </h3>
                    </div>
                    {/* Always visible caption on mobile */}
                    <div className="md:hidden absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-charcoal/90 to-transparent">
                      <span className="inline-block px-2 py-0.5 bg-gold text-charcoal text-xs font-heading font-semibold rounded-full mb-1">
                        {achievement.category}
                      </span>
                      <h3 className="text-primary-foreground font-heading font-medium text-sm">
                        {achievement.caption}
                      </h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 p-3 rounded-full bg-dark-green text-primary-foreground hover:bg-gold hover:text-charcoal transition-all shadow-lg focus:outline-none focus:ring-2 focus:ring-gold"
            aria-label="Previous achievements"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 p-3 rounded-full bg-dark-green text-primary-foreground hover:bg-gold hover:text-charcoal transition-all shadow-lg focus:outline-none focus:ring-2 focus:ring-gold"
            aria-label="Next achievements"
          >
            <ChevronRight size={24} />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? "bg-gold w-6"
                    : "bg-charcoal/30 hover:bg-charcoal/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AchievementsCarousel;
