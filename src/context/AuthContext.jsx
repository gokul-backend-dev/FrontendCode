import React, { createContext, useContext, useState, useEffect } from "react";
import { authAPI, dashboardAPI } from "../api/axiosclient";
import { useData } from "./DataContext";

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
  const [usersData, setUsersData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dashboardStats, setDashboardStats] = useState(0);

  useEffect(() => {
    const validateToken = async () => {
      const storedToken = localStorage.getItem("token");
      if (storedToken) {
        try {
          // Validate token by fetching user data
          const response = await authAPI.getUser();
          getAlluserData();
          allDashboardStatus();
          if (response?.data?.UserRecord) {
            setUser(response?.data?.UserRecord);
          } else {
            localStorage.removeItem("token");
            setUser(null);
          }
        } catch (error) {
          console.error("Token validation failed:", error);
          localStorage.removeItem("token");
          setUser(null);
        }
      }
      setLoading(false);
    };
    validateToken();
  }, []);

  const login = async (email, password) => {
    const response = await authAPI.login({
      email: email,
      password: password,
    });
    if (response.data && response.data.user && response.data.token) {
      setUser(response.data.user);
      localStorage.setItem("token", response.data.token);
      getAlluserData();
      allDashboardStatus();
      return { success: true };
    }
    return { success: false, error: "Invalid credentials" };
  };

  const loginWithGoogle = async () => {
    const response = await authAPI.googleAuth();
    if (response.data) {
      setUser(response.data);
      localStorage.setItem("token", response.data.token);
      return { success: true };
    }
    return { success: false };
  };

  const register = async (userData) => {
    const resitor = {
      firstName: userData.firstName,
      lastName: userData.lastName,
      email: userData.email,
      password: userData.password,
      role: userData.role,
      status: userData.status,
    };
    const response = await authAPI.register(resitor);
    if (response) {
      getAlluserData();
      return { success: true };
    }
    return { success: false };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("token");
  };

  const updateProfile = async (id, updateData) => {
    const response = await authAPI.updateProfile(id, updateData);
    if (response.data) {
      getAlluserData();
      return { success: true };
    } else {
      return { success: false };
    }
  };

  const getAlluserData = async () => {
    const response = await authAPI.getAllUsers();
    if (response?.data?.UserRecord) {
      setUsersData(response?.data?.UserRecord);
    } else {
      setUsersData([]);
    }
  };

  const deteleUser = async (id) => {
    const response = await authAPI.deleteUser(id);
    if (response) {
      getAlluserData();
      return { success: true };
    }
    return { success: false };
  };

  const allDashboardStatus = async () => {
    const response = await dashboardAPI.getStats();
    if (response.data) {
      setDashboardStats(response.data);
      return { success: true };
    }
    return { success: false };
  };
  const hasPermission = (permission) => {
    if (!user) return false;

    const permissions = {
      admin: [
        "view_users",
        "create_users",
        "edit_users",
        "delete_users",
        "view_tickets",
        "create_tickets",
        "edit_tickets",
        "delete_tickets",
      ],
      user: ["view_tickets", "edit_own_tickets"],
    };

    const userPermissions = permissions[user.role] || [];
    const hasAccess = userPermissions.includes(permission);

    return hasAccess;
  };

  const value = {
    user,
    loading,
    login,
    loginWithGoogle,
    register,
    logout,
    updateProfile,
    hasPermission,
    isAdmin: user?.role === "admin",
    isUser: user?.role === "user",
    usersData,
    getAlluserData,
    deteleUser,
    dashboardStats,
    allDashboardStatus,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
