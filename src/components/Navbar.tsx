import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#programs", label: "Programs" },
  { href: "#facilities", label: "Facilities" },
  { href: "#achievements", label: "Achievements" },
  { href: "#contact", label: "Contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-charcoal ${
        isScrolled ? "shadow-lg" : ""
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a
            href="#"
            className="flex items-center gap-3 group"
            onClick={handleLinkClick}
          >
            <span className="font-heading font-bold text-xl md:text-2xl text-primary-foreground">
              INSports Cricket Academy
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-heading font-medium text-primary-foreground/80 hover:text-gold transition-colors rounded-lg hover:bg-primary-foreground/5"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="btn-primary py-2 px-6 ml-2 text-sm"
            >
              Enroll Now
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-primary-foreground hover:text-gold transition-colors"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-charcoal/50 backdrop-blur-sm z-40 lg:hidden"
            onClick={handleLinkClick}
          />
        )}

        {/* Mobile Menu Slide Panel */}
        <div
          className={`fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-charcoal z-50 lg:hidden transform transition-transform duration-300 ease-in-out ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col h-full">
            {/* Menu Header */}
            <div className="flex items-center justify-between p-4 border-b border-primary-foreground/10">
              <span className="font-heading font-bold text-xl text-primary-foreground">
                Menu
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 text-primary-foreground hover:text-gold transition-colors"
                aria-label="Close menu"
              >
                <X size={24} />
              </button>
            </div>

            {/* Menu Links */}
            <div className="flex-1 overflow-y-auto py-4">
              <div className="space-y-2 px-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleLinkClick}
                    className="block px-4 py-3 text-base font-heading font-medium text-primary-foreground/80 hover:text-gold hover:bg-primary-foreground/5 rounded-lg transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Menu Footer */}
            <div className="p-4 border-t border-primary-foreground/10">
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="block w-full btn-primary text-center py-3"
              >
                Enroll Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
