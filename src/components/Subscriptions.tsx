import { Check, Star } from "lucide-react";

const plans = [
  {
    name: "30-Day Plan",
    price: "₹2,999",
    duration: "30 Days",
    popular: false,
    color: "border-border",
    btnStyle: "bg-muted text-medical-blue border border-medical-blue",
    features: [
      "2 daily support calls",
      "Medication reminders",
      "Health monitoring",
      "Family updates",
      "Partial redeemable benefit",
    ],
  },
  {
    name: "60-Day Plan",
    price: "₹5,499",
    duration: "60 Days",
    popular: false,
    color: "border-teal-green",
    btnStyle: "bg-teal-green text-white",
    features: [
      "2 daily support calls",
      "Medication reminders",
      "Health monitoring",
      "Family updates",
      "Enhanced redeemable benefit",
      "Priority matching",
    ],
  },
  {
    name: "108-Day Plan",
    price: "₹9,999",
    duration: "108 Days",
    popular: true,
    color: "border-medical-blue",
    btnStyle: "gradient-cta text-white shadow-cta",
    features: [
      "2 daily support calls",
      "Medication reminders",
      "Health monitoring",
      "Family updates",
      "100% Full redeemable benefit",
      "Priority matching",
      "Doctor consultation access",
      "Emergency escalation",
    ],
  },
];

const Subscriptions = () => {
  return (
    <section id="plans" className="section-padding bg-section">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-sm font-semibold text-teal-green uppercase tracking-wider">Pricing</span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-charcoal mt-2">
            Choose Your <span className="text-medical-blue">Care Plan</span>
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
            All plans include full redeemable benefits — your investment returns as care value.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl bg-background border-2 ${plan.color} p-7 shadow-card flex flex-col ${
                plan.popular ? "scale-105 shadow-cta" : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="flex items-center gap-1 bg-soft-orange text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-orange">
                    <Star size={12} className="fill-current" />
                    Recommended
                  </span>
                </div>
              )}

              <div className="mb-6">
                <p className="text-sm font-semibold text-muted-foreground">{plan.duration}</p>
                <h3 className="text-xl font-bold text-charcoal mt-1">{plan.name}</h3>
                <div className="mt-4">
                  <span className="text-4xl font-extrabold text-medical-blue">{plan.price}</span>
                  <span className="text-muted-foreground text-sm ml-1">/ program</span>
                </div>
              </div>

              <ul className="space-y-3 flex-1 mb-7">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-foreground/80">
                    <Check size={16} className="text-teal-green shrink-0 mt-0.5" />
                    {feat}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-xl font-bold text-sm transition-all hover:opacity-90 ${plan.btnStyle}`}
              >
                Get Started →
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-muted-foreground mt-8">
          Payments processed securely via Razorpay. All plans include full program amount redeemable as per benefit model.
        </p>
      </div>
    </section>
  );
};

export default Subscriptions;
