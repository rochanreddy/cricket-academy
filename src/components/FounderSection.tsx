import { Award, Target, Users } from "lucide-react";

const FounderSection = () => {
  return (
    <section id="about" className="section-padding bg-cream relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-dark-green/10 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative z-10">
              {/* Circular Frame */}
              <div className="w-56 h-56 md:w-72 md:h-72 mx-auto rounded-full overflow-hidden border-4 border-gold shadow-elevated">
                <img
                  src="/images/Screenshot 2025-12-02 220821.png"
                  alt="Academy Founder"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              {/* Decorative Badge */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-dark-green text-primary-foreground px-6 py-2 rounded-full font-heading font-semibold text-sm shadow-lg">
                Since 2015
              </div>
            </div>
            {/* Background Decorations */}
            <div className="absolute top-4 left-4 w-full h-full rounded-full border-2 border-gold/30 -z-10" />
            <div className="absolute -top-8 -right-8 w-16 h-16">
              <svg viewBox="0 0 100 100" className="w-full h-full text-gold/50">
                <path d="M10 50 L90 50 M50 10 L50 90" stroke="currentColor" strokeWidth="4" />
              </svg>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <div className="mb-6">
              <span className="text-gold font-heading font-semibold tracking-wider uppercase text-sm">
                Meet the Visionary
              </span>
              <h2 className="section-title text-charcoal mt-2">Our Founder</h2>
              <p className="section-subtitle">Vision. Experience. Leadership.</p>
            </div>

            <div className="space-y-4 text-foreground/80 leading-relaxed">
              <p>
                With over two decades of experience in professional cricket and coaching, 
                our founder established INSports Cricket Academy with a singular vision: 
                to create world-class cricketers through scientific training methods and 
                unwavering dedication to excellence.
              </p>
              <p>
                A former state-level cricketer and certified Level-3 coach, they have 
                mentored hundreds of aspiring cricketers, many of whom now represent 
                district, state, and national teams. Their coaching philosophy combines 
                traditional cricketing wisdom with modern sports science, ensuring every 
                student reaches their full potential.
              </p>
              <p>
                "Cricket is not just a sport—it's a discipline that shapes character. 
                At INSports, we don't just train players; we build champions."
              </p>
            </div>

            {/* Stats */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderSection;
