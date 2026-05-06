import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AppState {
  token: string | null;
  setToken: (token: string | null) => void;
}

// persist का उपयोग करने से पेज रिफ्रेश होने पर टोकन गायब नहीं होगा
export const useStore = create<AppState>()(
  persist(
    (set) => ({
      token: null,
      setToken: (token) => set({ token }),
    }),
    { name: 'auth-storage' }
  )
);