import { createContext, useContext, useState } from "react";
import { loginUser, registerUser } from "../services/dataService";

const AuthContext = createContext(null);
const CGP_SESSION_KEY = "cgp_session";

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => {
    try {
      const saved = sessionStorage.getItem(CGP_SESSION_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const persistSession = (user) => {
    const newSession = {
      role: user.role,
      id: user.id,
      name: user.name,
      email: user.email
    };
    sessionStorage.setItem(CGP_SESSION_KEY, JSON.stringify(newSession));
    setSession(newSession);
    return newSession;
  };

  const login = async (role, email, password) => {
    const user = await loginUser({ role, email, password });
    return persistSession(user);
  };

  const register = async (role, formData) => {
    const user = await registerUser({
      role,
      name: formData.name,
      email: formData.email,
      password: formData.password,
      phone: formData.phone,
      regNumber: formData.regNumber,
      category: formData.category
    });
    return persistSession(user);
  };

  const logout = () => {
    sessionStorage.removeItem(CGP_SESSION_KEY);
    setSession(null);
  };

  return (
    <AuthContext.Provider value={{ session, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
