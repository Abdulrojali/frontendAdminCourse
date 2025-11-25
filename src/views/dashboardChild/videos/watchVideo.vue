 <template>
   <div class="videoContainer">
    <h1 class="heading">list video</h1>
    <div
      class="videoContentContainer"
      v-if="videostore.lengthVideoCourse > 0"
    >
      <div
        class="content"
        v-for="(data, index) in videostore.responseVideoCourse.videos"
        :key="index"
      >
        <video :src="data.srcVideo" controls display></video>
        <div class="info">
          <h3>{{ data.tittle }}</h3>
          <p>{{ data.deskripsi }}</p>
          <p class="duration">Durasi: 00:10</p>
        </div>
        <div class="button">
          <button class="btn edit" @click="Detailvideo(data._id)">Edit</button>
          <button class="btn delete" @click="deleteVideo(data._id)">Delete</button>
        </div>
       </div>
    </div>
    <div class="notFound" v-else>
  <h3 >Course kosong!!</h3>
  <p>tolong tambah video pada course ini !!</p>
    </div>
  
  </div> 
  <button @click="sendStatusBack" class="btn-back">back</button>
  <loader :show="videostore.loadPageDeleteVideo"></loader>
</template>
<script setup>
import { onMounted } from "vue";
import { videosStore } from "@/stores/video";
import {useRoute, useRouter} from 'vue-router'
import loader from "@/components/loader.vue";

const router = useRouter()

const idParams = useRoute().params.id
//  Ambil store video
 const videostore = videosStore();

  // Fungsi detail video
 const Detailvideo = (id) => {
   router.push(`/dashboard/detailVideo/${id}`);
 };

  // Fungsi hapus video
 const deleteVideo = (id) => {
   const deleteVideoById=videostore.deleteVideoCourse(id);
   if(deleteVideoById){
    
   }
 };

//  Lifecycle ketika komponen dimount
 onMounted(() => {
   videostore.GetVideoByIdCourse(idParams);
 });
</script>


<style scoped>
.videoContainer {
  width: 100%;
  min-height: 100vh;
  padding: 30px;
  background: #f8fafc;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
}

/* Grid container */
.videoContentContainer {
  width: 100%;
  max-width: 1200px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
}

/* Card video */
.content {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  display: flex;
  flex-direction: column;
}

.content:hover {
  transform: translateY(-4px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
}

.content video {
  width: 100%;
  aspect-ratio: 16/9;
  object-fit: cover;
}

/* Info text */
.info {
  padding: 12px 16px;
  flex: 1;
}

.info h3 {
  font-size: 1.1rem;
  margin-bottom: 6px;
  color: #111827;
}

.info p {
  font-size: 0.9rem;
  color: #6b7280;
  margin-bottom: 4px;
}

.info .duration {
  font-size: 0.85rem;
  font-weight: 500;
  color: #2563eb;
}

/* Buttons */
.button {
  display: flex;
  justify-content: space-between;
  padding: 10px 16px;
  border-top: 1px solid #e5e7eb;
  background: #f9fafb;
}

.btn {
  flex: 1;
  margin: 0 4px;
  padding: 8px 14px;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  border: none;
  transition: background 0.2s ease;
}

.btn.edit {
  background: #2563eb;
  color: #fff;
}

.btn.edit:hover {
  background: #1d4ed8;
}

.btn.delete {
  background: #dc2626;
  color: #fff;
}

.btn.delete:hover {
  background: #b91c1c;
}

/* Back button */
.btn-back {
  margin-top: 20px;
  background: #3498db;
  color: white;
  padding: 8px 14px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  transition: background 0.2s ease;
}

.btn-back:hover {
  background: #2980b9;
}

/* Not Found (diperbaiki & diseragamkan dengan tema UI) */
.notFound {
  width: 100%;
  max-width: 500px;
  margin-top: 30px;
  padding: 30px 20px;
  text-align: center;
  background: #fff5f5;
  border: 1px solid #fbd5d5;
  border-radius: 12px;
  box-shadow: 0 4px 8px rgba(0,0,0,0.08);
}

.notFound h3 {
  font-size: 1.4rem;
  font-weight: 700;
  color: #b91c1c;
  margin-bottom: 10px;
}

.notFound p {
  font-size: 1rem;
  color: #7f1d1d;
}

/* Responsive */
@media (max-width: 640px) {
  .videoContainer {
    padding: 16px;
  }

  .videoContentContainer {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
  }

  .content {
    width: 100%;
    max-width: 320px;
  }

  .info h3 {
    font-size: 1rem;
  }

  .btn {
    padding: 6px 10px;
    font-size: 0.8rem;
  }
}

</style> 
