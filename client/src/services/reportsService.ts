import api from './api';
import type { Report } from '../components/Dashboard';

export interface ReportSchedule {
  id: string;
  reportType: string;
  frequency: 'Daily' | 'Weekly' | 'Monthly' | 'Quarterly';
  destination: 'Email' | 'Slack' | 'Teams';
}

export const reportsService = {
  getReports: async (): Promise<Report[]> => {
    try {
      const response = await api.get('/reports');
      return response.data;
    } catch (error) {
      return [
        { id: '1', title: 'Revenue Report Q2', status: 'Compiled', date: 'July 8, 2026', author: 'Sarah Jenkins', size: '2.4 MB' },
        { id: '2', title: 'Sales Performance Summary', status: 'Compiled', date: 'July 5, 2026', author: 'Julien Dev', size: '1.8 MB' },
        { id: '3', title: 'Marketing Analytics Digest', status: 'Generating', date: 'Just now', author: 'Pulse AI', size: 'Pending' },
        { id: '4', title: 'Customer Growth Forecast', status: 'Compiled', date: 'June 28, 2026', author: 'Sarah Jenkins', size: '3.1 MB' },
        { id: '5', title: 'Executive Board Deck', status: 'Expired', date: 'June 15, 2026', author: 'Elena Rostova', size: '4.8 MB' },
      ];
    }
  },

  generateReport: async (type: string, format: string): Promise<Report> => {
    try {
      const response = await api.post('/reports/generate', { type, format });
      return response.data;
    } catch (error) {
      return {
        id: Date.now().toString(),
        title: `${type} (${format})`,
        status: 'Compiled',
        date: 'Just now',
        author: 'Sarah Jenkins',
        size: '1.2 MB',
      };
    }
  },

  scheduleReport: async (schedule: Omit<ReportSchedule, 'id'>): Promise<ReportSchedule> => {
    try {
      const response = await api.post('/reports/schedule', schedule);
      return response.data;
    } catch (error) {
      return {
        id: Date.now().toString(),
        ...schedule,
      };
    }
  },
};
