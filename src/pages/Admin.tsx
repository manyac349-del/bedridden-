import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Users, UserCheck, CreditCard, GitMerge, BarChart3,
  Home, LogOut, Menu, Video,
  Heart, Phone, Pencil, Shield, Eye, EyeOff, AlertCircle,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

// ────────────────────────────────────────────────────────────
// Admin Login Gate
// ────────────────────────────────────────────────────────────
const AdminLogin = ({ onLogin }: { onLogin: () => void }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { data, error: signInError } = await supabase.auth.signInWithPassword({ email, password });

    if (signInError || !data.user) {
      setError("Invalid email or password.");
      setLoading(false);
      return;
    }

    // Verify admin role
    const { data: roleData } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", data.user.id)
      .eq("role", "admin")
      .maybeSingle();

    if (!roleData) {
      await supabase.auth.signOut();
      setError("Access denied. You do not have admin privileges.");
      setLoading(false);
      return;
    }

    setLoading(false);
    onLogin();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-section px-4 font-poppins">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-charcoal flex items-center justify-center mx-auto mb-4 shadow-cta">
            <Shield size={28} className="text-white" />
          </div>
          <h1 className="text-2xl font-extrabold text-charcoal">Admin Panel</h1>
          <p className="text-sm text-muted-foreground mt-1">bedridden Healthcare — Secure Access</p>
        </div>

        <div className="bg-background rounded-3xl border border-border shadow-card p-7">
          <h2 className="text-lg font-bold text-charcoal mb-5">Sign in to Admin</h2>

          {error && (
            <div className="flex items-center gap-2 p-3 mb-4 rounded-xl bg-destructive/10 text-destructive text-sm">
              <AlertCircle size={16} className="shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-charcoal mb-1.5 block uppercase tracking-wider">Admin Email</label>
              <input
                type="email"
                value={email}
                onChange={e => { setEmail(e.target.value); setError(""); }}
                required
                placeholder="adminhealth@bedridden.in"
                autoComplete="username"
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-medical-blue/40 focus:border-medical-blue"
              />
            </div>

            <div className="relative">
              <label className="text-xs font-semibold text-charcoal mb-1.5 block uppercase tracking-wider">Password</label>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={e => { setPassword(e.target.value); setError(""); }}
                required
                placeholder="••••••••"
                autoComplete="current-password"
                className="w-full px-4 py-3 pr-10 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-medical-blue/40 focus:border-medical-blue"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 bottom-3 text-muted-foreground hover:text-foreground"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-charcoal text-white font-bold text-sm hover:bg-charcoal/90 transition-colors disabled:opacity-70 mt-2"
            >
              {loading ? "Verifying..." : "Access Admin Panel →"}
            </button>
          </form>

          <div className="mt-5 pt-4 border-t border-border">
            <Link to="/" className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground hover:text-medical-blue transition-colors">
              <Home size={13} />
              Return to bedridden website
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

// ────────────────────────────────────────────────────────────
// Admin Dashboard
// ────────────────────────────────────────────────────────────
const navItems = [
  { id: "dashboard", label: "Dashboard", icon: BarChart3 },
  { id: "users", label: "Users", icon: Users },
  { id: "volunteers", label: "Volunteers", icon: UserCheck },
  { id: "subscriptions", label: "Subscriptions", icon: CreditCard },
  { id: "matches", label: "Matches", icon: GitMerge },
  { id: "videos", label: "Video Manager", icon: Video },
];

const AdminDashboard = ({ onLogout }: { onLogout: () => void }) => {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profiles, setProfiles] = useState<any[]>([]);
  const [volunteers, setVolunteers] = useState<any[]>([]);
  const [registrations, setRegistrations] = useState<any[]>([]);
  const [subscriptions, setSubscriptions] = useState<any[]>([]);
  const [matches, setMatches] = useState<any[]>([]);
  const [videos, setVideos] = useState<any[]>([]);
  const [editingVideoId, setEditingVideoId] = useState<string | null>(null);
  const [editUrl, setEditUrl] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    setLoading(true);
    const [profilesRes, volunteersRes, registrationsRes, subscriptionsRes, matchesRes, videosRes] = await Promise.all([
      supabase.from("profiles").select("*").order("created_at", { ascending: false }),
      supabase.from("volunteers").select("*").order("created_at", { ascending: false }),
      supabase.from("patient_registrations").select("*").order("created_at", { ascending: false }),
      supabase.from("subscriptions").select("*").order("created_at", { ascending: false }),
      supabase.from("matches").select("*, patient_registrations(patient_name, language, call_timing), volunteers(name)").order("created_at", { ascending: false }),
      supabase.from("videos").select("*").order("sort_order", { ascending: true }),
    ]);
    if (profilesRes.data) setProfiles(profilesRes.data);
    if (volunteersRes.data) setVolunteers(volunteersRes.data);
    if (registrationsRes.data) setRegistrations(registrationsRes.data);
    if (subscriptionsRes.data) setSubscriptions(subscriptionsRes.data);
    if (matchesRes.data) setMatches(matchesRes.data);
    if (videosRes.data) setVideos(videosRes.data);
    setLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    onLogout();
  };

  const saveVideo = async (id: string) => {
    await supabase.from("videos").update({ url: editUrl }).eq("id", id);
    setVideos(prev => prev.map(v => v.id === id ? { ...v, url: editUrl } : v));
    setEditingVideoId(null);
  };

  const stats = [
    { label: "Total Users", value: profiles.length, icon: Users, color: "bg-medical-blue" },
    { label: "Active Volunteers", value: volunteers.filter(v => v.status === "active").length, icon: Heart, color: "bg-teal-green" },
    { label: "Registrations", value: registrations.length, icon: Phone, color: "bg-soft-orange" },
    { label: "Active Matches", value: matches.filter(m => m.status === "active").length, icon: GitMerge, color: "bg-medical-blue" },
  ];

  return (
    <div className="min-h-screen flex bg-section font-poppins">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-charcoal text-white flex flex-col transform transition-transform duration-200 
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 lg:static lg:inset-auto lg:transform-none`}>
        <div className="flex items-center gap-2 px-6 py-5 border-b border-white/10">
          <div className="w-8 h-8 rounded-lg bg-medical-blue flex items-center justify-center">
            <span className="text-white font-bold">b</span>
          </div>
          <div>
            <p className="font-bold text-sm">bedridden</p>
            <p className="text-xs text-white/40">Admin Panel</p>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => { setActiveSection(id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                activeSection === id ? "bg-medical-blue text-white" : "text-white/60 hover:text-white hover:bg-white/10"
              }`}>
              <Icon size={17} />{label}
            </button>
          ))}
        </nav>

        <div className="px-3 py-4 border-t border-white/10 space-y-1">
          <Link to="/" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/60 hover:text-white hover:bg-white/10 transition-colors">
            <Home size={17} />View Website
          </Link>
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/60 hover:text-white hover:bg-white/10 transition-colors">
            <LogOut size={17} />Logout
          </button>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      <main className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
        <header className="bg-background border-b border-border px-4 lg:px-8 py-4 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <button className="lg:hidden p-2 rounded-lg hover:bg-muted" onClick={() => setSidebarOpen(!sidebarOpen)}>
              <Menu size={20} />
            </button>
            <div>
              <h1 className="font-bold text-charcoal capitalize text-base">
                {navItems.find(n => n.id === activeSection)?.label ?? "Dashboard"}
              </h1>
              <p className="text-xs text-muted-foreground">bedridden Admin Panel</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={fetchAll} className="text-xs text-medical-blue hover:underline">↻ Refresh</button>
            <div className="w-8 h-8 rounded-full bg-medical-blue flex items-center justify-center text-white text-xs font-bold">
              <Shield size={14} />
            </div>
          </div>
        </header>

        <div className="flex-1 p-4 lg:p-8">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-8 h-8 border-2 border-medical-blue border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <>
              {/* DASHBOARD */}
              {activeSection === "dashboard" && (
                <div className="space-y-8">
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {stats.map(({ label, value, icon: Icon, color }) => (
                      <div key={label} className="bg-background rounded-2xl p-5 border border-border shadow-card flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center shrink-0`}>
                          <Icon size={22} className="text-white" />
                        </div>
                        <div>
                          <p className="text-2xl font-extrabold text-charcoal">{value}</p>
                          <p className="text-xs text-muted-foreground">{label}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="bg-background rounded-2xl border border-border p-6 shadow-card">
                    <h3 className="font-bold text-charcoal mb-4">Recent Patient Registrations</h3>
                    {registrations.length === 0 ? (
                      <p className="text-sm text-muted-foreground">No registrations yet.</p>
                    ) : (
                      <div className="space-y-3">
                        {registrations.slice(0, 5).map(r => (
                          <div key={r.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                            <div>
                              <p className="font-medium text-sm text-charcoal">{r.patient_name} (Age {r.age})</p>
                              <p className="text-xs text-muted-foreground">{r.language} · {r.call_timing}</p>
                            </div>
                            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                              r.status === "active" ? "bg-teal-green/10 text-teal-green" : "bg-soft-orange/10 text-soft-orange"
                            }`}>{r.status}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* USERS */}
              {activeSection === "users" && (
                <div className="bg-background rounded-2xl border border-border shadow-card overflow-hidden">
                  <div className="px-6 py-4 border-b border-border">
                    <h3 className="font-bold text-charcoal">All Users ({profiles.length})</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-muted">
                        <tr>{["Name","Email","Registered"].map(h => <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-muted-foreground uppercase">{h}</th>)}</tr>
                      </thead>
                      <tbody>
                        {profiles.length === 0 ? (
                          <tr><td colSpan={3} className="px-5 py-8 text-center text-muted-foreground text-sm">No users yet.</td></tr>
                        ) : profiles.map(u => (
                          <tr key={u.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                            <td className="px-5 py-3 font-medium text-charcoal">{u.full_name || "—"}</td>
                            <td className="px-5 py-3 text-muted-foreground">{u.email || "—"}</td>
                            <td className="px-5 py-3 text-muted-foreground">{new Date(u.created_at).toLocaleDateString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* VOLUNTEERS */}
              {activeSection === "volunteers" && (
                <div className="bg-background rounded-2xl border border-border shadow-card overflow-hidden">
                  <div className="px-6 py-4 border-b border-border">
                    <h3 className="font-bold text-charcoal">All Volunteers ({volunteers.length})</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-muted">
                        <tr>{["Name","Email","Phone","Languages","Availability","Status"].map(h => <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-muted-foreground uppercase">{h}</th>)}</tr>
                      </thead>
                      <tbody>
                        {volunteers.length === 0 ? (
                          <tr><td colSpan={6} className="px-5 py-8 text-center text-muted-foreground text-sm">No volunteers yet.</td></tr>
                        ) : volunteers.map(v => (
                          <tr key={v.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                            <td className="px-5 py-3 font-medium text-charcoal">{v.name}</td>
                            <td className="px-5 py-3 text-muted-foreground">{v.email}</td>
                            <td className="px-5 py-3 text-muted-foreground">{v.phone}</td>
                            <td className="px-5 py-3"><div className="flex flex-wrap gap-1">{(v.languages||[]).map((l:string) => <span key={l} className="text-xs bg-muted px-2 py-0.5 rounded-full">{l}</span>)}</div></td>
                            <td className="px-5 py-3 text-muted-foreground">{v.availability}</td>
                            <td className="px-5 py-3">
                              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${v.status === "active" ? "bg-teal-green/10 text-teal-green" : "bg-soft-orange/10 text-soft-orange"}`}>{v.status}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* SUBSCRIPTIONS */}
              {activeSection === "subscriptions" && (
                <div className="bg-background rounded-2xl border border-border shadow-card overflow-hidden">
                  <div className="px-6 py-4 border-b border-border">
                    <h3 className="font-bold text-charcoal">Subscriptions ({subscriptions.length})</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-muted">
                        <tr>{["Plan","Amount","Payment","Status","Date"].map(h => <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-muted-foreground uppercase">{h}</th>)}</tr>
                      </thead>
                      <tbody>
                        {subscriptions.length === 0 ? (
                          <tr><td colSpan={5} className="px-5 py-8 text-center text-muted-foreground text-sm">No subscriptions yet.</td></tr>
                        ) : subscriptions.map(s => (
                          <tr key={s.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                            <td className="px-5 py-3"><span className="text-xs font-semibold bg-medical-blue/10 text-medical-blue px-2.5 py-1 rounded-full">{s.plan_name}</span></td>
                            <td className="px-5 py-3 font-bold text-charcoal">₹{(s.amount/100).toLocaleString()}</td>
                            <td className="px-5 py-3 text-muted-foreground capitalize">{s.payment_status}</td>
                            <td className="px-5 py-3"><span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${s.status === "active" ? "bg-teal-green/10 text-teal-green" : "bg-muted text-muted-foreground"}`}>{s.status}</span></td>
                            <td className="px-5 py-3 text-muted-foreground">{new Date(s.created_at).toLocaleDateString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* MATCHES */}
              {activeSection === "matches" && (
                <div className="bg-background rounded-2xl border border-border shadow-card overflow-hidden">
                  <div className="px-6 py-4 border-b border-border">
                    <h3 className="font-bold text-charcoal">Volunteer–Elder Matches ({matches.length})</h3>
                  </div>
                  <div className="overflow-x-auto">
                    {matches.length === 0 ? (
                      <p className="px-5 py-8 text-center text-muted-foreground text-sm">No matches yet.</p>
                    ) : (
                      <table className="w-full text-sm">
                        <thead className="bg-muted">
                          <tr>{["Patient","Volunteer","Language","Timing","Status"].map(h => <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-muted-foreground uppercase">{h}</th>)}</tr>
                        </thead>
                        <tbody>
                          {matches.map(m => (
                            <tr key={m.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                              <td className="px-5 py-3 font-medium text-charcoal">{m.patient_registrations?.patient_name ?? "—"}</td>
                              <td className="px-5 py-3 font-medium text-charcoal">{m.volunteers?.name ?? "—"}</td>
                              <td className="px-5 py-3"><span className="text-xs bg-muted px-2 py-0.5 rounded-full">{m.language}</span></td>
                              <td className="px-5 py-3 text-muted-foreground">{m.call_timing}</td>
                              <td className="px-5 py-3"><span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-teal-green/10 text-teal-green">{m.status}</span></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>
                </div>
              )}

              {/* VIDEO MANAGER */}
              {activeSection === "videos" && (
                <div className="space-y-5">
                  <div className="bg-background rounded-2xl border border-border p-5 shadow-card">
                    <h3 className="font-bold text-charcoal mb-1">Video Section Manager</h3>
                    <p className="text-xs text-muted-foreground">Update YouTube embed URLs. Videos must relate to elderly care, bedridden support, or volunteer stories.</p>
                  </div>
                  {videos.map(video => (
                    <div key={video.id} className="bg-background rounded-2xl border border-border p-5 shadow-card">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <span className="text-xs font-semibold bg-muted px-2.5 py-1 rounded-full capitalize">{video.type}</span>
                          <h4 className="font-bold text-charcoal mt-2">{video.title}</h4>
                        </div>
                        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${video.active ? "bg-teal-green/10 text-teal-green" : "bg-muted text-muted-foreground"}`}>
                          {video.active ? "Active" : "Inactive"}
                        </span>
                      </div>
                      {editingVideoId === video.id ? (
                        <div className="flex gap-2">
                          <input value={editUrl} onChange={e => setEditUrl(e.target.value)} placeholder="https://www.youtube.com/embed/..."
                            className="flex-1 px-3 py-2 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-medical-blue/40" />
                          <button onClick={() => saveVideo(video.id)} className="px-4 py-2 rounded-xl bg-medical-blue text-white text-sm font-semibold">Save</button>
                          <button onClick={() => setEditingVideoId(null)} className="px-4 py-2 rounded-xl bg-muted text-muted-foreground text-sm">Cancel</button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between">
                          <p className="text-xs text-muted-foreground truncate max-w-xs">{video.url}</p>
                          <button onClick={() => { setEditingVideoId(video.id); setEditUrl(video.url); }}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-muted text-xs font-semibold text-charcoal hover:bg-medical-blue hover:text-white transition-colors">
                            <Pencil size={12} />Edit URL
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
};

// ────────────────────────────────────────────────────────────
// Admin Page — Gate wrapper
// ────────────────────────────────────────────────────────────
const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    // Check if already logged in with admin role
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { setIsAuthenticated(false); return; }

      const { data: roleData } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", session.user.id)
        .eq("role", "admin")
        .maybeSingle();

      setIsAuthenticated(!!roleData);
    };
    checkAuth();
  }, []);

  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-section">
        <div className="w-8 h-8 border-2 border-medical-blue border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AdminLogin onLogin={() => setIsAuthenticated(true)} />;
  }

  return <AdminDashboard onLogout={() => setIsAuthenticated(false)} />;
};

export default Admin;
