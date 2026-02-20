import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Heart, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-charcoal text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-medical-blue flex items-center justify-center">
                <span className="text-white font-bold text-lg">b</span>
              </div>
              <span className="text-xl font-bold tracking-tight">bedridden</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-sm">
              A compassionate, service-oriented healthcare support program ensuring continuous care, comfort, and connection for patients with limited mobility.
            </p>
            <div className="flex gap-3">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-medical-blue transition-colors"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-sm mb-4 text-white/90 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: "About Us", href: "/#about" },
                { label: "How It Works", href: "/#how-it-works" },
                { label: "Specialities", href: "/#specialities" },
                { label: "Care Plans", href: "/#plans" },
                { label: "Volunteer", href: "/#volunteer" },
                { label: "Careers", href: "/#careers" },
                { label: "Admin Panel", href: "/admin" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-sm mb-4 text-white/90 uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3">
              {[
                { icon: Phone, value: "+91 99999 99999", href: "tel:+919999999999" },
                { icon: Mail, value: "care@bedridden.in", href: "mailto:care@bedridden.in" },
                { icon: MapPin, value: "Bangalore, Karnataka, India", href: "#" },
              ].map(({ icon: Icon, value, href }) => (
                <li key={value}>
                  <a href={href} className="flex items-start gap-2.5 text-sm text-white/60 hover:text-white transition-colors">
                    <Icon size={15} className="shrink-0 mt-0.5" />
                    {value}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} bedridden Healthcare Pvt. Ltd. All rights reserved.
          </p>
          <p className="text-xs text-white/40 flex items-center gap-1">
            Made with <Heart size={11} className="text-soft-orange fill-current" /> for India's elderly
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
