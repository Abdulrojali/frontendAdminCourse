<template>
  <div class="profile-card">
    <div class="profile-info">
      <p v-if="userStore.responseGetProfile===null">not found data</p>
      <div class="content-Profile" v-else>
            <div class="profile-avatar">
      <img :src="filterDataUser.urlImg" alt="Profile" />
    </div>
<h1>name : {{ filterDataUser.nameadmin }}</h1>
      <p><strong>Username:</strong> {{ filterDataUser.username }}</p>
      <p><strong>Email:</strong> {{ filterDataUser.email }}</p>
      </div>
      
    </div>
    <div class="profile-actions">
      <button class="btn" @click="$emit('edit')">Edit Profil</button>
    </div>
  </div>
</template>

<script>

import { adminAuthStore } from '@/stores/adminAuth';
export default {
  data(){
    return{
      userStore:adminAuthStore(),
    }
  },
  computed:{
    filterDataUser(){
    return this.userStore.responseGetProfile
    }
  },
  props: {
    profile: Object,
    defaultAvatar: String,
  },
  mounted(){
   this.userStore.getProfile()
  }
};
</script>

<style scoped>
.profile-card {
  width: 100%;          /* full */
  max-width: 800px;     /* batas biar ga terlalu lebar di layar besar */
  margin: 0 auto;       /* biar tetap center */
  background: #fff;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.profile-avatar img {
  width: 130px;
  height: 130px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #eee;
  margin-bottom: 15px;
}
.profile-info p {
  margin: 8px 0;
  font-size: 15px;
  color: #444;
}
.btn {
  padding: 8px 14px;
  border-radius: 6px;
  background: #2c7be5;
  border: none;
  color: white;
  cursor: pointer;
  font-weight: bold;
}
.btn:hover {
  background: #1b5bbf;
}
</style>
