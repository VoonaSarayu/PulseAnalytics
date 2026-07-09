import api from './api';

export interface RegionalShare {
  region: string;
  share: number;
  revenue: string;
}

export interface AnalyticalTrend {
  label: string;
  value: number;
  forecast?: number;
  lowerBound?: number;
  upperBound?: number;
}

export const analyticsService = {
  getHistoricalTrends: async (): Promise<AnalyticalTrend[]> => {
    try {
      const response = await api.get('/analytics/trends');
      return response.data;
    } catch (error) {
      // Mock data matching predictive area projections
      return [
        { label: 'Jan', value: 182, forecast: 182, lowerBound: 182, upperBound: 182 },
        { label: 'Feb', value: 198, forecast: 198, lowerBound: 198, upperBound: 198 },
        { label: 'Mar', value: 214, forecast: 214, lowerBound: 214, upperBound: 214 },
        { label: 'Apr', value: 231, forecast: 231, lowerBound: 231, upperBound: 231 },
        { label: 'May', value: 248, forecast: 248, lowerBound: 248, upperBound: 248 },
        { label: 'Jun', value: 267, forecast: 267, lowerBound: 267, upperBound: 267 },
        { label: 'Jul', value: 289, forecast: 289, lowerBound: 289, upperBound: 289 },
        { label: 'Aug', value: 0, forecast: 312, lowerBound: 284, upperBound: 340 },
        { label: 'Sep', value: 0, forecast: 338, lowerBound: 300, upperBound: 372 },
        { label: 'Oct', value: 0, forecast: 364, lowerBound: 318, upperBound: 405 },
      ];
    }
  },

  getRegionalShare: async (): Promise<RegionalShare[]> => {
    try {
      const response = await api.get('/analytics/regions');
      return response.data;
    } catch (error) {
      return [
        { region: 'North America', share: 41, revenue: '$1.57M' },
        { region: 'European Union', share: 33, revenue: '$1.26M' },
        { region: 'Asia Pacific', share: 17, revenue: '$650K' },
        { region: 'Latin America', share: 9, revenue: '$345K' },
      ];
    }
  },
};
