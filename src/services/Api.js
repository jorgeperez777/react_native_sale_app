import axios from 'axios';
import { API_URL, API_KEY } from '../environments';

export function getAxiosInstance({ baseURL = null, token = null } = {}) {
  const axiosInstace = axios.create({
    baseURL: baseURL || API_URL,
    headers: {
      Accept: 'application/json',
      'Content-type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'api-key': API_KEY,
      ...(!!token && { Authorization: `Bearer ${token}` }),
    },
  });

  axiosInstace.interceptors.response.use(
    response => response,
    error => {
      const hasErrors = error.response?.data?.errors;
      const message = hasErrors ? hasErrors.join(', ') : error.message;
      return Promise.reject({ code: error.code, message });
    },
  );

  return axiosInstace;
}
