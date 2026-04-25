import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.API_URL,
});

// Interceptor: otomatis tambah token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token)
    config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Interceptor: tangkap 401 → redirect login
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  });

export default api;