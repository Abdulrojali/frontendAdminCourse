<!-- src/components/Loader.vue -->
<template>
  <div v-if="show" class="overlay">
    <div class="spinner"></div>
    <p class="text">Sedang memproses...</p>
  </div>
</template>

<script setup>
defineProps({
  show: {
    type: Boolean,
    required: true,
  },
});
</script>

<style scoped>
.overlay {
  position: fixed;
  inset: 0; /* full screen */
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  animation: fadeIn 0.3s ease-in-out;
}

.spinner {
  border: 6px solid rgba(255, 255, 255, 0.2);
  border-top: 6px solid #fff;
  border-radius: 50%;
  width: 60px;
  height: 60px;
  animation: spin 1s linear infinite;
}

.text {
  margin-top: 12px;
  font-size: 16px;
  color: #fff;
  animation: pulse 1.2s infinite;
}

/* Animations */
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes fadeIn {
  from { opacity: 0 }
  to { opacity: 1 }
}

@keyframes pulse {
  0%, 100% { opacity: 1 }
  50% { opacity: 0.5 }
}
</style>
