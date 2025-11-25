<template>
  <div class="container">
    <h2>edit Course Baru</h2>

    <!-- Preview Image -->
    <div class="image-preview" v-if="previewUrl">
      <img :src="previewUrl" alt="Course Header" />
    </div>

    <!-- Upload Image -->
    <input type="file" @change="onFileChange" />

    <!-- Judul -->
    <input type="text" v-model="title" placeholder="Judul Course" />

    <!-- Deskripsi -->
    <textarea v-model="description" placeholder="Deskripsi Course"></textarea>

<LoadingUpdateCourse :show="courses.loadingPageUpdateCourse"></LoadingUpdateCourse>
    <button @click="editCourse"> submit</button>
    
  </div>
</template>

<script>
import { courseStore } from '@/stores/courses';
import { useRoute } from 'vue-router';
import loader from '@/components/loader.vue';
export default {
  data() {
    return {
      title: '',
      description: '',
      members: 0,
      image: null,
      previewUrl: null,
      courses:courseStore(),
      routeId:useRoute().params.id
    };
  },
  components:{
    LoadingUpdateCourse:loader
  },
  methods: {
    onFileChange(e) {
      const file = e.target.files[0];
      if (file) {
        this.image = file;
        this.previewUrl = URL.createObjectURL(file);
      }
    },
    editCourse() {
      // Simpan data course (bisa ke API atau localStorage)
      if(!this.image || !this.description){
        alert('tolong isi seluruh data!')
      }
      else{
      this.courses.updateCourse(this.routeId,this.title,this.description,this.image)
      }

    },
  },
};
</script>

<style scoped>
.container {
  max-width: 600px;
  margin: auto;
  padding: 20px;
}
input, textarea, button {
  width: 100%;
  margin: 10px 0;
  padding: 10px;
}
.image-preview img {
  max-width: 100%;
  border-radius: 8px;
  margin-bottom: 15px;
}
button {
  background: #4CAF50;
  color: white;
  border: none;
  cursor: pointer;
}
button:hover {
  background: #45a049;
}
</style>
