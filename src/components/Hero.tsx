import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";
import { ArrowRight, Heart, Users } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 gradient-hero" />

      {/* Floating badges */}
      <div className="absolute top-28 right-8 md:right-24 animate-float hidden md:block">
        <div className="bg-white/95 rounded-2xl px-4 py-3 shadow-card flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-soft-orange flex items-center justify-center">
            <Heart size={16} className="text-white" />
          </div>
          <div>
            <p className="text-xs font-semibold text-charcoal">108-Day Program</p>
            <p className="text-xs text-muted-foreground">Full Redeemable</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-28 right-12 md:right-32 animate-float hidden md:block" style={{ animationDelay: "1.5s" }}>
        <div className="bg-white/95 rounded-2xl px-4 py-3 shadow-card flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-teal-green flex items-center justify-center">
            <Users size={16} className="text-white" />
          </div>
          <div>
            <p className="text-xs font-semibold text-charcoal">2 Daily Calls</p>
            <p className="text-xs text-muted-foreground">Consistent Support</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl animate-fade-in">
          <span className="inline-flex items-center gap-2 bg-white/20 text-white text-sm font-medium px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-soft-orange animate-pulse" />
            India's Trusted Elderly Care Platform
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            Care, Comfort, and<br />
            <span className="text-soft-orange">Connection</span> for<br />
            the Bedridden
          </h1>

          <p className="text-lg sm:text-xl text-white/85 mb-8 leading-relaxed">
            108-Day Continuous Care & Emotional Support Program — because your loved ones deserve to feel heard, monitored, and never alone.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#register-loved-one"
              className="flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white text-medical-blue font-bold text-base hover:bg-white/95 transition-all shadow-cta group"
            >
              Register a Loved One
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#volunteer"
              className="flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-soft-orange text-white font-bold text-base hover:bg-soft-orange/90 transition-all shadow-orange"
            >
              Become a Caller / Volunteer
            </a>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap gap-8 mt-12">
            {[
              { value: "108", label: "Days of Care" },
              { value: "2x", label: "Daily Calls" },
              { value: "100%", label: "Redeemable" },
            ].map((stat) => (
              <div key={stat.label} className="text-white">
                <p className="text-3xl font-extrabold text-soft-orange">{stat.value}</p>
                <p className="text-sm text-white/75">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 80L60 72C120 64 240 48 360 44C480 40 600 48 720 52C840 56 960 56 1080 48C1200 40 1320 24 1380 16L1440 8V80H0Z" fill="white" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
