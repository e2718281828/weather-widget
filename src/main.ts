import { defineCustomElement } from 'vue';
import App from './App.vue';

// Convert the Vue component into a Web Component
const WeatherWidget = defineCustomElement(App);

// Register the custom element
// Check if it's already defined to avoid errors on re-initialization
if (!customElements.get('weather-widget')) {
  customElements.define('weather-widget', WeatherWidget);
}

// Auto-mount logic if the script is included and the tag exists
// This is optional, but helpful for simple usage
document.addEventListener('DOMContentLoaded', () => {
  // Logic to ensure the widget is ready if needed
  console.log('Weather Widget loaded');
});
