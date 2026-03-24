import { create } from "zustand";

const API_BASE = "https://api.escuelajs.co/api/v1";

// Helper to fetch user profile
const fetchProfile = async (token) => {
  const response = await fetch(`${API_BASE}/auth/profile`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch profile");
  }

  return response.json();
};

const useAuthStore = create((set, get) => ({
  // State
  user: null,
  accessToken: localStorage.getItem("access_token") || null,
  refreshToken: localStorage.getItem("refresh_token") || null,
  loading: true,
  authError: null,

  // Computed
  get isAuthenticated() {
    const state = get();
    return !!state.accessToken && !!state.user;
  },

  // Actions
  setAuthError: (error) => set({ authError: error }),

  saveTokens: (access, refresh) => {
    localStorage.setItem("access_token", access);
    localStorage.setItem("refresh_token", refresh);
    set({ accessToken: access, refreshToken: refresh });
  },

  clearTokens: () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    set({
      accessToken: null,
      refreshToken: null,
      user: null,
    });
  },

  login: async (email, password) => {
    try {
      set({ authError: null });

      const response = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Invalid email or password");
      }

      const data = await response.json();
      get().saveTokens(data.access_token, data.refresh_token);

      // Fetch user profile after login
      const profile = await fetchProfile(data.access_token);
      set({ user: profile });
      return profile;
    } catch (err) {
      set({ authError: err.message });
      throw err;
    }
  },

  logout: () => {
    get().clearTokens();
  },

  refreshAccessToken: async () => {
    try {
      const { refreshToken } = get();
      if (!refreshToken) {
        throw new Error("No refresh token available");
      }

      const response = await fetch(`${API_BASE}/auth/refresh-token`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken }),
      });

      if (!response.ok) {
        throw new Error("Failed to refresh token");
      }

      const data = await response.json();
      get().saveTokens(data.access_token, data.refresh_token);
      return data.access_token;
    } catch (err) {
      get().clearTokens();
      throw err;
    }
  },

  // Restore session on app load
  restoreSession: async () => {
    const { accessToken } = get();

    if (!accessToken) {
      set({ loading: false });
      return;
    }

    try {
      // Try to fetch profile with existing token
      const profile = await fetchProfile(accessToken);
      set({ user: profile, loading: false });
    } catch {
      // Token might be expired, try to refresh
      try {
        const newToken = await get().refreshAccessToken();
        const profile = await fetchProfile(newToken);
        set({ user: profile, loading: false });
      } catch {
        // Refresh also failed, clear everything
        get().clearTokens();
        set({ loading: false });
      }
    }
  },
}));

export default useAuthStore;
