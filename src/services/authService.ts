import { apiClient } from '../api/axios';

export interface User {
  id: string;
  name: string;
  role: 'admin' | 'manager';
}

export interface AuthResponse {
  user: User;
  token: string;
}

export const authService = {
  async login(loginId: string, password: string): Promise<AuthResponse> {
    // We now hit the real Express backend
    const response = await apiClient.post('/auth/login', { loginId, password });
    
    // Our backend controller wraps the response in a 'data' object:
    // { success: true, data: { token: '...', user: { ... } } }
    return response.data.data;
  }
};