import axios from 'axios';

const API = axios.create({ baseURL: process.env.REACT_APP_API_URL || 'http://localhost:3002/api' });

API.interceptors.request.use(config => {
  return config;
}, error => {
  return Promise.reject(error);
});

const setToken = (token) => {
  if (token) {
    API.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete API.defaults.headers.common['Authorization'];
  }
};

const api = {
  get: API.get.bind(API),
  post: API.post.bind(API),
  put: API.put.bind(API),
  delete: API.delete.bind(API),
  patch: API.patch.bind(API),
  setToken
};

export default api;