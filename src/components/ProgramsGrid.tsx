
const programs = [
  {
    id: 1,
    name: "Beginners Batch",
    description: "Perfect for young cricketers starting their journey. Focus on fundamentals, basic techniques, and love for the game.",
    color: "bg-dark-green",
    features: ["Ages 6-10", "Basic Skills", "Fun Learning"],
  },
  {
    id: 2,
    name: "Advanced Batch",
    description: "Intensive training for serious players. Advanced techniques, match simulations, and competitive preparation.",
    color: "bg-gold",
    features: ["Ages 11-18", "Advanced Skills", "Match Ready"],
  },
  {
    id: 3,
    name: "Weekend Batch",
    description: "Flexible training for students with tight schedules. Quality coaching concentrated over weekends.",
    color: "bg-pitch-brown",
    features: ["Sat & Sun", "All Ages", "Flexible Timing"],
  },
  {
    id: 4,
    name: "Bowling Excellence",
    description: "Specialized program for aspiring bowlers. Master pace, spin, swing, and strategic bowling.",
    color: "bg-dark-green",
    features: ["Pace & Spin", "Video Analysis", "Expert Coaches"],
  },
  {
    id: 5,
    name: "Batting Mastery",
    description: "Dedicated batting program focusing on technique, shot selection, and mental strength.",
    color: "bg-gold",
    features: ["All Shots", "Power Hitting", "1-on-1 Sessions"],
  },
  {
    id: 6,
    name: "Fitness & Conditioning",
    description: "Cricket-specific fitness training to build strength, agility, and endurance for peak performance.",
    color: "bg-pitch-brown",
    features: ["Strength", "Agility", "Injury Prevention"],
  },
];

const ProgramsGrid = () => {
  return (
    <section id="programs" className="section-padding bg-cream relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute -top-32 -right-32 w-64 h-64 bg-gold/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-dark-green/10 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-gold font-heading font-semibold tracking-wider uppercase text-sm">
            What We Offer
          </span>
          <h2 className="section-title text-charcoal mt-2">Training Programs</h2>
          <p className="section-subtitle">
            Designed for every level of talent
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {programs.map((program, index) => {
            return (
              <div
                key={program.id}
                className="bg-background rounded-xl p-6 shadow-card card-hover group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Content */}
                <h3 className="font-heading font-bold text-xl text-charcoal mb-2">
                  {program.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {program.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {program.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-1 bg-muted text-muted-foreground text-xs rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <button className="w-full py-3 border-2 border-charcoal text-charcoal font-heading font-semibold text-sm rounded-lg hover:bg-charcoal hover:text-primary-foreground transition-all uppercase tracking-wider">
                  Learn More
                </button>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Not sure which program is right for you?
          </p>
          <a href="#contact" className="btn-primary-light inline-block">
            Get Free Consultation
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProgramsGrid;
