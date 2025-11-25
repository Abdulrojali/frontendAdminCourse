import { defineStore } from "pinia";
import { sanitizeInput } from "@/utilits/sanitize";
import api from "@/api/axios";
import { useRouter } from "vue-router";
export const videosStore = defineStore("videosStore", {
  state: () => ({
      router:useRouter(),
    response: null,   // cukup string kosong atau null, jangan ref()
    responseVideoCourse:null,
    lengthVideoCourse:null,
     loadPageUploadVideo:false,
     loadPageDeleteVideo:false,
     loadpageUpdateVideo:false,
     token:localStorage.getItem('accessToken')
  }),
  getters: {},
  actions: {
    async getCourseById(id) {
      const datas = await api.get(
        `/course/getCourse/${id}`,
        { withCredentials: true }
      );
      this.response = datas.data; 

    },
    async GetVideoByIdCourse(id){
    const response = await api.get(`/video/${id}`,{headers:{Authorization:`bearer ${this.token}`}})
   this.responseVideoCourse=response.data.data
   this.lengthVideoCourse=this.responseVideoCourse.videos.length
    },
    async uploadVideoCourse(id, url, tittle, deskripsi) {
      try{
           this.loadPageUploadVideo=true
      const formData = new FormData();
      formData.append("video", url);
      formData.append("title", sanitizeInput(tittle));
      formData.append("desk", sanitizeInput(deskripsi));

       await api.post(`/video/new/${id}`,formData,{headers:{Authorization:`bearer ${this.token}`}});
       this.loadPageUploadVideo=false
        alert('sukses upload video')
        this.router.push('/dashboard/manajemen')
      }
      catch(err){
        console.log(err)
        this.loadPageUploadVideo=false
      }
    },
    async updateVideo(id,url,tittle,desk){
      try{
        this.loadpageUpdateVideo=true
           const formData = new FormData();
      formData.append("video", url);
      formData.append("title", sanitizeInput(tittle));
      formData.append("desk", sanitizeInput(desk));
      await api.post(`/video/update/${id}`,formData,{headers:{Authorization:`bearer ${this.token}`}})
      this.loadpageUpdateVideo=false 
      alert('sukses update video')
      this.router.push('/dashboard/manajemen')
      }
      catch(Err){
        console.log(Err)
      }
    },
    async deleteVideoCourse(id){
      try{
        this.loadPageDeleteVideo=true
        const deleteVideo=await api.delete(`/video/delete/${id}`,{headers:{Authorization:`bearer ${this.token}`}})
        if(deleteVideo){
        this.loadPageDeleteVideo=false
         alert('sukses delete video')
        window.location.reload()
        }
        else{
          alert('invalid delete video')
          window.location.reload()
        }
      }
      catch(err){
        console.log(err)
        this.loadPageDeleteVideo=false
      }
    }
  },
});
