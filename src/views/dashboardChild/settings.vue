<template>
  <loader :show="isloading"></loader>
  <div class="profile-container" v-if="!isloading">
    <header class="header">
      <h1>Profil Admin</h1>
      <p>{{ isEditing ? "Edit profil Anda" : "Informasi akun Anda" }}</p>
    </header>

    <!-- Komponen sesuai mode -->
    <ProfileView
      v-if="!isEditing"
      @edit="toggleEdit"
    />

    <ProfileEdit
      v-else
      @cancel="toggleEdit"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

import ProfileView from "@/components/profileview.vue";
import ProfileEdit from "@/components/profileEdit.vue";
import loader from "@/components/loader.vue";

// state
const isEditing = ref(false);
const isloading = ref(true);

// fungsi toggle edit
const toggleEdit = () => {
  isEditing.value = !isEditing.value;
};

// lifecycle mounted
onMounted(() => {
  setTimeout(() => {
    isloading.value = false; // atau apapun yang kamu butuhkan
  }, 1000);
});
</script>


<style scoped>
.profile-container {
 height: 100%;      /* tinggi penuh layar */
  width: 100%;             /* lebar penuh */
  padding: 40px 20px;      /* padding agak lega */
  font-family: Arial, sans-serif;
  background: #f9f9f9;     /* biar kontras dengan card */
  display: flex;
  flex-direction: column;
  align-items: center;     /* tengah horizontal */
  justify-content: flex-start; /* bisa juga center kalau mau full tengah */
}

.header {
  text-align: center;
  margin-bottom: 30px;
}
.header h1 {
  margin: 0;
  font-size: 32px;    /* lebih besar */
  color: #333;
}
.header p {
  color: #666;
  margin-top: 8px;
  font-size: 16px;
}
</style>
