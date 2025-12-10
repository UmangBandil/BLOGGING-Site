import create from 'zustand';
import { authAPI } from './api';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  bio?: string;
  followers?: string[];
  following?: string[];
}

interface AuthStore {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  fetchUser: () => Promise<void>;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  token: localStorage.getItem('token'),
  isLoading: false,

  login: async (email: string, password: string) => {
    set({ isLoading: true });
    try {
      const response = await authAPI.login({ email, password });
      localStorage.setItem('token', response.data.token);
      set({ user: response.data.user, token: response.data.token, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  register: async (name: string, email: string, password: string) => {
    set({ isLoading: true });
    try {
      const response = await authAPI.register({ name, email, password });
      localStorage.setItem('token', response.data.token);
      set({ user: response.data.user, token: response.data.token, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, token: null });
  },

  fetchUser: async () => {
    try {
      const response = await authAPI.getMe();
      // Normalize user shape so components can always read `user.id`
      const u = response.data;
      const normalized = {
        id: u._id || u.id,
        name: u.name,
        email: u.email,
        avatar: u.avatar,
        bio: u.bio,
        followers: u.followers || [],
        following: u.following || [],
      } as any;
      set({ user: normalized });
    } catch (error) {
      console.error('Failed to fetch user');
    }
  },
}));
