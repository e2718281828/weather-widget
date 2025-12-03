<template>
  <div class="weather-widget">
    <div class="widget-header">
      <h1 class="widget-title">Weather Widget</h1>
      <button
        class="settings-btn"
        @click="isSettingsOpen = !isSettingsOpen"
        :title="isSettingsOpen ? 'Back to weather' : 'Settings'"
      >
        <svg
          v-if="!isSettingsOpen"
          class="icon"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
          />
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
        <svg
          v-else
          class="icon"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M10 19l-7-7m0 0l7-7m-7 7h18"
          />
        </svg>
      </button>
    </div>

    <div
      v-if="!isSettingsOpen"
      class="weather-view"
    >
      <WeatherCard
        v-for="(weather, index) in weatherStore.cities.value"
        :key="index"
        :city="weather.city"
        :country="weather.country"
        :temperature="weather.temperature"
        :feels-like="weather.feelsLike"
        :description="weather.description"
        :wind-speed="weather.windSpeed"
        :wind-direction="weather.windDirection"
        :pressure="weather.pressure"
        :humidity="weather.humidity"
        :dew-point="weather.dewPoint"
        :visibility="weather.visibility"
      />
    </div>

    <SettingsPanel
      v-else
      :locations="weatherStore.cities.value"
      @close="isSettingsOpen = false"
      @add-location="handleAddLocation"
      @delete-location="weatherStore.removeCity"
      @reorder-locations="weatherStore.reorderCities"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import WeatherCard from './components/WeatherCard.vue';
import SettingsPanel from './components/SettingsPanel.vue';
import { useWeatherStore } from './composables/useWeatherStore';

const weatherStore = useWeatherStore();
const isSettingsOpen = ref(false);

const handleAddLocation = async (city: string) => {
  try {
    await weatherStore.addCity(city);
  } catch (error) {
    console.error('Failed to add city:', error);
  }
};
</script>

<style lang="scss">
@use './styles/index.scss';

.weather-widget {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto,
    'Helvetica Neue', Arial, sans-serif;
  background: white;
  padding: 24px;
  border-radius: 8px;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1),
    0 4px 6px -2px rgba(0, 0, 0, 0.05);
  max-width: 450px;
  margin: 0 auto;
}

.widget-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 2px solid #f3f4f6;
}

.widget-title {
  font-size: 24px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
}

.settings-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: #6b7280;
  padding: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  border-radius: 6px;
}

.settings-btn:hover {
  color: #1f2937;
  background: #f3f4f6;
}

.settings-btn .icon {
  width: 24px;
  height: 24px;
}

.weather-view {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
