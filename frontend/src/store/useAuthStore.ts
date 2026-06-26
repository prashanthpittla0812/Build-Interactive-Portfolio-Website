import { create } from 'zustand';
import { jwtDecode } from 'jwt-decode';

interface DecodedToken {
  sub: string;
  role: 'ADMIN' | 'VISITOR';
  user_id: number;
  exp: number;
}

interface AuthState {
  token: string | null;
  user: DecodedToken | null;
  login: (token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: localStorage.getItem('token'),
  user: localStorage.getItem('token') ? jwtDecode<DecodedToken>(localStorage.getItem('token')!) : null,
  login: (token: string) => {
    localStorage.setItem('token', token);
    set({ token, user: jwtDecode<DecodedToken>(token) });
  },
  logout: () => {
    localStorage.removeItem('token');
    set({ token: null, user: null });
  },
}));
