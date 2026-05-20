import { create } from 'zustand';
import { User } from '../types';
import { authApi } from '../services/api';

interface AuthState {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => void;
  hydrate: () => Promise<void>;
}

const demoAccounts = [
  {
    id: 'user-owner',
    name: 'Workspace Owner',
    email: 'owner@collabspace.com',
    password: 'demo123',
    role: 'owner',
    avatar: '',
    status: 'online',
  },
  {
    id: 'user-admin',
    name: 'Admin User',
    email: 'admin@collabspace.com',
    password: 'demo123',
    role: 'admin',
    avatar: '',
    status: 'online',
  },
  {
    id: 'user-member',
    name: 'Team Member',
    email: 'member@collabspace.com',
    password: 'demo123',
    role: 'member',
    avatar: '',
    status: 'online',
  },
];

const saveSession = (user: User, token: string, set: any) => {
  localStorage.setItem('collabspace_token', token);
  localStorage.setItem('collabspace_user', JSON.stringify(user));

  set({
    user,
    token,
  });
};

export const useAuthStore = create<AuthState>((set) => ({
  user: JSON.parse(localStorage.getItem('collabspace_user') || 'null'),
  token: localStorage.getItem('collabspace_token'),

  login: async (email, password) => {
    try {
      const res = await authApi.login(email, password);

      const user = res.data || res.user;
      const token = res.token || 'collabspace-demo-token';

      if (!user) {
        throw new Error('Invalid login response');
      }

      saveSession(user, token, set);
    } catch (error: any) {
      const demoUser = demoAccounts.find(
        (account) =>
          account.email.toLowerCase() === email.toLowerCase() &&
          account.password === password
      );

      if (!demoUser) {
        throw new Error(
          error?.response?.data?.message ||
            error?.message ||
            'Invalid email or password'
        );
      }

      const { password: _password, ...safeUser } = demoUser;

      saveSession(safeUser as User, 'collabspace-demo-token', set);
    }
  },

  register: async (data) => {
    try {
      const res = await authApi.register(data);

      const user = res.data || res.user;
      const token = res.token || 'collabspace-demo-token';

      if (!user) {
        throw new Error('Invalid registration response');
      }

      saveSession(user, token, set);
    } catch {
      const mockUser = {
        id: `user-${Date.now()}`,
        name: data.name,
        email: data.email,
        role: 'member',
        avatar: '',
        status: 'online',
      } as User;

      saveSession(mockUser, 'collabspace-demo-token', set);
    }
  },

  logout: () => {
    localStorage.removeItem('collabspace_token');
    localStorage.removeItem('collabspace_user');

    set({
      user: null,
      token: null,
    });
  },

  hydrate: async () => {
    try {
      const res = await authApi.me();
      const user = res.data || res.user;

      if (user) {
        localStorage.setItem('collabspace_user', JSON.stringify(user));
        set({ user });
      }
    } catch {
      // Keep localStorage session if backend is unavailable.
    }
  },
}));