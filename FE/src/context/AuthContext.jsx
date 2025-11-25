import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = () => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");

    console.log("🔄 checkAuth called");
    console.log("📍 Token from localStorage:", token ? "Exists" : "Missing");
    console.log("📍 User data from localStorage:", userData);

    if (token && userData) {
      try {
        const parsedUser = JSON.parse(userData);
        console.log("✅ Parsed user data:", parsedUser);
        console.log("🔍 User role:", parsedUser.role);
        console.log("👑 Is admin:", parsedUser.role === "admin");
        setUser(parsedUser);
      } catch (error) {
        console.error("❌ Error parsing user data:", error);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      }
    } else {
      console.log("❌ No auth data found in localStorage");
    }
    setLoading(false);
  };

  const login = async (email, password) => {
    try {
      console.log("🔐 Login attempt:", { email, password });
      
      // Demo login - replace with actual API call
      if (email === "admin@psikiater.com" && password === "admin123") {
        const userData = {
          id: 1,
          nama: "Administrator",
          email: email,
          role: "admin", // Pastikan role adalah "admin" bukan "administrator"
        };
        const token = "demo-token-" + Date.now();

        console.log("✅ Login successful, saving user:", userData);

        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(userData));
        setUser(userData);

        return { success: true, user: userData };
      } else {
        console.log("❌ Login failed: Invalid credentials");
        return {
          success: false,
          message: "Email atau password salah",
        };
      }
    } catch (error) {
      console.error("❌ Login error:", error);
      return {
        success: false,
        message: "Login gagal",
      };
    }
  };

  const register = async (userData) => {
    try {
      console.log("📝 Registration attempt:", userData);
      
      // Demo registration - replace with actual API call
      const newUser = {
        id: Date.now(),
        nama: userData.nama,
        email: userData.email,
        role: "user", // Default role untuk user baru
      };
      const token = "demo-token-" + Date.now();

      console.log("✅ Registration successful, saving user:", newUser);

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(newUser));
      setUser(newUser);

      return { success: true, user: newUser };
    } catch (error) {
      console.error("❌ Registration error:", error);
      return {
        success: false,
        message: "Registrasi gagal",
      };
    }
  };

  const logout = () => {
    console.log("🚪 Logging out user:", user?.email);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    window.location.href = "/";
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user,
    isAdmin: user?.role === "admin", // Pastikan ini "admin" bukan "administrator"
  };

  console.log("🎯 AuthContext value:", {
    user: value.user,
    isAuthenticated: value.isAuthenticated,
    isAdmin: value.isAdmin
  });

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};