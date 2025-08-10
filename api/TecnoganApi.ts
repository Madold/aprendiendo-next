import axios from 'axios';
import { getAuthCookies } from '@/lib/cookies';

export const TecnoganApi = axios.create({
    baseURL: "http://powerstream.website:8080/"
});

// Interceptor para agregar el token de autenticación automáticamente
TecnoganApi.interceptors.request.use((config) => {
  const { accessToken } = getAuthCookies();
  
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Interceptor para manejar errores de autenticación
TecnoganApi.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Token expirado o inválido
      console.log('Token expirado, redirigiendo a login...');
      // Aquí podrías implementar refresh token si lo necesitas
      window.location.href = '/auth/login';
    }
    return Promise.reject(error);
  }
);
