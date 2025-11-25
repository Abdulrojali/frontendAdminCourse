import { defineStore } from "pinia";
import { sanitizeInput } from "@/utilits/sanitize";
import { ref } from "vue";
import api from "@/api/axios";
import { useRouter } from "vue-router";
export const courseStore = defineStore("course", {
  state: () => ({
     responseDataCourseByAdmin:'',
     lengthDataByAdmin:null,
     responsePostDataCourse:'',
     LoadingPageAddNewCourse:false,
     loadingPageDeleteCourse:false,
     loadingPageUpdateCourse:false,
     router:useRouter(),
     token:localStorage.getItem('accessToken')
  }),

  actions: {
   
   async addNewCourse(title,deskripsi,images){
      try{
      this.LoadingPageAddNewCourse=true
      
      const formDataNewCourse = new FormData();
      formDataNewCourse.append("image", images); // File object
      formDataNewCourse.append("name", sanitizeInput(title));
      formDataNewCourse.append("desk", sanitizeInput(deskripsi));
  const response=await api.post('/course/createCourse',formDataNewCourse,{Headers: { 'Content-Type':'multipart/form-data',Authorization:`bearer ${this.token}`}})
    if(!response){
      alert('invalid create new course')
      window.location.reload()
    }
    else{
   alert('sukses create new courses')
    this.router.push(`uploadVideo/${response.data.data._id}`)  
    }

}
      catch(err){
         console.log(err)
         window.location.reload()
      }
       finally {
    this.LoadingPageAddNewCourse = false
  }
  },
    async updateCourse(id,title,deskripsi,images){
      try{
      this.loadingPageUpdateCourse=true
      const formDataUpdateCourse = new FormData();
      formDataUpdateCourse.append("image", images); // File object
      formDataUpdateCourse.append("newName", sanitizeInput(title));
      formDataUpdateCourse.append("newDeskripsi", sanitizeInput(deskripsi));
 const response=  await api.post(`/course/update/${id}`,formDataUpdateCourse,{Headers:{Authorization:`bearer ${this.token}`}})
 if(!response){
   alert('invalid update course')
   window.location.reload()
 }
 else{
   alert('sukses update course')
   this.loadingPageUpdateCourse=false
      this.router.push('/dashboard/manajemen')
  }
      }
      catch(err){
         console.log(err)
      }
 },
    async getCourseByAdmin(){
      try{
   const response= await api.get('/course/admin',{Headers:{Authorization:`bearer ${this.token}`}})
      if(!response){
         console.log('invalid get course')
      }
      else{
         this.responseDataCourseByAdmin=response.data.data
         this.lengthDataByAdmin=this.responseDataCourseByAdmin.length
      }
      }
      catch(Err){
         console.log(Err)
      }
   },
   async deleteCourses(id){
      try{
         this.loadingPageDeleteCourse=true
   const response=await api.delete(`/course/delete/${id}`,{Headers:{Authorization:`bearer ${this.token}`}})
   if(!response){
       alert('invalid delete course')
   }
   else{
           alert('sukses delete course')
      this.loadingPageDeleteCourse=false
      window.location.reload()

   }
      }
      catch(err){
         console.log(err)
      }
   }  
},
});
