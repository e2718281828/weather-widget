import { useFetch } from '@vueuse/core';

const apiKey = '43e0f13ad40564c395848bb0958ce572';

export interface WeatherApiResponse {
  name: string;
  sys: {
    country: string;
  };
  main: {
    temp: number;
    feels_like: number;
    pressure: number;
    humidity: number;
  };
  weather: Array<{
    description: string;
    icon: string;
  }>;
  wind: {
    speed: number;
    deg: number;
  };
  visibility: number;
}

const useWeatherApi = () => {
  const fetchWeather = async (city: string): Promise<WeatherApiResponse> => {
    const { data, error, execute } = useFetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`,
      {
        immediate: false,
      }
    ).json<WeatherApiResponse>();

    await execute();

    if (error.value) {
      throw new Error(error.value || 'Failed to fetch weather data');
    }

    if (!data.value) {
      throw new Error('No data received from weather API');
    }

    return data.value;
  };

  const fetchWeatherByCoords = async (
    latitude: number,
    longitude: number
  ): Promise<WeatherApiResponse> => {
    const { data, error, execute } = useFetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${apiKey}`,
      {
        immediate: false,
      }
    ).json<WeatherApiResponse>();

    await execute();

    if (error.value) {
      throw new Error(error.value || 'Failed to fetch weather data');
    }

    if (!data.value) {
      throw new Error('No data received from weather API');
    }

    return data.value;
  };

  return {
    fetchWeather,
    fetchWeatherByCoords,
  };
};

export default useWeatherApi;
