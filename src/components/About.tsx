import { CheckCircle, RefreshCw, Heart } from "lucide-react";

const About = () => {
  const points = [
    "Ensure patients are taking their medication on time",
    "Monitor daily health conditions",
    "Provide emotional support and companionship",
    "Identify early warning signs of health concerns",
  ];

  return (
    <section id="about" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left visual */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-card">
              <div className="gradient-cta p-12 flex flex-col items-center text-center text-white">
                <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mb-6 animate-pulse-ring">
                  <Heart size={36} className="text-white" />
                </div>
                <p className="text-5xl font-extrabold mb-2">108</p>
                <p className="text-xl font-semibold mb-4">Days of Continuous Care</p>
                <p className="text-white/80 text-sm">Our structured program ensures not a single day is missed</p>
              </div>
            </div>

            {/* Feature cards */}
            <div className="grid grid-cols-2 gap-4 mt-4">
              {[
                { icon: "📞", label: "2 Daily Calls", sub: "Morning & Evening" },
                { icon: "💰", label: "Fully Redeemable", sub: "100% Value Back" },
                { icon: "👨‍⚕️", label: "Doctor Backed", sub: "Medical Grade" },
                { icon: "🌐", label: "Multi-Language", sub: "Your Language" },
              ].map((item) => (
                <div key={item.label} className="bg-muted rounded-2xl p-4 shadow-card">
                  <span className="text-2xl">{item.icon}</span>
                  <p className="font-semibold text-sm mt-1 text-charcoal">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.sub}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right content */}
          <div>
            <span className="text-sm font-semibold text-teal-green uppercase tracking-wider">About Us</span>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-charcoal mt-2 mb-6 leading-tight">
              What is <span className="text-medical-blue">bedridden</span>?
            </h2>
            <p className="text-foreground/70 text-base leading-relaxed mb-6">
              bedridden is a compassionate, service-oriented healthcare support program designed to ensure continuous care, comfort, and safety for patients with limited mobility or ongoing medical conditions.
            </p>
            <p className="text-foreground/70 text-base leading-relaxed mb-6">
              Our structured <span className="font-semibold text-medical-blue">108-day Care Support Program</span> focuses on consistent monitoring and emotional reassurance. We conduct two daily follow-up calls to:
            </p>

            <ul className="space-y-3 mb-8">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-teal-green shrink-0 mt-0.5" />
                  <span className="text-foreground/80 text-sm">{point}</span>
                </li>
              ))}
            </ul>

            <div className="flex items-start gap-4 p-5 bg-muted rounded-2xl border-l-4 border-soft-orange">
              <RefreshCw size={24} className="text-soft-orange shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-charcoal text-sm">Full Redeemable Benefit Model</p>
                <p className="text-sm text-muted-foreground mt-1">
                  The entire program amount paid by the patient is redeemable — making this not just a service, but a value-backed healthcare support system.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
