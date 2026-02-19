import { useState } from "react";
import { CheckCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const LANGUAGES = ["Hindi", "English", "Tamil", "Telugu", "Kannada", "Malayalam", "Marathi", "Bengali", "Gujarati"];
const TIMINGS = ["Morning (7am–10am)", "Afternoon (12pm–3pm)", "Evening (5pm–8pm)", "Night (8pm–10pm)"];

const FamilyRegistrationForm = () => {
  const [form, setForm] = useState({
    patientName: "",
    age: "",
    medicalCondition: "",
    language: "",
    callTiming: "",
    familyEmail: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { data: { user } } = await supabase.auth.getUser();

    const { error: insertError } = await supabase
      .from("patient_registrations")
      .insert({
        user_id: user?.id ?? null,
        patient_name: form.patientName,
        age: parseInt(form.age),
        medical_condition: form.medicalCondition,
        language: form.language,
        call_timing: form.callTiming,
        family_email: form.familyEmail,
        status: "pending",
      });

    setLoading(false);
    if (insertError) {
      setError(insertError.message);
    } else {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-12">
        <CheckCircle size={56} className="text-teal-green mx-auto mb-4" />
        <h3 className="text-xl font-bold text-charcoal mb-2">Registration Successful!</h3>
        <p className="text-muted-foreground text-sm">
          A confirmation email will be sent to <strong>{form.familyEmail}</strong>. Our team will contact you within 24 hours.
        </p>
        <button
          className="mt-6 px-6 py-2 rounded-lg bg-medical-blue text-white text-sm font-semibold hover:bg-medical-blue/90 transition-colors"
          onClick={() => { setSubmitted(false); setForm({ patientName: "", age: "", medicalCondition: "", language: "", callTiming: "", familyEmail: "" }); }}
        >
          Register Another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="p-3 rounded-xl bg-destructive/10 text-destructive text-sm">{error}</div>
      )}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-semibold text-charcoal mb-1.5 block">Patient Name *</label>
          <input name="patientName" value={form.patientName} onChange={handleChange} required placeholder="Full name of patient"
            className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-medical-blue/40 focus:border-medical-blue" />
        </div>
        <div>
          <label className="text-sm font-semibold text-charcoal mb-1.5 block">Age *</label>
          <input name="age" type="number" value={form.age} onChange={handleChange} required placeholder="Age in years" min={1} max={120}
            className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-medical-blue/40 focus:border-medical-blue" />
        </div>
      </div>

      <div>
        <label className="text-sm font-semibold text-charcoal mb-1.5 block">Medical Condition *</label>
        <textarea name="medicalCondition" value={form.medicalCondition} onChange={handleChange} required
          placeholder="Describe the medical condition (e.g., post-surgery recovery, diabetes, bedridden due to stroke)" rows={3}
          className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-medical-blue/40 focus:border-medical-blue resize-none" />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-semibold text-charcoal mb-1.5 block">Preferred Language *</label>
          <select name="language" value={form.language} onChange={handleChange} required
            className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-medical-blue/40 focus:border-medical-blue">
            <option value="">Select language</option>
            {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
        <div>
          <label className="text-sm font-semibold text-charcoal mb-1.5 block">Preferred Call Timing *</label>
          <select name="callTiming" value={form.callTiming} onChange={handleChange} required
            className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-medical-blue/40 focus:border-medical-blue">
            <option value="">Select timing</option>
            {TIMINGS.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className="text-sm font-semibold text-charcoal mb-1.5 block">Family Email *</label>
        <input name="familyEmail" type="email" value={form.familyEmail} onChange={handleChange} required placeholder="your@email.com"
          className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-medical-blue/40 focus:border-medical-blue" />
      </div>

      <button type="submit" disabled={loading}
        className="w-full py-3 rounded-xl bg-medical-blue text-white font-bold text-sm hover:bg-medical-blue/90 transition-colors shadow-cta disabled:opacity-70">
        {loading ? "Submitting..." : "Register Loved One →"}
      </button>
      <p className="text-xs text-center text-muted-foreground">A confirmation email will be sent to the registered email address.</p>
    </form>
  );
};

const AVAIL_OPTIONS = ["Weekdays Morning", "Weekdays Evening", "Weekends Morning", "Weekends Evening", "Flexible"];

const VolunteerForm = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", languages: [] as string[], availability: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const toggleLanguage = (lang: string) => {
    setForm(prev => ({
      ...prev,
      languages: prev.languages.includes(lang)
        ? prev.languages.filter(l => l !== lang)
        : [...prev.languages, lang],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.languages.length === 0) { setError("Please select at least one language."); return; }
    setLoading(true);
    setError("");

    const { data: { user } } = await supabase.auth.getUser();

    const { error: insertError } = await supabase
      .from("volunteers")
      .insert({
        user_id: user?.id ?? null,
        name: form.name,
        email: form.email,
        phone: form.phone,
        languages: form.languages,
        availability: form.availability,
        status: "pending",
      });

    setLoading(false);
    if (insertError) {
      setError(insertError.message);
    } else {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-12">
        <CheckCircle size={56} className="text-teal-green mx-auto mb-4" />
        <h3 className="text-xl font-bold text-charcoal mb-2">Thank You for Volunteering!</h3>
        <p className="text-muted-foreground text-sm">
          A confirmation email will be sent to <strong>{form.email}</strong>. Our volunteer coordinator will reach out within 48 hours.
        </p>
        <button className="mt-6 px-6 py-2 rounded-lg bg-soft-orange text-white text-sm font-semibold hover:bg-soft-orange/90 transition-colors"
          onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", languages: [], availability: "" }); }}>
          Register Another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <div className="p-3 rounded-xl bg-destructive/10 text-destructive text-sm">{error}</div>}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-semibold text-charcoal mb-1.5 block">Full Name *</label>
          <input name="name" value={form.name} onChange={handleChange} required placeholder="Your full name"
            className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-soft-orange/40 focus:border-soft-orange" />
        </div>
        <div>
          <label className="text-sm font-semibold text-charcoal mb-1.5 block">Phone *</label>
          <input name="phone" type="tel" value={form.phone} onChange={handleChange} required placeholder="+91 98765 43210"
            className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-soft-orange/40 focus:border-soft-orange" />
        </div>
      </div>

      <div>
        <label className="text-sm font-semibold text-charcoal mb-1.5 block">Email *</label>
        <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="your@email.com"
          className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-soft-orange/40 focus:border-soft-orange" />
      </div>

      <div>
        <label className="text-sm font-semibold text-charcoal mb-1.5 block">Languages You Speak *</label>
        <div className="flex flex-wrap gap-2">
          {LANGUAGES.map(lang => (
            <button type="button" key={lang} onClick={() => toggleLanguage(lang)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                form.languages.includes(lang) ? "bg-soft-orange border-soft-orange text-white" : "border-border text-muted-foreground hover:border-soft-orange hover:text-soft-orange"
              }`}>
              {lang}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-sm font-semibold text-charcoal mb-1.5 block">Availability *</label>
        <select name="availability" value={form.availability} onChange={handleChange} required
          className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-soft-orange/40 focus:border-soft-orange">
          <option value="">Select availability</option>
          {AVAIL_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      </div>

      <button type="submit" disabled={loading}
        className="w-full py-3 rounded-xl bg-soft-orange text-white font-bold text-sm hover:bg-soft-orange/90 transition-colors shadow-orange disabled:opacity-70">
        {loading ? "Submitting..." : "Become a Volunteer →"}
      </button>
      <p className="text-xs text-center text-muted-foreground">A confirmation email will be sent to the registered email address.</p>
    </form>
  );
};

const VolunteerSection = () => {
  const [activeTab, setActiveTab] = useState<"family" | "volunteer">("family");

  return (
    <section id="volunteer" className="section-padding bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-sm font-semibold text-teal-green uppercase tracking-wider">Join Us</span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-charcoal mt-2">
            Register or <span className="text-medical-blue">Volunteer</span>
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
            Whether you want to enroll a loved one or give your time as a volunteer caller — we're here for you.
          </p>
        </div>

        <div className="flex rounded-xl p-1 bg-muted mb-8 max-w-sm mx-auto">
          <button onClick={() => setActiveTab("family")}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeTab === "family" ? "bg-medical-blue text-white shadow-cta" : "text-muted-foreground"}`}>
            Register a Loved One
          </button>
          <button onClick={() => setActiveTab("volunteer")}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeTab === "volunteer" ? "bg-soft-orange text-white shadow-orange" : "text-muted-foreground"}`}>
            Be a Volunteer
          </button>
        </div>

        <div id="register-loved-one" className="bg-background rounded-3xl border border-border shadow-card p-6 md:p-8">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-charcoal">
              {activeTab === "family" ? "Patient Registration Form" : "Volunteer Registration Form"}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {activeTab === "family"
                ? "Fill in your loved one's details and we'll match them with the right support."
                : "Share your details and we'll connect you with elders who need your support."}
            </p>
          </div>
          {activeTab === "family" ? <FamilyRegistrationForm /> : <VolunteerForm />}
        </div>
      </div>
    </section>
  );
};

export default VolunteerSection;
