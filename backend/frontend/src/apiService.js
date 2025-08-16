import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://127.0.0.1:8000', 
  headers: {
    'Content-Type': 'application/json',
  },
});

// Preguntar a phi-3.5 con CORS correcto
export const askPhi = async (question) => {
  try {
    const response = await apiClient.post('/ask/', { question }, {
      headers: { 'Content-Type': 'application/json' },
      withCredentials: true,  // Asegura que se envíen cookies si es necesario
    });
    return response.data;
  } catch (error) {
    console.error('Error asking phi:', error.response?.data || error.message);
    throw error;
  }
};
