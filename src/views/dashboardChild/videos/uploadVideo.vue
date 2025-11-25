<template>
  <div class="container">
    <h2>detail course</h2>
    <div>
      <div class="course-header" v-if="videosData.response">
         <img :src="videosData.response.data.urlimg" alt="Course Header" />
         <div class="detail">
        <h3>{{ videosData.response.data.namecourse }}</h3>
        <p>{{ videosData.response.data.deskripsi }}</p>
        <p>total video : {{ videosData.response.data.videos.length }}</p>
         </div>
      </div> 
      <p v-else :show="videosData.loadPage"></p>
    </div>
<br><br>
<div class="course-header">
       <h2>Tambah Video ke Course</h2>
    <!-- Input Video -->
    <input type="file" name="video" id="" @change="onFileChange" >
   <input type="text" v-model="videoTitle" placeholder="Judul Video" />
    <textarea v-model="videoDesc" placeholder="Deskripsi Video"></textarea>
    <button @click="addVideo(videosData.response.data._id)">Tambah Video</button>
    <loading :show="videosData.loadPageUploadVideo"></loading>
</div>
  </div>
</template>

<script>
import { videosStore } from '@/stores/video';
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import Loader from '@/components/loader.vue';
export default {
  data() {
    return { 
      videoTitle: '',
      videoDesc: '',
      video:ref(''),
      previewUrl:ref(''),

      videosData:videosStore(),
      course: null,

      idCourse:useRoute().params.id,
      localStorageVideo:localStorage.getItem('courses')
    };
  },
  async mounted(){
    await this.videosData.getCourseById(this.idCourse)
  },
  components:{
    loading:Loader
  },
  methods: {

        onFileChange(e) {
      const file = e.target.files[0];
      // return file
      if (file) {
        this.video = file;
        this.previewUrl = URL.createObjectURL(file);
       }
    },
    addVideo(id) {
      this.videosData.uploadVideoCourse(id,this.video,this.videoTitle,this.videoDesc)
    },
  },
};
</script>

<style scoped>
*{
  padding:0;
  margin:0;
}
.container {
  max-width: 600px;
  margin: auto;
  padding: 20px;
}
.course-header img {
  max-width: 100%;
  border-radius: 8px;
  margin-bottom: 10px;
}
input, textarea, button {
  width: 100%;
  margin: 10px 0;
  padding: 10px;
}
button {
  background: #2196F3;
  color: white;
  border: none;
  cursor: pointer;
}
button:hover {
  background: #0b7dda;
}
ul {
  list-style: none;
  padding: 0;
}
li {
  background: #f3f3f3;
  margin: 10px 0;
  padding: 10px;
  border-radius: 6px;
}
.detail{
  display: flex;
  flex-direction: column;
}
</style>
