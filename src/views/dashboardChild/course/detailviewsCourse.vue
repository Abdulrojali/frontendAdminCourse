<template>
     <div>
       <router-link to="/dashboard/manajemen" class="btn-back">← Back to Courses</router-link>
 <div class="detail-container" v-if="detailCourse.responseDataCourse">
    <img :src="detailCourse.responseDataCourse.urlimg" alt="course image" class="detail-image" />
    <div class="detail-content">
      <h1>{{ detailCourse.responseDataCourse.namecourse}}</h1>
      <p class="desc">{{ detailCourse.responseDataCourse.deskripsi }}</p>
      <div class="logicAnggota">
          <p class="members" v-if="detailCourse.responseDataCourse.anggota.length===0">👥 0 members</p>
            <p class="members" v-else>👥 {{ detailCourse.responseDataCourse.anggota.length }} members</p>
      </div>
      <div class="btnParent">
      <button class="btn-back" @click="editData(detailCourse.responseDataCourse._id)">edit</button>
      <button class="btn-back" @click="watchVideo(detailCourse.responseDataCourse._id)">watch</button>
      <button class="btn-back" @click="addNewVideo(detailCourse.responseDataCourse._id)"> + add video</button>
      </div>
    </div>
  </div>
  <div v-else class="not-found">
    <h2>Course not found</h2>
    <router-link to="/dashboard/manajemen" class="btn-back">← Back</router-link>
  </div> 
     </div>


</template>

<script>
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import { detailCourseStore } from '@/stores/detailcourses';
export default {
  name: "DetailViewCourse",
  data() {
    return {
      detailCourse:detailCourseStore(),
      idCourse:useRoute().params.id,
    };
  },

  methods:{
    handlerStatus(data){
      this.clickwatchVideo=data
    },
    editData(id){
      this.$router.push(`/dashboard/editCourse/${id}`)
    },
    addNewVideo(id){
      this.$router.push(`/dashboard/uploadVideo/${id}`)
    },
    watchVideo(id){
      this.$router.push(`/dashboard/watchVideo/${id}`)
    }
  },
  mounted(){
    this.detailCourse.getCourseById(this.idCourse)
  }
};
</script>

<style scoped>
.detail-container {
  max-width: 900px;
  margin: 20px auto;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  overflow: hidden;
}

.detail-image {
  width: 100%;
  height: auto;
  object-fit: cover;
}

.detail-content {
  padding: 20px;
}

.detail-content h1 {
  font-size: 28px;
  margin-bottom: 12px;
  color: #2c3e50;
}

.desc {
  font-size: 16px;
  color: #555;
  margin-bottom: 15px;
}

.members {
  font-size: 14px;
  color: #888;
  margin-bottom: 20px;
}

.btn-back {
  display: inline-block;
  background: #3498db;
  color: white;
  padding: 8px 14px;
  border-radius: 6px;
  border: none;
  text-decoration: none;
  transition: background 0.2s;
}

.btn-back:hover {
  background: #2980b9;
}
.btnParent{
  display: flex;
  justify-content: space-around;
  align-items: center;
}
.not-found {
  text-align: center;
  margin-top: 50px;
}
</style> -->
