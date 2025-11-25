<template>
  <div class="history-container">
    <!-- Header -->
    <header class="header">
      <h1>📜 History CRUD Course</h1>
      <p>Catatan semua aktivitas CRUD yang dilakukan admin</p>
    </header>
    <!-- Not Found -->
    <p class="not-found" v-if="historyData===null">
      Tidak ada riwayat aktivitas ditemukan.
    </p>
    <!-- Content -->
    <div class="content" v-else>
      <!-- Summary Cards -->
      <section class="summary">
        <HistoryCardInfo headingCardInfo="create" :info-length="historyData.history[0]" icon="green"></HistoryCardInfo>
       <HistoryCardInfo headingCardInfo="delete" :info-length="historyData.history[1]" icon="red"></HistoryCardInfo>
       <HistoryCardInfo headingCardInfo="update" :info-length="historyData.history[2]" icon="orange"></HistoryCardInfo>
      </section>
      <!-- CREATE TABLE -->
       <tableHistory  :data-history="historyData.history"></tableHistory>
    </div>
  </div>
</template>
<script setup>
import { onMounted, computed, watchEffect, ref } from "vue";
import { historyStore } from "@/stores/history";
import HistoryCardInfo from "@/components/historyCardInfo.vue";
import tableHistory from "@/components/tableHistory.vue";

// ✅ Panggil store
const historyData = historyStore();
onMounted(()=>{
  historyData.getHistory()
})
</script>

<style scoped>
.history-container {
  padding: 25px;
  max-width: 1200px;
  height: 100%;
  margin: auto;
  font-family: "Inter", Arial, sans-serif;
  color: #333;
  background: #f9fafb;
  border-radius: 12px;
}

/* HEADER */
.header {
  text-align: center;
  margin-bottom: 30px;
}
.header h1 {
  font-size: 28px;
  font-weight: 700;
  color: #222;
  margin-bottom: 5px;
}
.header p {
  color: #666;
  font-size: 15px;
}

/* NOT FOUND */
.not-found {
  text-align: center;
  padding: 40px;
  font-size: 18px;
  color: #999;
}

/* SUMMARY */
.summary {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 30px;
  flex-wrap: wrap;
}
.summary .card {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  flex: 1 1 250px;
  padding: 18px;
  border-radius: 14px;
  color: black;
  font-weight: 600;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}
.summary .card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
}
.summary .card .icon {
  font-size: 30px;
}
.summary .create {
  background: linear-gradient(135deg, #4caf50, #2e7d32);
}
.summary .update {
  background: linear-gradient(135deg, #2196f3, #1565c0);
}
.summary .delete {
  background: linear-gradient(135deg, #f44336, #b71c1c);
}

/* TABLE WRAPPER */
.table-wrapper {
  margin-bottom: 40px;
}
.table-title {
  margin-bottom: 10px;
  font-size: 20px;
  font-weight: 600;
  color: #333;
}

/* TABLE STYLE */
.history-table {
  width: 100%;
  border-collapse: collapse;
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.1);
}
.history-table th,
.history-table td {
  padding: 12px 16px;
  text-align: left;
  border-bottom: 1px solid #eee;
  font-size: 14px;
}
.history-table th {
  background: #f3f4f6;
  font-weight: 600;
  color: #333;
}
.history-table tr:hover {
  background: #f9fafc;
}

/* BADGE STYLES */
.badge {
  padding: 4px 10px;
  border-radius: 20px;
  color: #fff;
  font-size: 12px;
  font-weight: bold;
  text-transform: uppercase;
}
.badge.create {
  background: #4caf50;
}
.badge.update {
  background: #2196f3;
}
.badge.delete {
  background: #f44336;
}

/* RESPONSIVE */
@media (max-width: 768px) {
  .summary {
    flex-direction: column;
    gap: 10px;
  }
  .history-table th,
  .history-table td {
    font-size: 13px;
    padding: 10px;
  }
  .table-title {
    font-size: 18px;
  }
}
</style>
