import apiClient from './apiClient';

const AUTH_API = '/auth';

// Institution authentication
export const institutionRegister = (data) => 
  apiClient.post(`${AUTH_API}/institute/register`, data);

export const institutionLogin = (data) => 
  apiClient.post(`${AUTH_API}/institute/login`, data);

// SME authentication
export const smeRegister = (data) => 
  apiClient.post(`${AUTH_API}/sme/register`, data);

export const smeLogin = (data) => 
  apiClient.post(`${AUTH_API}/sme/login`, data);