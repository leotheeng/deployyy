import React, { createContext, useContext, useState, useCallback } from "react";
import { User, UserRole } from "./mock-data";

interface AuthContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = useCallback(async (email: string, _password: string): Promise<boolean> => {
    // Mock login - in production this would call Supabase auth
    await new Promise(r => setTimeout(r, 800));
    const isAdmin = email === "admin@hopeconnect.org";
    setUser({
      id: isAdmin ? "admin1" : "h1",
      name: isAdmin ? "Admin" : "Sarah Chen",
      email,
      role: isAdmin ? "admin" : "helper",
      totalDonated: isAdmin ? 0 : 1050,
      peopleHelped: isAdmin ? 0 : 3,
    });
    return true;
  }, []);

  const signup = useCallback(async (name: string, email: string, _password: string, role: UserRole): Promise<boolean> => {
    await new Promise(r => setTimeout(r, 800));
    setUser({ 
      id: crypto.randomUUID(), 
      name, 
      email, 
      role,
      totalDonated: 0,
      peopleHelped: 0
    });
    return true;
  }, []);

  const logout = useCallback(() => setUser(null), []);

  return (
    <AuthContext.Provider value={{ user, setUser, isAuthenticated: !!user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
