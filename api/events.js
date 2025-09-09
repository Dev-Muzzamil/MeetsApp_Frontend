
import apiClient from './apiClient';

// Get all events for a specific institution (protected, requires authentication)
export const getAllEvents = async (institutionId) => {
  try {
    const response = await apiClient.get(`/institutions/${institutionId}/events`);
    return response.data;
  } catch (error) {
    console.error("Error fetching events:", error);
    throw error;
  }
};

// Create new event for a specific institution (authentication required)
export const createEvent = async (institutionId, data) => {
  try {
    const response = await apiClient.post(`/institutions/${institutionId}/events`, data);
    return response.data;
  } catch (error) {
    console.error("Error creating event:", error);
    throw error;
  }
};

// Get single event detail
export const getEvent = async (institutionId, eventId) => {
  try {
    const response = await apiClient.get(`/institutions/${institutionId}/events/${eventId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching event:", error);
    throw error;
  }
};

// Update event (authentication required)
export const updateEvent = async (institutionId, eventId, data) => {
  try {
    const response = await apiClient.put(`/institutions/${institutionId}/events/${eventId}`, data);
    return response.data;
  } catch (error) {
    console.error("Error updating event:", error);
    throw error;
  }
};

// Delete event (authentication required)
export const deleteEvent = async (institutionId, eventId) => {
  try {
    const response = await apiClient.delete(`/institutions/${institutionId}/events/${eventId}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting event:", error);
    throw error;
  }
};