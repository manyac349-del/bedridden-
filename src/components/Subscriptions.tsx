import { Check, Star, X, CreditCard, Smartphone, Building2 } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const plans = [
  {
    name: "30-Day",
    price: "₹2,999",
    amount: 2999,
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
    name: "60-Day",
    price: "₹5,499",
    amount: 5499,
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
    name: "108-Day",
    price: "₹9,999",
    amount: 9999,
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

type PaymentMethod = "upi" | "card" | "netbanking";

interface PaymentModalProps {
  plan: (typeof plans)[0];
  onClose: () => void;
}

const PaymentModal = ({ plan, onClose }: PaymentModalProps) => {
  const [method, setMethod] = useState<PaymentMethod>("upi");
  const [upiId, setUpiId] = useState("");
  const [cardNum, setCardNum] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardName, setCardName] = useState("");
  const [bank, setBank] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setError("Please log in to proceed with payment.");
      setLoading(false);
      return;
    }

    // Record the subscription with pending status
    const { error: insertError } = await supabase.from("subscriptions").insert({
      user_id: user.id,
      plan_name: plan.name,
      amount: plan.amount,
      currency: "INR",
      payment_status: "pending",
      status: "active",
    });

    setLoading(false);
    if (insertError) {
      setError(insertError.message);
    } else {
      setSuccess(true);
    }
  };

  if (success) {
    return (
      <div className="text-center py-6">
        <div className="w-16 h-16 rounded-full bg-teal-green/10 flex items-center justify-center mx-auto mb-4">
          <Check size={32} className="text-teal-green" />
        </div>
        <h3 className="text-xl font-bold text-charcoal mb-2">Payment Initiated!</h3>
        <p className="text-sm text-muted-foreground mb-6">
          Your <strong>{plan.name}</strong> subscription of <strong>{plan.price}</strong> is being processed. You'll receive a confirmation shortly.
        </p>
        <button
          onClick={onClose}
          className="px-6 py-2.5 rounded-xl bg-medical-blue text-white font-bold text-sm hover:bg-medical-blue/90 transition-colors shadow-cta"
        >
          Done
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handlePay} className="space-y-4">
      {/* Plan summary */}
      <div className="bg-section rounded-xl p-4 flex items-center justify-between">
        <div>
          <p className="font-bold text-charcoal text-sm">{plan.name}</p>
          <p className="text-xs text-muted-foreground">{plan.duration} program</p>
        </div>
        <p className="text-2xl font-extrabold text-medical-blue">{plan.price}</p>
      </div>

      {/* Payment method tabs */}
      <div>
        <p className="text-sm font-semibold text-charcoal mb-2">Payment Method</p>
        <div className="grid grid-cols-3 gap-2">
          {[
            { id: "upi" as PaymentMethod, label: "UPI", icon: Smartphone },
            { id: "card" as PaymentMethod, label: "Card", icon: CreditCard },
            { id: "netbanking" as PaymentMethod, label: "Net Banking", icon: Building2 },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setMethod(id)}
              className={`flex flex-col items-center gap-1 py-3 rounded-xl border-2 text-xs font-semibold transition-all ${
                method === id
                  ? "border-medical-blue bg-medical-blue/5 text-medical-blue"
                  : "border-border text-muted-foreground hover:border-medical-blue/50"
              }`}
            >
              <Icon size={18} />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* UPI */}
      {method === "upi" && (
        <div>
          <label className="text-sm font-semibold text-charcoal mb-1.5 block">UPI ID *</label>
          <input
            value={upiId}
            onChange={(e) => setUpiId(e.target.value)}
            required
            placeholder="yourname@upi"
            className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-medical-blue/40 focus:border-medical-blue"
          />
        </div>
      )}

      {/* Card */}
      {method === "card" && (
        <div className="space-y-3">
          <div>
            <label className="text-sm font-semibold text-charcoal mb-1.5 block">Card Number *</label>
            <input
              value={cardNum}
              onChange={(e) => setCardNum(e.target.value.replace(/\D/g, "").slice(0, 16))}
              required
              placeholder="1234 5678 9012 3456"
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-medical-blue/40 focus:border-medical-blue"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-charcoal mb-1.5 block">Cardholder Name *</label>
            <input
              value={cardName}
              onChange={(e) => setCardName(e.target.value)}
              required
              placeholder="Name on card"
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-medical-blue/40 focus:border-medical-blue"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-semibold text-charcoal mb-1.5 block">Expiry *</label>
              <input
                value={cardExpiry}
                onChange={(e) => setCardExpiry(e.target.value)}
                required
                placeholder="MM/YY"
                maxLength={5}
                className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-medical-blue/40 focus:border-medical-blue"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-charcoal mb-1.5 block">CVV *</label>
              <input
                value={cardCvv}
                onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
                required
                placeholder="•••"
                type="password"
                className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-medical-blue/40 focus:border-medical-blue"
              />
            </div>
          </div>
        </div>
      )}

      {/* Net Banking */}
      {method === "netbanking" && (
        <div>
          <label className="text-sm font-semibold text-charcoal mb-1.5 block">Select Bank *</label>
          <select
            value={bank}
            onChange={(e) => setBank(e.target.value)}
            required
            className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-medical-blue/40 focus:border-medical-blue"
          >
            <option value="">Choose your bank</option>
            {["SBI", "HDFC Bank", "ICICI Bank", "Axis Bank", "Kotak Mahindra", "Punjab National Bank", "Bank of Baroda", "Canara Bank"].map(b => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>
      )}

      {error && (
        <div className="p-3 rounded-xl bg-destructive/10 text-destructive text-sm">{error}</div>
      )}

      <p className="text-xs text-muted-foreground text-center">
        🔒 100% secure online payment. No cash or offline options.
      </p>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 rounded-xl bg-medical-blue text-white font-bold text-sm hover:bg-medical-blue/90 transition-colors shadow-cta disabled:opacity-70"
      >
        {loading ? "Processing..." : `Pay ${plan.price} Securely →`}
      </button>
    </form>
  );
};

const Subscriptions = () => {
  const [selectedPlan, setSelectedPlan] = useState<(typeof plans)[0] | null>(null);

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
                onClick={() => setSelectedPlan(plan)}
                className={`w-full py-3 rounded-xl font-bold text-sm transition-all hover:opacity-90 ${plan.btnStyle}`}
              >
                Get Started →
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-muted-foreground mt-8">
          Payments processed securely. Online payments only — UPI, Cards, Net Banking. All plans include full program amount redeemable as per benefit model.
        </p>
      </div>

      {/* Payment Modal */}
      {selectedPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
          <div className="bg-background rounded-3xl border border-border shadow-cta w-full max-w-md p-6 md:p-8 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedPlan(null)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-muted transition-colors text-muted-foreground"
            >
              <X size={18} />
            </button>
            <h2 className="text-xl font-bold text-charcoal mb-1">Complete Payment</h2>
            <p className="text-sm text-muted-foreground mb-6">Choose a payment method to activate your plan.</p>
            <PaymentModal plan={selectedPlan} onClose={() => setSelectedPlan(null)} />
          </div>
        </div>
      )}
    </section>
  );
};

export default Subscriptions;
