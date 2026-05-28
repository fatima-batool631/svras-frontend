import axios from 'axios';

const api = axios.create({
  baseURL: 'https://app-backend-rho-weld.vercel.app',
});

let getToken = () => null;
let onUnauthorized = () => {};

export const setupApi = (tokenGetter, logoutHandler) => {
  getToken = tokenGetter;
  onUnauthorized = logoutHandler;
};

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      onUnauthorized();
    }
    return Promise.reject(error);
  }
);

export default api;
