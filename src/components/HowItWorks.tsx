import { ClipboardList, UserCheck, Phone, Activity, Gift } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    number: "01",
    title: "Register a Loved One",
    desc: "Family members fill a simple form with patient details, medical condition, and preferred language.",
    color: "bg-medical-blue",
  },
  {
    icon: UserCheck,
    number: "02",
    title: "Assessment & Matching",
    desc: "Our team assesses the patient profile and matches them with a compatible, trained volunteer caller.",
    color: "bg-teal-green",
  },
  {
    icon: Phone,
    number: "03",
    title: "Daily Scheduled Calls",
    desc: "Volunteers make 2 caring calls daily — checking medication, mood, health, and providing companionship.",
    color: "bg-soft-orange",
  },
  {
    icon: Activity,
    number: "04",
    title: "Continuous Monitoring",
    desc: "All calls are logged. Any early warning signs are flagged and families are promptly informed.",
    color: "bg-medical-blue",
  },
  {
    icon: Gift,
    number: "05",
    title: "Redeem Benefits",
    desc: "After the 108-day program, 100% of the program amount is redeemable as per our benefit model.",
    color: "bg-teal-green",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="section-padding bg-section">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-sm font-semibold text-teal-green uppercase tracking-wider">Process</span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-charcoal mt-2">
            How It <span className="text-medical-blue">Works</span>
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
            A simple, structured journey from registration to ongoing support — designed to be effortless for families.
          </p>
        </div>

        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-14 left-0 right-0 h-0.5 bg-gradient-to-r from-medical-blue via-teal-green to-soft-orange opacity-30 mx-36" />

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="flex flex-col items-center text-center group">
                  <div className={`relative w-20 h-20 rounded-2xl ${step.color} flex items-center justify-center mb-4 shadow-card group-hover:scale-105 transition-transform`}>
                    <Icon size={30} className="text-white" />
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-background border-2 border-border text-xs font-bold text-medical-blue flex items-center justify-center">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="font-bold text-charcoal text-sm mb-2">{step.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
