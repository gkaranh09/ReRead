import { create } from "zustand";
import axios from "axios";

const API_URL = "http://localhost:5005/auth";

axios.defaults.withCredentials = true;

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  error: null,
  isLoading: false,

  checkAuth: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.get(`${API_URL}/checkauth`);
      set({
        user: response.data.user,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error) {
      set({ error: null, isAuthenticated: false, isLoading: false });
    }
  },

  signup: async (name, email, password, lat, lng, area) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.post(`${API_URL}/signup`, {
        name,
        email,
        password,
        lat,
        lng,
        area,
      });
      set({
        user: response.data.user,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error) {
      set({
        error: error.response?.data?.message || "Error signing up",
        isLoading: false,
      });
      throw error;
    }
  },

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.post(`${API_URL}/login`, { email, password });
      set({
        user: response.data.user,
        isAuthenticated: true,
        error: null,
        isLoading: false,
      });
    } catch (error) {
      set({
        error: error.response?.data?.message || "Error logging in",
        isLoading: false,
      });
      throw error;
    }
  },

  logout: async () => {
    set({ isLoading: true, error: null });
    try {
      await axios.post(`${API_URL}/logout`);
      set({
        user: null,
        isAuthenticated: false,
        error: null,
        isLoading: false,
      });
    } catch (error) {
      set({ error: "Error logging out", isLoading: false });
    }
  },

  updateLiveLocation: async (lat, lng, area) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.put(`${API_URL}/location`, {
        email: useAuthStore.getState().user?.email,
        lat,
        lng,
        area,
      });
      set({
        user: response.data.user,
        isLoading: false,
      });
    } catch (error) {
      set({ error: "Failed to update location", isLoading: false });
    }
  },
}));
