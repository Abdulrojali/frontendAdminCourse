<template>
   <div class="stat-card">
            <h3>Total Course</h3>
        <p v-if="lengthDataAdmin>0">{{ lengthDataAdmin }}</p>
        <p v-else>-</p>
      </div>  
</template>



<script setup>
defineProps({
  lengthDataAdmin:Number
})
</script>


<style scoped>
*{
    padding:0;
    margin:0;
    box-sizing: border-box;
}
.stat-card {
  flex: 1;
  min-width: 200px;
  background: #f9fafb;
  border-radius: 10px;
  padding: 15px;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
}
.stat-card h3 {
  margin-bottom: 5px;
  color: #444;
}
.stat-card p {
  font-size: 22px;
  font-weight: bold;
  color: #2c7be5;
}
</style>