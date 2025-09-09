import apiClient from './apiClient';

// SME Interest API functions
export const createInterest = async (eventId, message = '') => {
  return apiClient.post('/interests/apply', { eventId, message });
};

export const getSMEInterests = async () => {
  return apiClient.get('/interests/my-interests');
};

export const getInstitutionInterests = async (status = null) => {
  const params = status ? { status } : {};
  return apiClient.get('/interests/institution', { params });
};

export const reviewInterest = async (interestId, action, message = '') => {
  return apiClient.put(`/interests/${interestId}/review`, { action, message });
};

export const getInterestDetails = async (interestId) => {
  return apiClient.get(`/interests/${interestId}`);
};
