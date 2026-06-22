'use client';

import { create } from 'zustand';
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

interface User {
  id: string;
  username: string;
  email: string;
  avatar_url?: string;
}

interface AuthStore {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (code: string) => Promise<void>;
  logout: () => void;
  refreshToken: () => Promise<void>;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  token: null,
  isLoading: false,

  login: async (code: string) => {
    set({ isLoading: true });
    try {
      const response = await axios.post(`${API_URL}/auth/discord`, { code });
      const { token, user } = response.data.data;
      set({ token, user });
      localStorage.setItem('token', token);
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  logout: () => {
    set({ user: null, token: null });
    localStorage.removeItem('token');
  },

  refreshToken: async () => {
    const token = localStorage.getItem('token');
    if (!token) return;
    try {
      const response = await axios.post(`${API_URL}/auth/refresh`, { token });
      const newToken = response.data.data.token;
      set({ token: newToken });
      localStorage.setItem('token', newToken);
    } catch (error) {
      console.error('Token refresh failed:', error);
    }
  },
}));
