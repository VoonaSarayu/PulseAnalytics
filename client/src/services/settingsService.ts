import api from './api';

export interface ApiKey {
  key: string;
  created: string;
  status: string;
}

export interface WorkspaceSettings {
  workspaceName: string;
  timezone: string;
  integrations: {
    Stripe: boolean;
    Slack: boolean;
    HubSpot: boolean;
    Salesforce: boolean;
    GoogleAnalytics: boolean;
    Teams: boolean;
    Notion: boolean;
    Zapier: boolean;
  };
}

export const settingsService = {
  getWorkspaceSettings: async (): Promise<WorkspaceSettings> => {
    try {
      const response = await api.get('/settings/workspace');
      return response.data;
    } catch (error) {
      return {
        workspaceName: 'Acme Inc.',
        timezone: 'GMT -5:00 Eastern Time',
        integrations: {
          Stripe: true,
          Slack: true,
          HubSpot: false,
          Salesforce: false,
          GoogleAnalytics: true,
          Teams: false,
          Notion: true,
          Zapier: false,
        },
      };
    }
  },

  updateWorkspaceSettings: async (settings: Partial<WorkspaceSettings>): Promise<WorkspaceSettings> => {
    try {
      const response = await api.patch('/settings/workspace', settings);
      return response.data;
    } catch (error) {
      return {
        workspaceName: settings.workspaceName || 'Acme Inc.',
        timezone: settings.timezone || 'GMT -5:00 Eastern Time',
        integrations: settings.integrations as any || {
          Stripe: true,
          Slack: true,
          HubSpot: false,
          Salesforce: false,
          GoogleAnalytics: true,
          Teams: false,
          Notion: true,
          Zapier: false,
        },
      };
    }
  },

  getApiKeys: async (): Promise<ApiKey[]> => {
    try {
      const response = await api.get('/settings/apikeys');
      return response.data;
    } catch (error) {
      return [
        { key: 'pk_live_4812...9548', created: 'July 2026', status: 'Active' },
      ];
    }
  },

  generateApiKey: async (): Promise<ApiKey> => {
    try {
      const response = await api.post('/settings/apikeys');
      return response.data;
    } catch (error) {
      const random = Math.floor(Math.random() * 9000) + 1000;
      return {
        key: `pk_live_${random}...${random + 500}`,
        created: 'Just now',
        status: 'Active',
      };
    }
  },

  revokeApiKey: async (key: string): Promise<void> => {
    try {
      await api.delete(`/settings/apikeys/${key}`);
    } catch (error) {
      // Ignore network errors for local state manipulation
    }
  },
};
