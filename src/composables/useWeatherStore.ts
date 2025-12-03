import { ref, computed, onMounted, watch } from 'vue';
import useWeatherApi, { type WeatherApiResponse } from './useWeatherApi';
import { useLocalStorage } from './useLocalStorage';
import { useGeolocation } from './useGeolocation';

export interface WeatherData {
  city: string;
  country: string;
  temperature: number;
  feelsLike: number;
  description: string;
  windSpeed: number;
  windDirection: string;
  pressure: number;
  humidity: number;
  dewPoint: number;
  visibility: number;
  icon?: string;
}

function getWindDirection(deg: number): string {
  const directions = [
    'N',
    'NNE',
    'NE',
    'ENE',
    'E',
    'ESE',
    'SE',
    'SSE',
    'S',
    'SSW',
    'SW',
    'WSW',
    'W',
    'WNW',
    'NW',
    'NNW',
  ];
  const index = Math.round(deg / 22.5) % 16;
  return directions[index];
}

function formatWeatherData(apiData: WeatherApiResponse): WeatherData {
  return {
    city: apiData.name,
    country: apiData.sys.country,
    temperature: Math.round(apiData.main.temp),
    feelsLike: Math.round(apiData.main.feels_like),
    description: apiData.weather[0].description,
    windSpeed: apiData.wind.speed,
    windDirection: getWindDirection(apiData.wind.deg),
    pressure: apiData.main.pressure,
    humidity: apiData.main.humidity,
    dewPoint: 0,
    visibility: apiData.visibility / 1000,
    icon: apiData.weather[0].icon,
  };
}

export function useWeatherStore() {
  const cities = ref<WeatherData[]>([]);
  const loading = ref<boolean>(false);
  const error = ref<string | null>(null);

  const { fetchWeather, fetchWeatherByCoords } = useWeatherApi();
  const { saveConfig, loadConfig } = useLocalStorage();
  const { getCurrentPosition } = useGeolocation();

  const fetchCityWeather = async (cityName: string): Promise<void> => {
    try {
      loading.value = true;
      error.value = null;

      const apiData = await fetchWeather(cityName);
      const formatted = formatWeatherData(apiData);

      const existingIndex = cities.value.findIndex(
        (c) => c.city.toLowerCase() === formatted.city.toLowerCase()
      );

      if (existingIndex !== -1) {
        cities.value[existingIndex] = formatted;
      } else {
        cities.value.push(formatted);
      }
    } catch (err) {
      error.value =
        err instanceof Error ? err.message : 'Failed to fetch weather data';
      console.error('Error fetching weather data:', err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const fetchWeatherByLocation = async (): Promise<void> => {
    try {
      loading.value = true;
      error.value = null;

      const position = await getCurrentPosition();
      const apiData = await fetchWeatherByCoords(
        position.latitude,
        position.longitude
      );
      const formatted = formatWeatherData(apiData);

      const existingIndex = cities.value.findIndex(
        (c) => c.city.toLowerCase() === formatted.city.toLowerCase()
      );

      if (existingIndex !== -1) {
        cities.value[existingIndex] = formatted;
      } else {
        cities.value.push(formatted);
      }
    } catch (err) {
      error.value =
        err instanceof Error ? err.message : 'Failed to fetch location weather';
      console.error('Error fetching location weather:', err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  watch(
    cities,
    (newCities) => {
      saveConfig({
        cities: newCities,
        hasLoadedBefore: true,
      });
    },
    { deep: true }
  );

  onMounted(async () => {
    try {
      const savedConfig = loadConfig();

      if (
        savedConfig &&
        savedConfig.hasLoadedBefore &&
        savedConfig.cities.length > 0
      ) {
        cities.value = savedConfig.cities;

        try {
          await Promise.all(
            savedConfig.cities.map((city) => fetchCityWeather(city.city))
          );
        } catch (err) {
          console.error('Error refreshing saved cities:', err);
        }
      } else {
        try {
          await fetchWeatherByLocation();
        } catch (err) {
          console.error('Error fetching location weather:', err);
          await Promise.all([
            fetchCityWeather('London'),
            fetchCityWeather('Moscow'),
          ]);
        }
      }
    } catch (err) {
      console.error('Error during initialization:', err);
    }
  });

  const addCity = async (cityData: WeatherData | string): Promise<void> => {
    if (typeof cityData === 'string') {
      await fetchCityWeather(cityData);
    } else {
      cities.value.push(cityData);
    }
  };

  const removeCity = (index: number): void => {
    cities.value.splice(index, 1);
  };

  const reorderCities = (oldIndex: number, newIndex: number): void => {
    const [movedCity] = cities.value.splice(oldIndex, 1);
    cities.value.splice(newIndex, 0, movedCity);
  };

  return {
    cities: computed(() => cities.value),
    loading: computed(() => loading.value),
    error: computed(() => error.value),
    addCity,
    removeCity,
    reorderCities,
    fetchCityWeather,
  };
}
