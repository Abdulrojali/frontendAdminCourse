<template>
  <div class="home-container">
    <!-- Header -->
    <header class="header">
      <h1>Dashboard Home</h1>
      <p>Selamat datang di halaman admin</p>
    </header>

  <!--  Statistik Utama -->
     <section class="section-1">
      <sectionLatestHistory :historyData="latestAllHistory[2]" nameHeading="course terhapus"></sectionLatestHistory>
      <sectionLatestHistory :historyData="latestAllHistory[1]" nameHeading="course update"></sectionLatestHistory>
      <sectionLatestHistory :historyData="latestAllHistory[0]" nameHeading="course baru"></sectionLatestHistory>
      <historyTotalCourse :lengthDataAdmin="lengthDataByAdmin"></historyTotalCourse>
    </section>
    <section class="section-2">
      <charts></charts>
    </section>
    <div class="section-3">
      <imgslider></imgslider>
    </div>
  </div>
</template>
<script setup>
import sectionLatestHistory from '@/components/sectionLatestHistory.vue';
import historyTotalCourse from '@/components/historyTotalCourse.vue';
import imgslider from '@/components/imgslider.vue';
import charts from '@/components/charts.vue';

import { onMounted,onUnmounted, computed } from 'vue'
import { historyStore } from '@/stores/history'
import { courseStore } from '@/stores/courses';
import { storeToRefs } from 'pinia';
const  formatDate=function(date){
      if (!date) return "-";
      return new Date(date).toLocaleString("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    }
const historyData = historyStore()
const coursesData= courseStore()
const {latestAllHistory}=storeToRefs(historyData)
const {lengthDataByAdmin}=storeToRefs(coursesData)

onMounted(()=>{
  coursesData.getCourseByAdmin()
  historyData.getAllHistory()
})

</script>

<style scoped>
.red{
  color: red;
}
.green{
  color:green;
}
.orange{
  color: orange;
}
.listcard{
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  list-style-type: none;
  gap: 0;
}
.listcard li p{
    color: black;
}
.listcard li .date{
  font-size: .3em;
}
.home-container {
  padding: 20px;
  font-family: Arial, sans-serif;
  height: 100%;
  display: flex;
  flex-direction: column;
}

/* Header */
.header {
  text-align: center;
  margin-bottom: 30px;
}
.header h1 {
  margin: 0;
  font-size: 28px;
  color: #333;
}
.header p {
  color: #666;
  margin-top: 5px;
}

/* Section 1 */
.section-1 {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  margin-bottom: 20px;
}


/* Section 2 */
.section-2 {
  margin-top: 20px;
}
.card {
  background: #fff;
  border: 1px solid #eee;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 3px 6px rgba(0,0,0,0.1);
}
.card h2 {
  margin-bottom: 15px;
  color: #333;
}
.progress-info {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  color: #666;
}
.progress-bar {
  background: #eee;
  border-radius: 10px;
  height: 10px;
  margin: 8px 0;
  overflow: hidden;
}
.active-bar {
  background: #2c7be5;
  height: 100%;
  transition: width 0.5s ease;
}
.progress-text {
  text-align: right;
  color: #444;
  font-size: 13px;
}

/* Section 3 & 4 */
.section-3, .section-4 {
  margin-top: 20px;
}
.card li {
  border-bottom: 1px solid #eee;
  padding: 6px 0;
}
.card li:last-child {
  border-bottom: none;
}
.time {
  float: right;
  font-size: 13px;
  color: #999;
}
.views {
  float: right;
  color: #888;
  font-size: 13px;
}
</style>
