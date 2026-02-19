import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Specialities", href: "/#specialities" },
  { label: "Volunteer", href: "/#volunteer" },
  { label: "Plans", href: "/#plans" },
  { label: "Contact", href: "/#contact" },
  { label: "Careers", href: "/#careers" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-medical-blue flex items-center justify-center">
              <span className="text-white font-bold text-lg">b</span>
            </div>
            <span className="text-xl font-bold text-medical-blue tracking-tight">
              bedridden
            </span>
          </Link>

          {/* Desktop nav */}
          {!isAdmin && (
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="px-3 py-2 text-sm font-medium text-foreground/70 hover:text-medical-blue transition-colors rounded-md hover:bg-muted"
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+919999999999"
              className="flex items-center gap-1.5 text-sm font-medium text-teal-green"
            >
              <Phone size={15} />
              <span>+91 99999 99999</span>
            </a>
            <Link
              to="/auth"
              className="px-4 py-2 rounded-lg bg-medical-blue text-white text-sm font-semibold hover:bg-medical-blue/90 transition-colors shadow-cta"
            >
              Login / Register
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 rounded-md text-foreground"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-background border-t border-border px-4 py-3 flex flex-col gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="py-2 text-sm font-medium text-foreground/70 hover:text-medical-blue"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <Link
            to="/auth"
            className="mt-2 w-full text-center px-4 py-2 rounded-lg bg-medical-blue text-white text-sm font-semibold"
            onClick={() => setMenuOpen(false)}
          >
            Login / Register
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
