import api from './api';

export interface Customer {
  id: string;
  name: string;
  email: string;
  company: string;
  status: 'Active' | 'Churn Risk' | 'Inactive';
  value: string;
  activity: string;
  industry: string;
  mrr: number;
}

export const customersService = {
  getCustomers: async (): Promise<Customer[]> => {
    try {
      const response = await api.get('/customers');
      return response.data;
    } catch (error) {
      // Mock CRM list matching layout styles
      return [
        { id: '1', name: 'Daniel Brooks', email: 'daniel.brooks@stelarhealth.com', company: 'Stelar Health', status: 'Active', value: '$42,800', activity: 'High', industry: 'Healthcare', mrr: 3560 },
        { id: '2', name: 'Nadia Patel', email: 'nadia.patel@auroraenergy.co', company: 'Aurora Energy', status: 'Active', value: '$31,200', activity: 'High', industry: 'Energy', mrr: 2600 },
        { id: '3', name: 'Luca Romano', email: 'luca.romano@bluepeak.io', company: 'BluePeak', status: 'Churn Risk', value: '$14,900', activity: 'Medium', industry: 'Logistics', mrr: 1240 },
        { id: '4', name: 'Priya Shah', email: 'priya.shah@harborretail.com', company: 'Harbor Retail', status: 'Inactive', value: '$0', activity: 'Low', industry: 'Retail', mrr: 0 },
        { id: '5', name: 'Owen Grant', email: 'owen.grant@vantageai.com', company: 'Vantage AI', status: 'Active', value: '$58,400', activity: 'High', industry: 'SaaS / Enterprise', mrr: 4870 },
      ];
    }
  },

  addCustomer: async (customer: Omit<Customer, 'id'>): Promise<Customer> => {
    try {
      const response = await api.post('/customers', customer);
      return response.data;
    } catch (error) {
      return {
        id: Date.now().toString(),
        ...customer,
      };
    }
  },

  deleteCustomer: async (id: string): Promise<void> => {
    try {
      await api.delete(`/customers/${id}`);
    } catch (error) {
      // Ignore network errors for local state modifications
    }
  },
};
