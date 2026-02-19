import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, User, CheckCircle, ArrowLeft, AlertCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

type Mode = "login" | "register" | "verify";

const Auth = () => {
  const [mode, setMode] = useState<Mode>("login");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: form.email,
      password: form.password,
    });
    if (signInError) {
      setError(signInError.message);
      setLoading(false);
    } else {
      navigate("/");
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { error: signUpError } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        data: { full_name: form.name },
      },
    });
    if (signUpError) {
      setError(signUpError.message);
      setLoading(false);
    } else {
      setLoading(false);
      setMode("verify");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-section px-4 py-12">
      <div className="w-full max-w-md">
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-medical-blue mb-6 transition-colors">
          <ArrowLeft size={15} />
          Back to Home
        </Link>

        <div className="bg-background rounded-3xl border border-border shadow-card p-8">
          {/* Logo */}
          <div className="flex items-center gap-2 mb-8">
            <div className="w-9 h-9 rounded-lg bg-medical-blue flex items-center justify-center">
              <span className="text-white font-bold text-lg">b</span>
            </div>
            <span className="text-xl font-bold text-medical-blue">bedridden</span>
          </div>

          {/* Email Verification screen */}
          {mode === "verify" && (
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-teal-green/10 flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={32} className="text-teal-green" />
              </div>
              <h2 className="text-xl font-bold text-charcoal mb-2">Verify Your Email</h2>
              <p className="text-sm text-muted-foreground mb-6">
                A verification link has been sent to <strong>{form.email}</strong>. Please check your inbox and click the link to activate your account.
              </p>
              <div className="space-y-3">
                <button
                  onClick={() => setMode("login")}
                  className="w-full py-3 rounded-xl bg-medical-blue text-white font-bold text-sm hover:bg-medical-blue/90 transition-colors shadow-cta"
                >
                  Go to Login
                </button>
                <button
                  onClick={async () => {
                    await supabase.auth.resend({ type: "signup", email: form.email });
                  }}
                  className="w-full py-3 rounded-xl bg-muted text-muted-foreground font-medium text-sm hover:bg-muted/80 transition-colors"
                >
                  Resend Email
                </button>
              </div>
            </div>
          )}

          {/* Login / Register */}
          {mode !== "verify" && (
            <>
              <h2 className="text-2xl font-bold text-charcoal mb-1">
                {mode === "login" ? "Welcome back" : "Create account"}
              </h2>
              <p className="text-sm text-muted-foreground mb-6">
                {mode === "login"
                  ? "Login to manage your care registrations."
                  : "Register to enroll a loved one or volunteer."}
              </p>

              {/* Tab switcher */}
              <div className="flex rounded-xl p-1 bg-muted mb-6">
                <button
                  onClick={() => { setMode("login"); setError(""); }}
                  className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                    mode === "login" ? "bg-medical-blue text-white shadow-cta" : "text-muted-foreground"
                  }`}
                >
                  Login
                </button>
                <button
                  onClick={() => { setMode("register"); setError(""); }}
                  className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                    mode === "register" ? "bg-medical-blue text-white shadow-cta" : "text-muted-foreground"
                  }`}
                >
                  Register
                </button>
              </div>

              {/* Error display */}
              {error && (
                <div className="flex items-center gap-2 p-3 mb-4 rounded-xl bg-destructive/10 text-destructive text-sm">
                  <AlertCircle size={16} className="shrink-0" />
                  {error}
                </div>
              )}

              <form onSubmit={mode === "login" ? handleLogin : handleRegister} className="space-y-4">
                {mode === "register" && (
                  <div className="relative">
                    <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Full Name"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-medical-blue/40 focus:border-medical-blue"
                    />
                  </div>
                )}

                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="Email Address"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-medical-blue/40 focus:border-medical-blue"
                  />
                </div>

                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={form.password}
                    onChange={handleChange}
                    required
                    placeholder="Password"
                    minLength={6}
                    className="w-full pl-10 pr-10 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-medical-blue/40 focus:border-medical-blue"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>

                {mode === "login" && (
                  <div className="text-right">
                    <a href="#" className="text-xs text-medical-blue hover:underline">
                      Forgot password?
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-xl bg-medical-blue text-white font-bold text-sm hover:bg-medical-blue/90 transition-colors shadow-cta disabled:opacity-70 mt-2"
                >
                  {loading ? "Please wait..." : mode === "login" ? "Login →" : "Create Account →"}
                </button>
              </form>

              <p className="text-xs text-center text-muted-foreground mt-4">
                {mode === "register"
                  ? "Email verification required before login."
                  : "Only verified email accounts can login."}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Auth;
