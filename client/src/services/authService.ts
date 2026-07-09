import api from './api';

export interface User {
  id: string;
  name: string;
  email: string;
  company: string;
  role: string;
  token?: string;
}

export const authService = {
  login: async (email: string, password?: string): Promise<User> => {
    try {
      const response = await api.post('/auth/login', { email, password });
      const user = response.data;
      if (user.token) {
        localStorage.setItem('pulse_token', user.token);
      }
      return user;
    } catch (error) {
      // Fallback mock logic for local frontend preview
      const mockUser: User = {
        id: '1',
        name: 'Maya Chen',
        email: email || 'maya.chen@northstarlogistics.com',
        company: 'Northstar Logistics',
        role: 'VP of Revenue Operations',
        token: 'mock_jwt_token_maya_chen_pulse',
      };
      localStorage.setItem('pulse_token', mockUser.token!);
      return mockUser;
    }
  },

  register: async (name: string, email: string, password?: string): Promise<User> => {
    try {
      const response = await api.post('/auth/register', { name, email, password });
      const user = response.data;
      if (user.token) {
        localStorage.setItem('pulse_token', user.token);
      }
      return user;
    } catch (error) {
      const mockUser: User = {
        id: Date.now().toString(),
        name: name || 'Maya Chen',
        email: email || 'maya.chen@northstarlogistics.com',
        company: 'Northstar Logistics',
        role: 'VP of Revenue Operations',
        token: 'mock_jwt_token_maya_chen_pulse',
      };
      localStorage.setItem('pulse_token', mockUser.token!);
      return mockUser;
    }
  },

  logout: async (): Promise<void> => {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      // Ignore network errors for local logout
    } finally {
      localStorage.removeItem('pulse_token');
    }
  },

  getCurrentUser: async (): Promise<User | null> => {
    const token = localStorage.getItem('pulse_token');
    if (!token) return null;
    try {
      const response = await api.get('/auth/me');
      return response.data;
    } catch (error) {
      return {
        id: '1',
        name: 'Maya Chen',
        email: 'maya.chen@northstarlogistics.com',
        company: 'Northstar Logistics',
        role: 'VP of Revenue Operations',
      };
    }
  },
};
