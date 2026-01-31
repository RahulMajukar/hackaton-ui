import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

export const askQuestion = async (question) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/ask`,
      { question },
      {
        headers: {
          'Content-Type': 'application/json',
        },
        timeout: 30000, // 30 second timeout
      }
    );
    
    if (!response.data.success) {
      throw new Error('API returned unsuccessful response');
    }
    
    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    if (error.code === 'ECONNABORTED') {
      throw new Error('Request timed out. Please try again.');
    }
    if (error.response) {
      if (error.response.status === 400) throw new Error('Invalid question format');
      if (error.response.status === 500) throw new Error('Server error. Please try again later.');
    }
    throw new Error(error.message || 'Failed to get response. Please try again.');
  }
};