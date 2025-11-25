import { defineStore } from "pinia";
import { sanitizeInput } from "@/utilits/sanitize";
import { ref } from "vue";
import api from "@/api/axios";
import { useRouter } from "vue-router";
export const adminAuthStore = defineStore("auth", {
  state: () => ({
    user: null,
    roles: null,
    nameAdmin:null,
    loadUpadateProfile:false,
    loadLogin:false,
    router:useRouter(),
     error : ref(""),
     token:localStorage.getItem('accessToken'),
     responseGetProfile:null,
      idAdmin:localStorage.getItem('id'),
      
  }),
  getters: {
    isAuthenticated: (state) => !!state.roles,
  },
  actions: {
        async getProfile(){
    const response=  await api.get(`/admin/profile/${this.idAdmin}`,{headers:{Authorization:`bearer ${this.token}`}})
    if(!response){
      alert('invalid get profile') 
      window.location.reload()
    }
    this.responseGetProfile=response.data
    },
    async updateProfile(id,nama,user,pass,mail,url){
      this.loadUpadateProfile=true
          const fromDataNewPRofile = new FormData();
      fromDataNewPRofile.append("profile", url); // File object
      fromDataNewPRofile.append("name",nama)
      fromDataNewPRofile.append("username",user)
      fromDataNewPRofile.append("password",pass)
      fromDataNewPRofile.append("email",mail)
      const fetchData= await api.post(`/admin/editProfile/${id}`,fromDataNewPRofile,{headers:{Authorization:`bearer ${this.token}`}})

      if(fetchData){
          alert('sukses update profile')
          this.loadUpadateProfile=false
       
      }
      else{
       alert('invalid update data')
       window.location.reload()
      }
          
    },
        logoutAccounts() {
      this.user = null;
      this.roles = null;
      localStorage.removeItem('accessToken')
      this.router.push('/')
    },
   async login(username, password) {
 try {

  const sanitizeInputUsername = sanitizeInput(username)
  const sanitizeInputpassword = sanitizeInput(password)
  if (!sanitizeInputUsername || !sanitizeInputpassword) {
    alert('username atau password tidak di temukkan')
    window.location.reload()
  }
  this.loadLogin=true
      const res = await api.post('/admin/login', {username: sanitizeInputUsername,password: sanitizeInputpassword}, { withCredentials: true })
      if(res.status==200){
  const data = res.data
  this.roles = data.roles
  this.nameAdmin = data.name
  this.error = ""

  localStorage.setItem('accessToken', data.accessToken)
  localStorage.setItem('id', data.id)
 alert('sukses login')
 this.loadLogin=false
  return this.router.push('/dashboard/home')
   }   

} catch (err) {
  if(err.response.status==404 && err.response.data.massage==="username invalid"){
    alert('username invalid')
    window.location.reload()
  }
  else if(err.response.status==404 && err.response.data.massage==="password invalid"){
    alert('password invalid')
    window.location.reload()
  }
  else if(err.response.status==404 && err.response.data.massage==="data tidak di temukan"){
   alert('data tidak dapat di temukkan')
  }
  else{
  
       alert('internal server error please reload page!!')
    window.location.reload()
  }
 return this.loadLogin=false
}
  },
}
});
