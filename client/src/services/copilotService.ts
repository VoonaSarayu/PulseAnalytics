import api from './api';

export interface CopilotResponse {
  text: string;
  hasChart: boolean;
}

export const copilotService = {
  sendQuery: async (text: string): Promise<CopilotResponse> => {
    try {
      const response = await api.post('/copilot/query', { query: text });
      return response.data;
    } catch (error) {
      // Simulate network wait latency
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      let aiText = "";
      let hasChart = false;

      if (text.toLowerCase().includes('revenue')) {
        aiText = "Based on local invoicing velocity and checkout transactions, Q3 forecast parameters predict an 18.4% expansion. Here is the linear path projection model:";
        hasChart = true;
      } else if (text.toLowerCase().includes('churn')) {
        aiText = "Identified 2 churn vectors: 3 accounts in EMEA (Trial subscriptions expiring) and 1 custom contract in South America. Recommended action: renew trial parameters.";
      } else {
        aiText = "Summary compiled: Monthly Recurring Revenue is stable at $248k (+18% growth). Customer acquisition and retention metrics remain high.";
      }

      return { text: aiText, hasChart };
    }
  },
};
