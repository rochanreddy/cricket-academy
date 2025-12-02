import { useState } from "react";
import { Phone, Mail, MapPin, Send, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast({
      title: "Message Sent Successfully!",
      description: "We'll get back to you within 24 hours.",
    });

    setFormData({ name: "", phone: "", email: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=1920&q=80"
          alt="Cricket ground"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/85 backdrop-blur-sm" />
      </div>

      <div className="container-custom relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-gold font-heading font-semibold tracking-wider uppercase text-sm">
            Get in Touch
          </span>
          <h2 className="section-title text-primary-foreground mt-2">
            Start Your Cricket Journey
          </h2>
          <p className="section-subtitle text-primary-foreground/70">
            We're here to help you begin your cricket journey
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Form */}
          <div className="bg-background/10 backdrop-blur-md rounded-xl p-6 md:p-8 border border-primary-foreground/10">
            <h3 className="font-heading font-bold text-xl text-primary-foreground mb-6">
              Send Us a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-primary-foreground/80 mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-background/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition-all"
                  placeholder="Enter your name"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-primary-foreground/80 mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-background/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition-all"
                    placeholder="097033 66344"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-primary-foreground/80 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-background/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition-all"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-primary-foreground/80 mb-1.5">
                  Your Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-background/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition-all resize-none"
                  placeholder="Tell us about your child's age, experience level, and goals..."
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  "Sending..."
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col justify-between">
            {/* Quick Actions */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              <a
                href="https://wa.me/919703366344"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 bg-green-600 hover:bg-green-700 rounded-xl transition-colors group"
              >
                <div className="w-12 h-12 bg-primary-foreground/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <span className="block font-heading font-semibold text-primary-foreground">WhatsApp</span>
                  <span className="text-sm text-primary-foreground/70">Quick Response</span>
                </div>
              </a>
              <a
                href="tel:09703366344"
                className="flex items-center gap-4 p-5 bg-dark-green hover:bg-dark-green/90 rounded-xl transition-colors group"
              >
                <div className="w-12 h-12 bg-primary-foreground/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <span className="block font-heading font-semibold text-primary-foreground">Call Now</span>
                  <span className="text-sm text-primary-foreground/70">097033 66344</span>
                </div>
              </a>
            </div>

            {/* Contact Details */}
            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <span className="block font-heading font-semibold text-primary-foreground">Academy Address</span>
                  <p className="text-primary-foreground/70 text-sm">
                    Road No. 10, Income Tax Colony,<br />
                    Singada Kunta, Banjara Hills,<br />
                    Hyderabad, Telangana 500034
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <span className="block font-heading font-semibold text-primary-foreground">Phone</span>
                  <a href="tel:09703366344" className="text-gold hover:underline text-sm">
                    097033 66344
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <span className="block font-heading font-semibold text-primary-foreground">Operating Hours</span>
                  <p className="text-primary-foreground/70 text-sm">
                    Opens 6:00 AM<br />
                    Closes 8:30 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="rounded-xl overflow-hidden h-48 bg-charcoal/50 flex items-center justify-center border border-primary-foreground/10">
              <div className="text-center">
                <MapPin className="w-8 h-8 text-gold mx-auto mb-2" />
                <p className="text-primary-foreground/70 text-sm">Google Maps Embed</p>
                <a
                  href="https://www.google.com/maps/place/Insports+Cricket+Academy/@17.4137439,78.2329924,11.62z/data=!4m10!1m2!2m1!1sinsports!3m6!1s0x3bcb9741fe307991:0xccdff3cef2140fcf!8m2!3d17.415002!4d78.4328633!15sCghpbnNwb3J0c1oKIghpbnNwb3J0c5IBDGNyaWNrZXRfY2x1YpoBI0NoWkRTVWhOTUc5blMwVkpRMEZuU1VSU2VrcG1kazFSRUFF4AEA-gEECAAQGA!16s%2Fg%2F11c2j8xbmp?entry=ttu&g_ep=EgoyMDI1MTEyMy4xIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold text-sm hover:underline"
                >
                  Get Directions →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
