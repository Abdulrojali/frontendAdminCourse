<template>
  <div class="table-wrapper">
    <h2 class="table-title"></h2>
       <!-- <p v-if="!dataHistory">data empety</p> -->
   <div  class="history-table">
  <table>
    <thead>
      <tr>
        <th>Course Name</th>
        <th>Date</th>
        <th>Nama Admin</th>
        <th>actions</th>
      </tr>
    </thead>
    <tbody>
      <!-- Loop pertama untuk dataHistory -->
      <template v-for="(data, index) in dataHistory" :key="index">
        <!-- Loop kedua untuk isi data (array di dalamnya) -->
        <tr v-for="(item, idx) in data" :key="idx">
          <td>{{ item.snapShoot.name }}</td>
          <td>{{ formatDate(item.date) }}</td>
          <td>{{ item.Author.nameadmin }}</td>
          <td>{{ item.actions }}</td>
        </tr>
      </template>
    </tbody>
  </table>
</div>

  </div>
</template>

<script setup>
import { computed } from 'vue';

const mappingDataHistory=computed(()=>{
  const data= Object.values(props.dataHistory)
  data.map((history)=>{
    return history
  })
})

const props = defineProps({
  dataHistory: {
    type: Object,
    default:()=>null
  },
  namaTanggal:{
    type:String,
    default:()=>('')
  },
  // heading:{
  //   type:String
  // },
  // name:{
  //   type:String
  // }
});

// helper untuk tanggal
const formatDate = (date) => {
  if (!date) return "-";
  return new Date(date).toLocaleString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};
// mapping gabungan semua data created, updated, deleted

// const filteringData=computed(()=>{
//   props.dataHistory.map((data)=>{
//     return data
//   })
// })

</script>

<style scoped>
.table-wrapper {
  margin-bottom: 40px;
}

.table-title {
  margin-bottom: 10px;
  font-size: 20px;
  font-weight: 600;
  color: #333;
}

.history-table {
  overflow-x: auto;
  border-radius: 12px;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.1);
}

.history-table table {
  width: 100%;
  border-collapse: collapse;
  background: #fff;
}

.history-table th,
.history-table td {
  padding: 12px 16px;
  border-bottom: 1px solid #eee;
  text-align: left;
  font-size: 14px;
}

.history-table thead {
  background: #f3f4f6;
  font-weight: 600;
  color: #333;
}

.history-table tbody tr:hover {
  background: #f9fafc;
}

.empty {
  text-align: center;
  font-style: italic;
  color: #888;
}
</style>
