import apiClient from './apiClient';

// Fetch all topics
export const getAllTopics = async () => {
  try {
    const response = await apiClient.get('/topics');
    return response.data.data;
  } catch (error) {
    console.error('Error fetching topics:', error);
    throw error;
  }
};
