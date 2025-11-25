<template>
  <div class="container">
    <header>
      <h1>List Courses</h1>
      <router-link to="/dashboard/createCourse" class="btn">+ Add Course</router-link>
    </header>
    <div class="course-grid" v-if="coursesData.lengthDataByAdmin>0">
       <div v-for="(course,index) in filterData"
        :key="index"
        class="course-card">
        <div class="card-link">
          <img :src="course.urlimg" alt="course image" />
          <h2>{{ course.namecourse }}</h2>
          <p class="desc">{{ course.deskripsi }}</p>
          <div class="logicAnggota">
              <p class="members" v-if="course.anggota.length===0">👥 0 members</p>
          <p class="member" v-else>👥 {{ course.anggota.length }} members</p>
          </div>
           <!-- <p>author : {{ course }}</p>  -->
           <div class="btnParents">
            <button @click="viewCourse(course._id)" class="btnView">views</button>
            <button @click="deleteCourse(course._id)" class="btnCtaDelete">delete</button>
           
           </div> 
        </div>
      </div>
    </div>
    <div class="notFoundCourse" v-else>
<h3 class="headingNotFoundCourse" >course not found</h3>
<p>tolong buat course baru</p>
 <button class="btn" @click="anchorAddNewCourseInNotFoundCourse">add new course + </button>
    </div>
  </div>
   <LoadingToDelete :show="coursesData.loadingPageDeleteCourse"></LoadingToDelete>
</template>

<script>
import { useRouter } from 'vue-router';
import { courseStore } from '@/stores/courses';
import loader from '@/components/loader.vue';
export default {
  data() {
    return {
      coursesData:courseStore(),
      router:useRouter()
    };
  },
  mounted(){
    this.coursesData.getCourseByAdmin()
  },
  components:{
    LoadingToDelete:loader
  },
  computed:{
    filterData(){
       return this.coursesData.responseDataCourseByAdmin
    }
  },
  methods:{
    deleteCourse(id){
       this.coursesData.deleteCourses(id)
    },
    viewCourse(id){
      this.router.push(`/dashboard/detailViewsCourse/${id}`)
    },
    anchorAddNewCourseInNotFoundCourse(){
      this.router.push('/dashboard/createCourse')
    }
  }
};
</script>

<style scoped>
*{
  padding:0;
  margin:0;
  box-sizing: border-box;
}
.container {
  width: 100%;
  padding: 20px;
    display: flex;
    flex-direction: column;
  justify-content: space-between;
  align-items: center;
}

header {
  width:100%;
   display: flex;
  justify-content: space-around;
  align-items: center; 
  margin-bottom: 20px;
   /* flex-wrap: nowrap;  */
}
.btn{
    display: inline-block;
  background: #3498db;
  color: white;
  padding: 8px 14px;
  border-radius: 6px;
  text-decoration: none;
  transition: background 0.2s;
  cursor: pointer;
}
.btnParents{
  display: flex;
  justify-content: space-around;
  align-items: center;
}
.btnView{
      padding: 10px 6px;
  border-radius: 5px;
    background-color: white;
  color: blue;
    border: none;
    cursor: pointer;
}
.btnCtaDelete{
  background-color: white;
  color: red;
  padding: 10px 6px;
  border-radius: 5px;
  border: none;
    cursor: pointer;
}
.btnCtaDelete:hover,.btnView:hover{
  opacity: .8;
}
.course-grid {
  width:100%;
  display: grid;
  grid-template-columns:repeat(auto-fill,minmax(350px,1fr)); /* default hp */
  gap: 20px;
}

.notFoundCourse{
  margin: 25% auto;

}
.notFoundCourse h3{
  font-size: 5em;
  color: red;
  font-weight: 800;
  text-transform: capitalize;
}
.notFoundCourse p{
  font-size: 2em;
  font-weight: 600;
}
.course-card {
  border: 1px solid black;
  background: #fff;
  border: 1px solid #eee;
  border-radius: 10px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.05);
  overflow: hidden;
  transition: transform 0.2s ease-in-out;
  display: flex;
  flex-direction: column;
}

.course-card:hover {
  transform: translateY(-4px);
}

.course-card img {
  width: 100%;
  height: 180px;
  object-fit: cover;
}

.card-link {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex-grow: 1;
  padding: 10px;
  color: inherit;
  text-decoration: none;
}

.course-card h2 {
  margin: 10px 0 8px;
  font-size: 18px;
  color: #2c3e50;
  flex-shrink: 0;
}

.desc {
  font-size: 14px;
  color: #555;
  margin-bottom: 10px;
  flex-grow: 1; /* biar isi deskripsi fleksibel */
}

.members {
  font-size: 13px;
  color: #888;
  margin-top: auto;
}
</style>
