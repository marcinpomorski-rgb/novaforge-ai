'use client';

import { create } from 'zustand';
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

interface Server {
  id: string;
  server_id: string;
  server_name: string;
  description?: string;
  icon_url?: string;
  member_count: number;
  created_at: string;
}

interface ServerStore {
  servers: Server[];
  isLoading: boolean;
  fetchServers: (token: string) => Promise<void>;
  createServer: (token: string, data: any) => Promise<Server>;
}

export const useServerStore = create<ServerStore>((set) => ({
  servers: [],
  isLoading: false,

  fetchServers: async (token: string) => {
    set({ isLoading: true });
    try {
      const response = await axios.get(`${API_URL}/discord/servers`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({ servers: response.data.data });
    } catch (error) {
      console.error('Failed to fetch servers:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  createServer: async (token: string, data: any) => {
    try {
      const response = await axios.post(`${API_URL}/discord/servers`, data, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const newServer = response.data.data;
      set((state) => ({ servers: [...state.servers, newServer] }));
      return newServer;
    } catch (error) {
      console.error('Failed to create server:', error);
      throw error;
    }
  },
}));
