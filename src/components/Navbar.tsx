import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Menu, X, User, LogOut, Shield } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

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
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");
  const { user, loading, isUserAuthenticated, isAdminAuthenticated, signOut, adminSignOut } = useAuth();

  const handleUserSignOut = async () => {
    await signOut();
    window.location.href = "/";
  };

  const handleAdminSignOut = async () => {
    await adminSignOut();
    window.location.href = "/";
  };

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

          {/* CTA - Shows different options based on auth state */}
          <div className="hidden md:flex items-center gap-3">
            {/* Admin is logged in - show admin options */}
            {isAdminAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                  className="w-9 h-9 rounded-full bg-charcoal flex items-center justify-center text-white hover:bg-charcoal/90 transition-colors"
                >
                  <Shield size={18} />
                </button>
                {profileMenuOpen && (
                  <div className="absolute right-0 mt-2 w-40 bg-background border border-border rounded-lg shadow-lg py-1">
                    <div className="px-4 py-2 border-b border-border">
                      <p className="text-sm font-medium truncate">Admin</p>
                      <p className="text-xs text-muted-foreground truncate">Admin Panel</p>
                    </div>
                    <Link
                      to="/admin"
                      className="w-full px-4 py-2 text-left text-sm text-medical-blue hover:bg-muted flex items-center gap-2"
                    >
                      Dashboard
                    </Link>
                    <button
                      onClick={handleAdminSignOut}
                      className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-muted flex items-center gap-2"
                    >
                      <LogOut size={14} />
                      Admin Logout
                    </button>
                  </div>
                )}
              </div>
            ) : !loading && user ? (
              /* Regular user is logged in - show user options */
              <div className="relative">
                <button
                  onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                  className="w-9 h-9 rounded-full bg-medical-blue flex items-center justify-center text-white hover:bg-medical-blue/90 transition-colors"
                >
                  <User size={18} />
                </button>
                {profileMenuOpen && (
                  <div className="absolute right-0 mt-2 w-40 bg-background border border-border rounded-lg shadow-lg py-1">
                    <div className="px-4 py-2 border-b border-border">
                      <p className="text-sm font-medium truncate">{user.email}</p>
                    </div>
                    <button
                      onClick={handleUserSignOut}
                      className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-muted flex items-center gap-2"
                    >
                      <LogOut size={14} />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : !loading && !isAdmin ? (
              /* Not logged in - show login button */
              <Link
                to="/auth"
                className="px-4 py-2 rounded-lg bg-medical-blue text-white text-sm font-semibold hover:bg-medical-blue/90 transition-colors shadow-cta"
              >
                Login / Sign In
              </Link>
            ) : null}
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
          
          {/* Show auth options in mobile menu */}
          {isAdminAuthenticated ? (
            <button
              onClick={handleAdminSignOut}
              className="mt-2 w-full text-center px-4 py-2 rounded-lg bg-charcoal text-white text-sm font-semibold"
            >
              Admin Logout
            </button>
          ) : !loading && user ? (
            <button
              onClick={handleUserSignOut}
              className="mt-2 w-full text-center px-4 py-2 rounded-lg bg-red-600 text-white text-sm font-semibold"
            >
              Sign Out
            </button>
          ) : !loading && !isAdmin && (
            <Link
              to="/auth"
              className="mt-2 w-full text-center px-4 py-2 rounded-lg bg-medical-blue text-white text-sm font-semibold"
              onClick={() => setMenuOpen(false)}
            >
              Login / Sign In
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
