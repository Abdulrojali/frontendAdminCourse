<template>

      <div class="card">
        <h2>{{ heading }}</h2>
        <ul v-if="dataCourse" v-for="(data,index) in dataCourse" :key="index">
            <li>{{ data }}</li>
        </ul>
        <p v-else>Belum ada data course.</p>
      </div>
</template>

<script setup>
defineProps({
    heading:String,
    dataCourse:Array
})
</script>

<style scoped>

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
</style>