import React, { createContext, useContext, useState, useCallback } from "react";

export type UserRole = "patient" | "doctor" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  username: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  register: (data: RegisterData) => Promise<boolean>;
  logout: () => void;
}

interface RegisterData {
  name: string;
  email: string;
  phone: string;
  username: string;
  password: string;
  role: UserRole;
}

const AuthContext = createContext<AuthContextType | null>(null);

const DEMO_USERS: Record<string, User & { password: string }> = {
  patient1: { id: "p1", name: "Alice Johnson", email: "alice@blockmedix.com", role: "patient", username: "patient1", password: "demo123" },
  doctor1: { id: "d1", name: "Dr. Sarah Chen", email: "sarah@blockmedix.com", role: "doctor", username: "doctor1", password: "demo123" },
  admin1: { id: "a1", name: "Admin User", email: "admin@blockmedix.com", role: "admin", username: "admin1", password: "demo123" },
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem("blockmedix_user");
    return stored ? JSON.parse(stored) : null;
  });

  const login = useCallback(async (username: string, password: string) => {
    const found = DEMO_USERS[username];
    if (found && found.password === password) {
      const { password: _, ...userData } = found;
      setUser(userData);
      localStorage.setItem("blockmedix_user", JSON.stringify(userData));
      return true;
    }
    // Allow any login with role selection for demo
    const customUsers = JSON.parse(localStorage.getItem("blockmedix_registered") || "[]");
    const custom = customUsers.find((u: any) => u.username === username && u.password === password);
    if (custom) {
      const { password: _, ...userData } = custom;
      setUser(userData);
      localStorage.setItem("blockmedix_user", JSON.stringify(userData));
      return true;
    }
    return false;
  }, []);

  const register = useCallback(async (data: RegisterData) => {
    const newUser: User = {
      id: `u_${Date.now()}`,
      name: data.name,
      email: data.email,
      role: data.role,
      username: data.username,
    };
    const existing = JSON.parse(localStorage.getItem("blockmedix_registered") || "[]");
    existing.push({ ...newUser, password: data.password, phone: data.phone });
    localStorage.setItem("blockmedix_registered", JSON.stringify(existing));
    setUser(newUser);
    localStorage.setItem("blockmedix_user", JSON.stringify(newUser));
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("blockmedix_user");
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
