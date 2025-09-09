import axios from 'axios';
import { BASE_URL } from "@env";
import { AuthStorage } from '../utils/authStorage';

// Create axios instance with configuration
const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 15000, // Increased timeout for mobile networks
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  // Add mobile-specific configurations
  adapter: ['xhr', 'http'], // Prefer xhr for mobile
});

// Add request interceptor for debugging and authentication
apiClient.interceptors.request.use(
  (config) => {
    console.log(`Making request to: ${config.baseURL}${config.url}`);
    
    // Skip authentication for registration and login endpoints
    const publicEndpoints = [
      '/auth/institute/register',
      '/auth/sme/register', 
      '/auth/institute/login',
      '/auth/sme/login'
    ];
    
    const isPublicEndpoint = publicEndpoints.some(endpoint => 
      config.url.includes(endpoint)
    );
    
    if (!isPublicEndpoint) {
      // Add authentication token if available
      const token = AuthStorage.getToken();
      const user = AuthStorage.getUser();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
        console.log('Added auth token to request');
        console.log('Current user ID:', user?._id);
        console.log('Request URL contains institution ID:', config.url.includes('/institutions/'));
        if (config.url.includes('/institutions/')) {
          const urlParts = config.url.split('/');
          const institutionIdInUrl = urlParts[urlParts.indexOf('institutions') + 1];
          console.log('Institution ID in URL:', institutionIdInUrl);
          console.log('User ID matches URL ID:', user?._id === institutionIdInUrl);
        }
      } else {
        console.log('No auth token available');
      }
    } else {
      console.log('Skipping auth token for public endpoint');
    }
    
    console.log('Request config:', config);
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Add response interceptor for debugging
apiClient.interceptors.response.use(
  (response) => {
    console.log('Response received:', response.status, response.data);
    return response;
  },
  (error) => {
    console.error('Response error:', error);
    if (error.response?.status === 401) {
      console.error('Authentication failed - clearing stored auth data');
      AuthStorage.clearAuth();
    }
    if (error.code === 'NETWORK_ERROR') {
      console.error('Network Error - Check if backend is running and accessible');
    }
    if (error.code === 'ECONNABORTED') {
      console.error('Request timeout - Check network connectivity');
    }
    return Promise.reject(error);
  }
);

export default apiClient;
