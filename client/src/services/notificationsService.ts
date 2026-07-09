import api from './api';

export interface AlertNotification {
  text: string;
  date: string;
  type: 'Critical' | 'Warning' | 'Milestone';
  color: string;
}

export const notificationsService = {
  getNotifications: async (): Promise<AlertNotification[]> => {
    try {
      const response = await api.get('/notifications');
      return response.data;
    } catch (error) {
      return [
        { text: 'EMEA payment gateway latency exceeded the 90-second threshold', date: '5m ago', type: 'Critical', color: 'bg-[#FF5A5F]/15 border-[#FF5A5F]/20 text-[#FF5A5F]' },
        { text: 'Revenue anomaly detected in the Nordics region', date: '1h ago', type: 'Warning', color: 'bg-[#F7B500]/15 border-[#F7B500]/20 text-[#F7B500]' },
        { text: 'Northstar Logistics workspace reached 12,000 active monthly users', date: '4h ago', type: 'Milestone', color: 'bg-[#30D158]/15 border-[#30D158]/20 text-[#30D158]' },
      ];
    }
  },
};
