import apiClient from './apiClient';

const INSTITUTION_API = '/institutions';

export const getAllInstitutions = () => apiClient.get(INSTITUTION_API);
export const getInstitution = (id) => apiClient.get(`${INSTITUTION_API}/${id}`);
export const updateInstitution = (id, data) => apiClient.put(`${INSTITUTION_API}/${id}`, data);
export const createInstitution = (data) => apiClient.post(INSTITUTION_API, data);

