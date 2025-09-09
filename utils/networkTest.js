import { BASE_URL } from "@env";

export const testNetworkConnection = async () => {
  console.log('Testing network connection...');
  console.log('BASE_URL:', BASE_URL);
  
  try {
    // Test with fetch first
    console.log('Testing with fetch...');
    const fetchResponse = await fetch(`${BASE_URL}/`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    const fetchData = await fetchResponse.json();
    console.log('Fetch success:', fetchData);
    return { success: true, method: 'fetch', data: fetchData };
    
  } catch (fetchError) {
    console.error('Fetch failed:', fetchError);
    
    try {
      // Test with axios
      console.log('Testing with axios...');
      const axios = require('axios');
      const axiosResponse = await axios.get(`${BASE_URL}/`);
      console.log('Axios success:', axiosResponse.data);
      return { success: true, method: 'axios', data: axiosResponse.data };
      
    } catch (axiosError) {
      console.error('Axios failed:', axiosError);
      return { 
        success: false, 
        fetchError: fetchError.message, 
        axiosError: axiosError.message 
      };
    }
  }
};
