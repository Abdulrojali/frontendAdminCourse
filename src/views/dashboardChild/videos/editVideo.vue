<template>
    <div class="container">
 <div class="course-header">
       <h2>edit Video </h2>
    <!-- Input Video -->
    <input type="file" name="video" id="" @change="onFileChange" >
   <input type="text" v-model="videoTitle" placeholder="Judul Video" />
    <textarea v-model="videoDesc" placeholder="Deskripsi Video"></textarea>
    <button @click="updateVideo">Tambah Video</button>
    <loading-to-update-video :show="videoDataStore.loadpageUpdateVideo"></loading-to-update-video>
</div>
    </div>
  
</template>

<script>
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import { videosStore } from '@/stores/video';
import loader from '@/components/loader.vue';
export default{
    data(){
        return{
            routerId:useRoute().params.id,
            videoUrl:ref(''),
            videoTitle:ref(''),
            videoDesc:ref(''),
            videoDataStore:videosStore()
        }
    },
    components:{
      LoadingToUpdateVideo:loader
    },
    methods:{
           onFileChange(e) {
      const file = e.target.files[0];
      // return file
      if (file) {
        this.videoUrl = file;
        this.previewUrl = URL.createObjectURL(file);
       }
    },
        updateVideo(){
           this.videoDataStore.updateVideo(this.routerId,this.videoUrl,this.videoTitle,this.videoDesc)
        }
    }
}
</script>

<style scoped>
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

