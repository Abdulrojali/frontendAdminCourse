import { defineStore } from "pinia";
import { ref } from "vue";
import api from "@/api/axios";
import { useRouter } from "vue-router";

export const historyStore = defineStore("historyStore", {
  state: () => ({
     router:useRouter(),
     response:ref(''),
      token:localStorage.getItem('accessToken'),
      idadmin:localStorage.getItem('id'),
      history:[],
     latestAllHistory:ref('')
  }),

  actions: {
    async getAllHistory(){
      try{
        const response = await api.get('/history/latest',{headers:{Authorization:`bearer ${this.token}`}})
        this.latestAllHistory=response.data
      }
      catch(err){
        console.log(err)
      }
    },
    async getHistory(){
      try{
  await api.get(`/history/byAdmin/${this.idadmin}`,{headers:{Authorization:`bearer ${this.token}`}})
  .then((res)=>this.history=res.data)
      }
      catch(err){
        console.log(err)
      }
    },
}
});