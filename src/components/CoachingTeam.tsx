import { useState } from "react";

const coaches = [
  {
    id: 1,
    name: "Coach Rajesh Kumar",
    role: "Head Coach - Batting",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    credentials: "Level 3 BCCI Certified • Ex-Ranji Player",
    philosophy: "Technique is the foundation, but mindset wins matches.",
    category: "batting",
  },
  {
    id: 2,
    name: "Coach Anita Desai",
    role: "Head Coach - Bowling",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
    credentials: "Level 3 BCCI Certified • Former State Player",
    philosophy: "Every delivery should have a purpose.",
    category: "bowling",
  },
  {
    id: 3,
    name: "Coach Vikram Rao",
    role: "Fitness Director",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    credentials: "Sports Science MSc • ACE Certified",
    philosophy: "Peak fitness is the athlete's invisible armor.",
    category: "fitness",
  },
  {
    id: 4,
    name: "Coach Priya Nair",
    role: "Assistant Coach - Batting",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    credentials: "Level 2 BCCI Certified • Ex-State Player",
    philosophy: "Patience and practice make perfect.",
    category: "batting",
  },
  {
    id: 5,
    name: "Coach Suresh Menon",
    role: "Spin Bowling Specialist",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    credentials: "Level 2 BCCI Certified • 200+ Wickets",
    philosophy: "Spin is an art that rewards the curious mind.",
    category: "bowling",
  },
  {
    id: 6,
    name: "Coach Deepak Sharma",
    role: "Strength & Conditioning",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
    credentials: "NSCA Certified • Cricket-Specific Training",
    philosophy: "Build the body, unleash the athlete.",
    category: "fitness",
  },
];

const categories = [
  { id: "all", label: "All Coaches" },
  { id: "batting", label: "Batting" },
  { id: "bowling", label: "Bowling" },
  { id: "fitness", label: "Fitness" },
];

const CoachingTeam = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredCoaches = activeCategory === "all"
    ? coaches
    : coaches.filter((coach) => coach.category === activeCategory);

  return (
    <section className="section-padding bg-cream relative overflow-hidden">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-gold font-heading font-semibold tracking-wider uppercase text-sm">
            Expert Guidance
          </span>
          <h2 className="section-title text-charcoal mt-2">
            Meet Our Coaching Team
          </h2>
          <p className="section-subtitle">
            Experienced. Certified. Passionate.
          </p>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-5 py-2 rounded-full font-heading font-semibold text-sm transition-all ${
                activeCategory === category.id
                  ? "bg-dark-green text-primary-foreground"
                  : "bg-background text-charcoal border border-charcoal/20 hover:border-dark-green hover:text-dark-green"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Coaches Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredCoaches.map((coach, index) => (
            <div
              key={coach.id}
              className="bg-background rounded-xl overflow-hidden shadow-card card-hover group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Coach Name Display */}
              <div className="relative h-64 overflow-hidden bg-gradient-to-br from-dark-green/20 to-gold/20 flex items-center justify-center">
                {/* Role Badge */}
                <span className="absolute top-4 right-4 px-3 py-1 bg-gold text-charcoal text-xs font-heading font-semibold rounded-full">
                  {coach.category.charAt(0).toUpperCase() + coach.category.slice(1)}
                </span>
                
                {/* Coach Name */}
                <div className="text-center px-4">
                  <h3 className="font-heading font-bold text-2xl md:text-3xl text-charcoal">
                    {coach.name}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-heading font-bold text-xl text-charcoal">
                  {coach.name}
                </h3>
                <p className="text-dark-green font-medium text-sm mb-2">
                  {coach.role}
                </p>
                <p className="text-muted-foreground text-xs mb-3">
                  {coach.credentials}
                </p>
                <p className="text-sm text-charcoal/80 italic border-l-2 border-gold pl-3">
                  "{coach.philosophy}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoachingTeam;
