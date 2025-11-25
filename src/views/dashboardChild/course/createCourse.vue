<template>
  <div class="container">
    <h2>Buat Course Baru</h2>

    <!-- Preview Image -->
    <div class="image-preview" v-if="previewUrl">
      <img :src="previewUrl" alt="Course Header" />
    </div>

    <!-- Upload Image -->
    <input type="file" name="image" @change="onFileChange" />

    <!-- Judul -->
    <input type="text" v-model="title" placeholder="Judul Course" />

    <!-- Deskripsi -->
    <textarea v-model="description" placeholder="Deskripsi Course"></textarea>

    <button @click="createCourse">Buat Course</button>
    <loaderComponents :show="courses.LoadingPageAddNewCourse" />
  </div>
</template>

<script>
import { courseStore } from '@/stores/courses';
import Loader from "../../../components/loader.vue";
export default {
  data() {
    return {
      title: '',
      description: '',
      members: 0,
      image: null,
      previewUrl: null,
      courses:courseStore()
    };
  },
  components:{
    loaderComponents:Loader
  },
  methods: {
    onFileChange(e) {
      const file = e.target.files[0];
      // return file
      if (file) {
        this.image = file;
        this.previewUrl = URL.createObjectURL(file);
       }
    },
    createCourse() {
   return this.courses.addNewCourse(this.title,this.description,this.image)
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
