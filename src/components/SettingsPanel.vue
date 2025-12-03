<template>
  <div class="settings-panel">
    <div class="header">
      <h2 class="title">Settings</h2>
    </div>

    <div class="location-list">
      <div
        v-for="(location, index) in locations"
        :key="index"
        class="location-item"
        draggable="true"
        @dragstart="onDragStart(index, $event)"
        @dragover.prevent="onDragOver(index)"
        @drop="onDrop(index)"
        @dragend="onDragEnd"
      >
        <div class="drag-handle">
          <svg
            class="icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </div>
        <span class="location-name"
          >{{ location.city }}, {{ location.country }}</span
        >
        <button
          class="delete-btn"
          @click="deleteLocation(index)"
        >
          <svg
            class="icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      </div>
    </div>

    <div class="add-location">
      <label class="add-label">Add Location:</label>
      <div class="add-input-wrapper">
        <input
          v-model="newLocation"
          type="text"
          class="add-input"
          placeholder="New City"
          @keyup.enter="addLocation"
        />
        <button
          class="add-btn"
          @click="addLocation"
        >
          <svg
            class="icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { WeatherData } from '../composables/useWeatherStore';

const props = defineProps<{
  locations: WeatherData[];
}>();

const emit = defineEmits<{
  addLocation: [city: string];
  deleteLocation: [index: number];
  reorderLocations: [oldIndex: number, newIndex: number];
}>();

const newLocation = ref('');
const draggedIndex = ref<number | null>(null);

const onDragStart = (index: number, event: DragEvent) => {
  draggedIndex.value = index;
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = 'move';
  }
};

const onDragOver = (index: number) => {};

const onDrop = (dropIndex: number) => {
  if (draggedIndex.value !== null && draggedIndex.value !== dropIndex) {
    emit('reorderLocations', draggedIndex.value, dropIndex);
  }
};

const onDragEnd = () => {
  draggedIndex.value = null;
};

const addLocation = () => {
  if (newLocation.value.trim()) {
    emit('addLocation', newLocation.value.trim());
    newLocation.value = '';
  }
};

const deleteLocation = (index: number) => {
  emit('deleteLocation', index);
};
</script>

<style scoped>
.settings-panel {
  background: white;
  padding: 24px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
}

.title {
  font-size: 24px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

.location-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 32px;
}

.location-item {
  background: #f3f4f6;
  border-radius: 8px;
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: move;
  transition: background 0.2s;
}

.location-item:hover {
  background: #e5e7eb;
}

.drag-handle {
  color: #6b7280;
  cursor: grab;
  display: flex;
  align-items: center;
}

.drag-handle:active {
  cursor: grabbing;
}

.drag-handle .icon {
  width: 20px;
  height: 20px;
}

.location-name {
  flex: 1;
  font-size: 15px;
  color: #1f2937;
  font-weight: 500;
}

.delete-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: #6b7280;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.2s;
}

.delete-btn:hover {
  color: #ef4444;
}

.delete-btn .icon {
  width: 20px;
  height: 20px;
}

.add-location {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.add-label {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
}

.add-input-wrapper {
  display: flex;
  gap: 8px;
}

.add-input {
  flex: 1;
  padding: 12px 16px;
  border: 2px solid #3b82f6;
  border-radius: 8px;
  font-size: 15px;
  outline: none;
  transition: border-color 0.2s;
}

.add-input:focus {
  border-color: #2563eb;
}

.add-input::placeholder {
  color: #9ca3af;
}

.add-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: #1f2937;
  padding: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.2s;
}

.add-btn:hover {
  color: #3b82f6;
}

.add-btn .icon {
  width: 24px;
  height: 24px;
}
</style>
