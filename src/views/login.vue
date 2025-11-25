<template>
  <div class="login-container">
    <div class="login-box">
      <h2>Admin Login</h2>
      <input v-model="username" type="text" placeholder="Username" />
      <input v-model="password" type="password" placeholder="Password" />
      <button @click="handleLogin">Login</button>
      <!-- <p v-if="auth.error" class="error">{{ auth.error }}</p> -->
       <loader :show="auth.loadLogin"></loader>
    </div>
  </div>
</template>

<script setup>
import loader from "@/components/loader.vue";
import { ref } from "vue";
import {adminAuthStore} from '@/stores/adminAuth'
const username = ref("");
const password = ref("");
const auth = adminAuthStore()
function handleLogin() {
  auth.login(username.value,password.value)
}
</script>

<style scoped>
/* Container full screen */
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: linear-gradient(120deg, #4a90e2, #50c9c3);
  padding: 20px;
}

/* Box login */
.login-box {
  background: white;
  padding: 30px;
  border-radius: 8px;
  width: 100%;
  max-width: 350px;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.2);
  text-align: center;
}

/* Judul */
.login-box h2 {
  margin-bottom: 20px;
  font-size: 22px;
  color: #333;
}

/* Input field */
.login-box input {
  width: 100%;
  padding: 12px;
  margin-bottom: 12px;
  border: 1px solid #ccc;
  border-radius: 6px;
  outline: none;
  font-size: 14px;
  transition: border 0.3s ease;
}

.login-box input:focus {
  border-color: #4a90e2;
}

/* Tombol */
.login-box button {
  width: 100%;
  padding: 12px;
  background: #4a90e2;
  border: none;
  border-radius: 6px;
  color: white;
  font-size: 15px;
  cursor: pointer;
  transition: background 0.3s ease;
}

.login-box button:hover {
  background: #357abd;
}

/* Pesan error */
.error {
  color: red;
  margin-top: 10px;
  font-size: 14px;
}

/* Responsive */
@media (max-width: 480px) {
  .login-box {
    padding: 20px;
  }

  .login-box h2 {
    font-size: 18px;
  }
}
</style>
