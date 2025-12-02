import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";

const facilities = [
  "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&q=80",
  "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&q=80",
  "https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=800&q=80",
  "https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?w=800&q=80",
];

const features = [
  "Premium turf & matting wickets",
  "Automated bowling machines",
  "Indoor practice nets (6 lanes)",
  "Modern fitness zone",
  "Video analysis lab",
  "Performance tracking tech",
  "Recovery & physio area",
  "Players lounge & amenities",
];

const FacilitiesSection = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextImage = useCallback(() => {
    setCurrentImage((prev) => (prev + 1) % facilities.length);
  }, []);

  const prevImage = useCallback(() => {
    setCurrentImage((prev) => (prev - 1 + facilities.length) % facilities.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextImage, 4000);
    return () => clearInterval(interval);
  }, [isPaused, nextImage]);

  return (
    <section id="facilities" className="section-padding bg-dark-green relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(45deg, white 25%, transparent 25%), linear-gradient(-45deg, white 25%, transparent 25%), linear-gradient(45deg, transparent 75%, white 75%), linear-gradient(-45deg, transparent 75%, white 75%)`,
            backgroundSize: "20px 20px",
            backgroundPosition: "0 0, 0 10px, 10px -10px, -10px 0px",
          }}
        />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <div>
            <span className="text-gold font-heading font-semibold tracking-wider uppercase text-sm">
              Train Like Pros
            </span>
            <h2 className="section-title text-primary-foreground mt-2">
              World-Class Facilities
            </h2>
            <p className="section-subtitle text-primary-foreground/70 mb-8">
              State-of-the-art infrastructure designed for serious cricketers
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <div
                  key={feature}
                  className="flex items-center gap-3 animate-fade-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-6 h-6 rounded-full bg-gold flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-charcoal" />
                  </div>
                  <span className="text-primary-foreground/90 text-sm">{feature}</span>
                </div>
              ))}
            </div>

            <a href="#contact" className="btn-primary inline-block">
              Book a Facility Tour
            </a>
          </div>

          {/* Right: Image Carousel */}
          <div
            className="relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
          >
            <div className="relative rounded-xl overflow-hidden shadow-elevated">
              {/* Main Image */}
              <div className="aspect-[4/3] relative">
                {facilities.map((img, index) => (
                  <img
                    key={img}
                    src={img}
                    alt={`Facility ${index + 1}`}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                      index === currentImage ? "opacity-100" : "opacity-0"
                    }`}
                    loading="lazy"
                  />
                ))}
              </div>

              {/* Navigation */}
              <button
                onClick={prevImage}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-charcoal/50 backdrop-blur-sm text-primary-foreground hover:bg-charcoal transition-colors focus:outline-none focus:ring-2 focus:ring-gold"
                aria-label="Previous image"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-charcoal/50 backdrop-blur-sm text-primary-foreground hover:bg-charcoal transition-colors focus:outline-none focus:ring-2 focus:ring-gold"
                aria-label="Next image"
              >
                <ChevronRight size={20} />
              </button>

              {/* Dots */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                {facilities.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImage(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentImage
                        ? "bg-gold w-6"
                        : "bg-primary-foreground/50 hover:bg-primary-foreground/70"
                    }`}
                    aria-label={`Go to image ${index + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Decorative Frame */}
            <div className="absolute -bottom-4 -right-4 w-full h-full rounded-xl border-2 border-gold/30 -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FacilitiesSection;
