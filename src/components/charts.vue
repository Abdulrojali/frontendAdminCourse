<template>
  <div class="chart-container">
    <div v-if="history.loading">Memuat data...</div>
    <div v-else-if="history.error">{{ history.error }}</div>
    <div v-else-if="!chartData.labels.length">Tidak ada data.</div>
    <Bar v-else :data="chartData" :options="chartOptions" />
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { historyStore } from '@/stores/history'
import { Bar } from 'vue-chartjs'
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from 'chart.js'

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)

const history = historyStore()

onMounted(() => {
  if (!history.latestAllHistory.length) {
    history.getAllHistory()
  }
})

const chartData = computed(() => {
  const data = history.latestAllHistory

  if (!Array.isArray(data) || data.length === 0) {
    return { labels: [], datasets: [] }
  }

  const countByType = data.reduce((acc, item) => {
    const type = item.type || 'unknown'
    acc[type] = (acc[type] || 0) + 1
    return acc
  }, {})

  return {
    labels: Object.keys(countByType),
    datasets: [
      {
        label: 'Jumlah Aktivitas',
        data: Object.values(countByType),
        backgroundColor: ['#42A5F5', '#66BB6A', '#FFA726'],
        borderRadius: 10,
        barThickness: 60,      // 🔹 tebal batang
        maxBarThickness: 80,   // 🔹 batas maksimal
        categoryPercentage: 0.6, // 🔹 jarak antar kategori
        barPercentage: 0.9       // 🔹 proporsi batang di dalam kategori
      }
    ]
  }
})

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    title: {
      display: true,
      text: 'Grafik Aktivitas Course (Create, Update, Delete)',
      font: { size: 18 }
    }
  },
  scales: {
    x: {
      grid: {
        display: false
      },
      ticks: {
        font: { size: 14 }
      }
    },
    y: {
      beginAtZero: true,
      ticks: {
        stepSize: 1
      }
    }
  }
}
</script>

<style scoped>
.chart-container {
  width: 80%;
  height: 35vh;
  margin: auto;
  border: 1px solid #ccc;
  padding: 1rem;
  box-sizing: border-box;
}
</style>
