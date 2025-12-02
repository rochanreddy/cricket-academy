import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Award, Star, User } from "lucide-react";

const students = [
  {
    id: 1,
    name: "Arjun Sharma",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    achievement: "Selected for State U-16 Team",
    level: "State Level",
    stats: { matches: 45, runs: 1250, wickets: 12 },
  },
  {
    id: 2,
    name: "Priya Patel",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    achievement: "District Best Bowler Award 2023",
    level: "District Level",
    stats: { matches: 32, runs: 450, wickets: 48 },
  },
  {
    id: 3,
    name: "Rohan Mehta",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    achievement: "National U-19 Camp Selection",
    level: "National Level",
    stats: { matches: 68, runs: 2100, wickets: 5 },
  },
  {
    id: 4,
    name: "Kavya Reddy",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    achievement: "State Championship MVP",
    level: "State Level",
    stats: { matches: 52, runs: 890, wickets: 35 },
  },
  {
    id: 5,
    name: "Vikram Singh",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    achievement: "Inter-School Tournament Winner",
    level: "District Level",
    stats: { matches: 28, runs: 780, wickets: 22 },
  },
  {
    id: 6,
    name: "Ananya Iyer",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80",
    achievement: "Best All-Rounder U-14 State",
    level: "State Level",
    stats: { matches: 40, runs: 920, wickets: 28 },
  },
];

const getLevelColor = (level: string) => {
  switch (level) {
    case "National Level":
      return "bg-gold text-charcoal";
    case "State Level":
      return "bg-dark-green text-primary-foreground";
    default:
      return "bg-pitch-brown text-charcoal";
  }
};

const StudentsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(3);

  useEffect(() => {
    const updateCardsToShow = () => {
      if (window.innerWidth < 640) setCardsToShow(1);
      else if (window.innerWidth < 1024) setCardsToShow(2);
      else setCardsToShow(3);
    };

    updateCardsToShow();
    window.addEventListener("resize", updateCardsToShow);
    return () => window.removeEventListener("resize", updateCardsToShow);
  }, []);

  const maxIndex = Math.max(0, students.length - cardsToShow);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  return (
    <section className="section-padding bg-charcoal relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="container-custom relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-gold font-heading font-semibold tracking-wider uppercase text-sm">
            Success Stories
          </span>
          <h2 className="section-title text-primary-foreground mt-2">
            Rising Stars of INSports
          </h2>
          <p className="section-subtitle text-primary-foreground/70">
            Our students, their achievements
          </p>
        </div>

        {/* Carousel */}
        <div className="relative px-12">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * (100 / cardsToShow)}%)` }}
            >
              {students.map((student) => (
                <div
                  key={student.id}
                  className="flex-shrink-0 px-3"
                  style={{ width: `${100 / cardsToShow}%` }}
                >
                  <div className="bg-background rounded-xl overflow-hidden shadow-elevated card-hover group">
                    {/* Player Name Display */}
                    <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-dark-green/20 to-gold/20 flex items-center justify-center">
                      {/* Level Badge */}
                      <span className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-heading font-semibold ${getLevelColor(student.level)}`}>
                        {student.level}
                      </span>

                      {/* Player Name */}
                      <div className="text-center px-4">
                        <h3 className="font-heading font-bold text-3xl md:text-4xl text-charcoal mb-2">
                          {student.name}
                        </h3>
                      </div>

                      {/* Stats Overlay */}
                      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-charcoal/90 via-charcoal/50 to-transparent">
                        <div className="flex justify-around text-primary-foreground text-center">
                          <div>
                            <span className="block font-heading font-bold text-lg">{student.stats.matches}</span>
                            <span className="text-xs text-primary-foreground/70">Matches</span>
                          </div>
                          <div>
                            <span className="block font-heading font-bold text-lg">{student.stats.runs}</span>
                            <span className="text-xs text-primary-foreground/70">Runs</span>
                          </div>
                          <div>
                            <span className="block font-heading font-bold text-lg">{student.stats.wickets}</span>
                            <span className="text-xs text-primary-foreground/70">Wickets</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <div className="flex items-start gap-2">
                        <Award className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-muted-foreground">
                          {student.achievement}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 p-3 rounded-full bg-gold text-charcoal hover:bg-pitch-brown transition-all shadow-gold focus:outline-none focus:ring-2 focus:ring-gold"
            aria-label="Previous students"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 p-3 rounded-full bg-gold text-charcoal hover:bg-pitch-brown transition-all shadow-gold focus:outline-none focus:ring-2 focus:ring-gold"
            aria-label="Next students"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex
                  ? "bg-gold w-6"
                  : "bg-primary-foreground/30 hover:bg-primary-foreground/50"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StudentsCarousel;
