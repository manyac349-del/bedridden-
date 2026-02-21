import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { supabase, adminSupabase } from "@/integrations/supabase/client";
import type { User, Session } from "@supabase/supabase-js";

interface AuthContextType {
  // User auth state
  user: User | null;
  session: Session | null;
  isUserAuthenticated: boolean;
  // Admin auth state
  adminUser: User | null;
  adminSession: Session | null;
  isAdminAuthenticated: boolean;
  // Loading state
  loading: boolean;
  // Role
  role: 'admin' | 'user' | null;
  // Methods
  signOut: () => Promise<void>;
  adminSignOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [adminUser, setAdminUser] = useState<User | null>(null);
  const [adminSession, setAdminSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState<'admin' | 'user' | null>(null);

  // Check for admin session first, then user session
  useEffect(() => {
    const checkSessions = async () => {
      setLoading(true);
      
      // Check admin session first
      const { data: { session: adminSessionData } } = await adminSupabase.auth.getSession();
      if (adminSessionData) {
        setAdminSession(adminSessionData);
        setAdminUser(adminSessionData.user ?? null);
        setRole('admin');
        setLoading(false);
        return;
      }
      
      // Check user session
      const { data: { session: userSession } } = await supabase.auth.getSession();
      if (userSession) {
        setSession(userSession);
        setUser(userSession.user ?? null);
        setRole('user');
      }
      
      setLoading(false);
    };

    checkSessions();
  }, []);

  // Listen for user auth changes
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      // Only update if we don't have an active admin session
      if (!adminSession) {
        setSession(session);
        setUser(session?.user ?? null);
        if (session?.user) {
          setRole('user');
        } else if (!session && role === 'user') {
          setRole(null);
        }
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, [adminSession, role]);

  // Listen for admin auth changes
  useEffect(() => {
    const { data: { subscription } } = adminSupabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        setAdminSession(session);
        setAdminUser(session.user ?? null);
        setRole('admin');
      } else {
        setAdminSession(null);
        setAdminUser(null);
        // Only clear role if we were admin
        if (role === 'admin') {
          setRole(null);
        }
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, [role]);

  // User sign out - only clears user session
  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setSession(null);
    if (role === 'user') {
      setRole(null);
    }
  };

  // Admin sign out - only clears admin session
  const adminSignOut = async () => {
    await adminSupabase.auth.signOut();
    setAdminUser(null);
    setAdminSession(null);
    if (role === 'admin') {
      setRole(null);
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      session, 
      isUserAuthenticated: !!session && !!user,
      adminUser,
      adminSession,
      isAdminAuthenticated: !!adminSession && !!adminUser,
      loading, 
      role,
      signOut,
      adminSignOut
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
