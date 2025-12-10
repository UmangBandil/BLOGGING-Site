import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
});

// Add token to requests
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data: any) => API.post('/auth/register', data),
  login: (data: any) => API.post('/auth/login', data),
  getMe: () => API.get('/auth/me'),
};

export const postsAPI = {
  getAll: (page?: number, limit?: number, tag?: string) =>
    API.get('/posts', { params: { page, limit, tag } }),
  getOne: (id: string) => API.get(`/posts/${id}`),
  create: (data: any) => API.post('/posts', data),
  update: (id: string, data: any) => API.put(`/posts/${id}`, data),
  delete: (id: string) => API.delete(`/posts/${id}`),
  like: (id: string) => API.post(`/posts/${id}/like`),
};

export const commentsAPI = {
  create: (postId: string, data: any) => API.post(`/comments/${postId}`, data),
  update: (id: string, data: any) => API.put(`/comments/${id}`, data),
  delete: (id: string) => API.delete(`/comments/${id}`),
  like: (id: string) => API.post(`/comments/${id}/like`),
};

export const usersAPI = {
  getAll: () => API.get('/users'),
  getOne: (id: string) => API.get(`/users/${id}`),
  update: (id: string, data: any) => API.put(`/users/${id}`, data),
  follow: (id: string) => API.post(`/users/${id}/follow`),
};
