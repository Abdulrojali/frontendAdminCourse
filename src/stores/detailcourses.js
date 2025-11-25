import { defineStore } from "pinia";
import { sanitizeInput } from "@/utilits/sanitize";
import { ref } from "vue";
import api from "@/api/axios";
import { useRouter } from "vue-router";

export const detailCourseStore = defineStore("detailCourse", {
  state: () => ({
     router:useRouter(),
     responseDataCourse:'',
      token:localStorage.getItem('accessToken')
  }),

  actions: {
   async getCourseById(id){
        const response= await api.get(`/course/getCourse/${id}`,{headers:{Authorization:`bearer ${this.token}`}})
        console.log(response.data)
        if(!response){
            alert('not match data')
            this.router.push('/dashboard/manajemen')
        }
        else{
            this.responseDataCourse=response.data.data
        }
    }
}
});