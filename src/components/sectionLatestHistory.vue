<template>
   <div class="stat-card"v-if="historyData">
          <h3>{{ nameHeading }}</h3>
          <h1 class="green" v-if="historyData.id_course">{{ historyData.id_course.namecourse }}</h1>
        <h1  class="green"  v-else>{{ historyData.data.snapShoot.name }}</h1> 
      </div>  
</template>



<script setup>
defineProps({
  historyData:Object,
  nameHeading:String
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