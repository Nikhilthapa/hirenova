import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface ApiResponse<T = any> {
  data?: T;
  error?: string;
  message?: string;
}

export const post = async <T = any>(
  url: string,
  data: any
): Promise<ApiResponse<T>> => {
  try {
    const response = await api.post<T>(url, data);
    return { data: response.data };
  } catch (error: any) {
    return {
      error: error.response?.data?.message || error.message || 'An error occurred',
    };
  }
};

export default api;

