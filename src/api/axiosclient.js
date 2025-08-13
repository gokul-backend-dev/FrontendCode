import axios from "axios";

// Create axios instance with base configuration
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      } catch (error) {
        console.error("Error parsing user data:", error);
        localStorage.removeItem("token");
      }
    }

    return config;
  },
  (error) => {
    console.error("Request interceptor error:", error);
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error("API Error:", error.response?.status, error.config?.url);

    // Handle auth errors
    if (error.response?.status === 401) {
      // Token expired or invalid - clear auth state
      localStorage.removeItem("token");

      // Redirect to login if not already there
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }

    // Handle forbidden access
    if (error.response?.status === 403) {
      console.warn("Access forbidden - insufficient permissions");
    }

    // Handle server errors
    if (error.response?.status >= 500) {
      console.error("Server error - please try again later");
    }

    return Promise.reject(error);
  }
);

// API methods organized by feature
export const authAPI = {
  login: (credentials) => apiClient.post("/users/login", credentials),
  register: (userData) => apiClient.post("/users/register", userData),
  logout: () => apiClient.post("/auth/logout"),
  updateProfile: (id, data) => apiClient.put(`/users/updateUser/${id}`, data),
  getUser: () => apiClient.get("/users/getUser"),
  getAllUsers: () => apiClient.get("/users/getAll"),
  deleteUser: (id) => apiClient.delete(`/users/delete/${id}`),
  googleAuth: () =>
    axios.get("https://gh7rm5l3-3004.inc1.devtunnels.ms/auth/google"),
};

export const ticketsAPI = {
  getAll: (params) => apiClient.get("/tickets/getAll", { params }),
  create: (data) => apiClient.post("/tickets/createTicket", data),
  getById: (id) => apiClient.get(`/tickets/viewTicket/${id}`),
  update: (id, data) => apiClient.put(`tickets/update/${id}`, data),
  delete: (id) => apiClient.delete(`/tickets/delete/${id}`),
};

export const dashboardAPI = {
  getStats: () => apiClient.get("/tickets/dashboard"),
  getRecentActivity: () => apiClient.get("/dashboard/activity"),
  getTicketsByStatus: () => apiClient.get("/dashboard/tickets-by-status"),
  getTicketsByPriority: () => apiClient.get("/dashboard/tickets-by-priority"),
};

// Validation helpers
export const validateResponse = (response) => {
  if (!response.data) {
    throw new Error("No data received from server");
  }
  return response.data;
};

export const handleAPIError = (error) => {
  if (error.response) {
    // Server responded with error status
    const message = error.response.data?.message || "Server error occurred";
    return { error: message, status: error.response.status };
  } else if (error.request) {
    // Network error
    return { error: "Network error - please check your connection", status: 0 };
  } else {
    // Other error
    return {
      error: error.message || "An unexpected error occurred",
      status: -1,
    };
  }
};

export default apiClient;
