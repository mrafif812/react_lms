import axios from 'axios';

const baseUrl = 'https://react_crud.com/api';

const api = axios.create({
    baseURL: baseUrl,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor: Handle 401s (e.g., token expired)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && error.response?.status === 403) {
      localStorage.removeItem('accessToken');
    }
    return Promise.reject(error);
  }
);

export default api;