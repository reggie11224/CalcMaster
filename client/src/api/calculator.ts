import api from './api';

// Description: Perform a mathematical calculation
// Endpoint: POST /api/calculate
// Request: { expression: string }
// Response: { expression: string, result: string }
export const performCalculation = async (expression: string) => {
  try {
    const response = await api.post('/api/calculate', { expression });
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.error || error.message);
  }
};

// Description: Get calculation history (last 10 calculations)
// Endpoint: GET /api/history
// Request: {}
// Response: { history: Array<{ _id: string, expression: string, result: string, timestamp: string }> }
export const getCalculationHistory = async () => {
  try {
    const response = await api.get('/api/history');
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.error || error.message);
  }
};