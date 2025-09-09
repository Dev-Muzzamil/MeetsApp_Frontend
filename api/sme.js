import apiClient from './apiClient';

const SME_API = '/sme';

// Register SME for an event
export const registerForEvent = (eventId, smeId) =>
  apiClient.post(`${SME_API}/register/${eventId}`, { smeId });

// Get all available events (filtered for SME)
export const getAvailableEvents = () =>
  apiClient.get(`${SME_API}/events/available`);

// Get SME profile
export const getSMEProfile = (smeId) =>
  apiClient.get(`${SME_API}/profile/${smeId}`);

// Get relevant events for SME
export const getRelevantEvents = (smeId) =>
  apiClient.get(`${SME_API}/${smeId}/relevant/events`);

// Get SME's applied events (if implemented in backend)
export const getAppliedEvents = (smeId) =>
  apiClient.get(`${SME_API}/applied-events/${smeId}`);