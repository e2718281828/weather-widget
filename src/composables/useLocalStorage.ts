import type { WeatherData } from './useWeatherStore';

const STORAGE_KEY = 'weather-widget-config';

export interface WidgetConfig {
  cities: WeatherData[];
  hasLoadedBefore: boolean;
}

export function useLocalStorage() {
  const saveConfig = (config: WidgetConfig): void => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch (error) {
      console.error('Failed to save configuration to local storage:', error);
    }
  };

  const loadConfig = (): WidgetConfig | null => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error('Failed to load configuration from local storage:', error);
    }
    return null;
  };

  const clearConfig = (): void => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Failed to clear configuration from local storage:', error);
    }
  };

  return {
    saveConfig,
    loadConfig,
    clearConfig,
  };
}
