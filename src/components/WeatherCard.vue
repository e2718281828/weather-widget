<template>
  <div class="weather-card">
    <div class="header">
      <h2 class="location">{{ city }}, {{ country }}</h2>
    </div>

    <div class="main-weather">
      <div class="temperature">{{ temperature }}°C</div>
    </div>

    <p class="description">{{ description }}</p>
    <div class="details">
      <div class="detail-row">
        <div class="detail-item">
          <span>{{ windSpeed }}m/s {{ windDirection }}</span>
        </div>
        <div class="detail-item">
          <span>{{ pressure }}hPa</span>
        </div>
      </div>

      <div class="detail-row">
        <span>Humidity: {{ humidity }}%</span>
        <span>Dew point: {{ dewPoint }}°C</span>
      </div>

      <div class="detail-row">
        <span>Visibility: {{ visibility }}km</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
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
}>();
</script>

<style scoped>
.weather-card {
  background: #f9fafb;
  padding: 24px;
  margin-bottom: 16px;
  max-width: 400px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
}

.location {
  font-size: 20px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

.main-weather {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-bottom: 24px;
}

.weather-icon {
  width: 80px;
  height: 80px;
}

.weather-icon svg {
  width: 100%;
  height: 100%;
}

.temperature {
  font-size: 56px;
  font-weight: 700;
  color: #1f2937;
  line-height: 1;
}

.description {
  color: #6b7280;
  font-size: 15px;
  margin: 0 0 24px 0;
}

.details {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.detail-row {
  display: flex;
  gap: 16px;
  color: #374151;
  font-size: 14px;
}

.detail-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.detail-icon {
  width: 18px;
  height: 18px;
}
</style>
