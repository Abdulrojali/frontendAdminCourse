<template>
  <div class="slider">
    <!-- Container -->
    <div
      class="slides"
      :style="{ transform: `translateX(-${currentIndex * 100}%)` }"
    >
      <div class="slide" v-for="(image, index) in images" :key="index">
        <img :src="image" alt="Course banner" />
      </div>
    </div>

    <!-- Indikator -->
    <div class="dots">
      <span
        v-for="(image, index) in images"
        :key="index"
        class="dot"
        :class="{ active: index === currentIndex }"
        @click="goToSlide(index)"
      ></span>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

// 🔹 Gambar banner bertema course / e-learning (bebas lisensi)
const images = [
  'https://images.pexels.com/photos/4145193/pexels-photo-4145193.jpeg?auto=compress&cs=tinysrgb&w=1200', // orang belajar online
  'https://images.pexels.com/photos/5212331/pexels-photo-5212331.jpeg?auto=compress&cs=tinysrgb&w=1200', // promosi kursus
  'https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg?auto=compress&cs=tinysrgb&w=1200', // belajar di laptop
  'https://images.pexels.com/photos/4144222/pexels-photo-4144222.jpeg?auto=compress&cs=tinysrgb&w=1200', // kelas online
  'https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg?auto=compress&cs=tinysrgb&w=1200' // diskon course/banner promo
]

const currentIndex = ref(0)
let interval = null

// Ganti slide otomatis
const nextSlide = () => {
  currentIndex.value = (currentIndex.value + 1) % images.length
}

// Klik indikator (dot)
const goToSlide = (index) => {
  currentIndex.value = index
}

// Auto-slide setiap 3 detik
onMounted(() => {
  interval = setInterval(nextSlide, 3000)
})
onUnmounted(() => {
  clearInterval(interval)
})
</script>

<style scoped>
* {
  padding: 0;
  margin: 0;
  box-sizing: border-box;
}

.slider {
  position: relative;
  width: 100%;
  height: 35vh;
  margin: 2rem auto;
  overflow: hidden;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
}

.slides {
  display: flex;
  transition: transform 0.8s ease-in-out;
  width: 100%;
  height: 100%;
}

.slide {
  min-width: 100%;
  height: 100%;
}

.slide img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  
}

/* Dots indicator */
.dots {
  text-align: center;
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
}

.dot {
  height: 10px;
  width: 10px;
  margin: 0 5px;
  background-color: rgba(255, 255, 255, 0.5);
  border-radius: 50%;
  display: inline-block;
  transition: background-color 0.3s;
  cursor: pointer;
}

.dot.active {
  background-color: white;
}
</style>
