import { createContext, useEffect, useState } from "react";

import authService from "../services/authService.js";

import { toast } from "react-hot-toast";

export const AuthContext = createContext();

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);

  const loadUser = async () => {
    try {
      const res = await authService.getProfile();

      setUser(res.data.data);
    } catch (err) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUser();
  }, []);

  const register = async (formData) => {
    try {
      const res = await authService.register(formData);

      toast.success(res.data.message);

      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");

      return false;
    }
  };

  const login = async (formData) => {
    try {
      const res = await authService.login(formData);

      setUser(res.data.data);

      toast.success(res.data.message);

      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");

      return false;
    }
  };

  const logout = async () => {
    try {
      const res = await authService.logout();

      setUser(null);

      toast.success(res.data.message);
    } catch (err) {
      toast.error(err.response?.data?.message || "Logout failed");
    }
  };

  const value = {
    user,
    loading,
    register,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthProvider;
