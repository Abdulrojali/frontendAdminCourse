<template>
  <div class="edit-form" >
    <div class="form-group">
      <label>Foto Profil</label>
      <input type="file" @change="onFileChange" />
      <div class="profile-avatar">
        <img src="" alt="Preview" />
      </div>
    </div>

        <div class="form-group">
      <label>name admin</label>
      <input type="text" v-model="name" />
    </div>
    <div class="form-group">
      <label>Username</label>
      <input type="text" v-model="username" />
    </div>

    <div class="form-group">
      <label>Email</label>
      <input type="email" v-model="email" />
    </div>

    <div class="form-group">
      <label>Password Baru</label>
      <input type="password" v-model="password" />
    </div>

    <div class="form-action">
      <button class="btn primary" @click="saveProfile">Simpan</button>
      <button  class="btn secondary" @click="cancel">
        Batal
      </button>
    </div>
    <Loader :show="userStore.loadUpadateProfile"></Loader>
  </div>
</template>

<script>
import { adminAuthStore } from '@/stores/adminAuth';
import Loader from './loader.vue';
import { ref } from 'vue';
export default {
  data() {
    return {
      username:ref(),
      name:ref(),
      password:ref(),
      email:ref(),
      url:ref(),
      userStore:adminAuthStore(),
      preview: ref(),
      idadmin:localStorage.getItem('id')
    };
  },
  methods: {
    cancel(){
      window.location.reload(s)
    },
    onFileChange(e) {
      const file = e.target.files[0];
      if (file) {
        this.url=file
        this.preview = URL.createObjectURL(file);
      }
    },
    saveProfile(){
      this.userStore.updateProfile(this.idadmin,this.name,this.username,this.password,this.email,this.url)
      
      setTimeout(() => {
          if(this.userStore.loadUpadateProfile===false){
        this.$router.push('/dashboard/settings')
      }
      else{
        window.location.reload()
      }
        }, 1000);

    }
  },
components:{
   Loader
  },
};
</script>

<style scoped>
.edit-form {
  width: 100%;          /* full */
  max-width: 800px;     /* batas biar ga terlalu lebar di layar besar */
  margin: 0 auto;       /* biar tetap center */
  background: #fff;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}
.profile-avatar {
  margin-top: 10px;
  margin-bottom: 15px;
  text-align: center;
}
.profile-avatar img {
  width: 130px;
  height: 130px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #eee;
}
.form-group {
  margin-bottom: 15px;
}
.form-group label {
  font-weight: bold;
  margin-bottom: 5px;
  display: block;
}
.form-group input {
  width: 100%;
  padding: 8px 10px;
  border-radius: 6px;
  border: 1px solid #ddd;
  font-size: 14px;
}
.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
.btn {
  padding: 8px 14px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
  border: none;
}
.btn.primary {
  background: #2c7be5;
  color: white;
}
.btn.primary:hover {
  background: #1b5bbf;
}
.btn.secondary {
  background: #eee;
  color: #333;
}
.btn.secondary:hover {
  background: #ddd;
}
</style>
