<template>
  <div class="register-wrap">
    <div class="card">
      <h2 class="title">Register Admin</h2>

      <div class="field">
        <label for="name">Nama</label>
        <input id="name" type="text" v-model="form.name" placeholder="Nama lengkap" />
      </div>

      <div class="field">
        <label for="username">Username</label>
        <input id="username" type="text" v-model="form.username" placeholder="username" />
      </div>

      <div class="field">
        <label for="email">Email</label>
        <input id="email" type="email" v-model="form.email" placeholder="email@domain.com" />
      </div>

      <div class="field password-field">
        <label for="password">Password</label>
        <div class="pass-row">
          <input
            id="password"
            :type="showPassword ? 'text' : 'password'"
            v-model="form.password"
            placeholder="minimal 6 karakter"
          />
          <button class="icon-btn" @click="togglePassword" aria-label="Tampilkan password">{{ showPassword ? 'Hide' : 'Show' }}</button>
        </div>
      </div>

      <button  @click="handleRegister">register</button>
      <!-- <div class="actions">
        <button class="btn" @click="handleRegister" :disabled="loading">
          <span v-if="!loading">Register</span>
          <span v-else class="loader"></span>
        </button> -->
      <!-- </div> -->

      <p class="hint" v-if="message">{{ message }}</p>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import axios from 'axios'
const form = reactive({ name: '', username: '', email: '', password: '' })
const showPassword = ref(false)
const loading = ref(false)
const message = ref('')

function togglePassword() {
  showPassword.value = !showPassword.value
}

function validate() {
  if (!form.name.trim()) return 'Nama wajib diisi.'
  if (!form.username.trim()) return 'Username wajib diisi.'
  if (!form.email.trim()) return 'Email wajib diisi.'
  // sederhana: cek simbol @
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return 'Format email tidak valid.'
  if (!form.password || form.password.length < 6) return 'Password minimal 6 karakter.'
  return ''
}

async function handleRegister() {
  message.value = ''
  const err = validate()
  if (err) {
    message.value = err
    return
  }

  // Simulasi panggilan API pada klik button (user meminta klik di button, bukan form submit)
  loading.value = true
  try {
    // contoh: fetch ke endpoint /api/admin/register
    // await fetch('/api/admin/register', { method: 'POST', body: JSON.stringify(form), headers: { 'Content-Type': 'application/json' } })

  await axios.post(`http://localhost:5000/admin/register`,{
        nama:form.name,
        username:form.username,
        password:form.password,
        email:form.email
    })
   alert('sukses create accounts')
    loading.value=false
    this.$router.push('/')
    // reset form 
    form.name = ''
    form.username = ''
    form.email = ''
    form.password = ''
   
  } catch (e) {
    message.value = 'Terjadi kesalahan. Coba lagi.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
:root{
  --bg:#f3f6fb;
  --card:#ffffff;
  --accent:#4f46e5;
  --muted:#6b7280;
}

*{box-sizing:border-box}

.register-wrap{
  min-height:100vh;
  display:flex;
  align-items:center;
  justify-content:center;
  background: linear-gradient(180deg,var(--bg),#fff);
  padding:24px;
}

.card{
  width:100%;
  max-width:420px;
  background:var(--card);
  border-radius:12px;
  box-shadow: 0 6px 18px rgba(15,23,42,0.08);
  padding:28px;
}

.title{
  margin:0 0 18px 0;
  font-size:20px;
  color:#0f172a;
  text-align:center;
}

.field{ margin-bottom:14px }
.field label{ display:block; font-size:13px; color:var(--muted); margin-bottom:6px }
.field input{
  width:100%;
  padding:10px 12px;
  border-radius:8px;
  border:1px solid #e6e9ef;
  font-size:14px;
  outline:none;
}
.field input:focus{ box-shadow:0 0 0 4px rgba(79,70,229,0.06); border-color:var(--accent) }

.password-field .pass-row{ display:flex; gap:8px }
.pass-row input{ flex:1 }
.icon-btn{
  background:transparent;
  border:1px solid #e6e9ef;
  padding:8px 10px;
  border-radius:8px;
  cursor:pointer;
  font-size:13px;
}
.icon-btn:active{ transform:translateY(1px) }

.actions{ margin-top:8px }
.btn{
  width:100%;
  padding:10px 14px;
  border-radius:10px;
  border:none;
  background:var(--accent);
  color:white;
  font-weight:600;
  cursor:pointer;
  display:inline-flex;
  align-items:center;
  justify-content:center;
}
.btn:disabled{ opacity:0.7; cursor:default }

.hint{ margin-top:12px; color:var(--muted); font-size:13px; text-align:center }

/* simple loader */
.loader{
  display:inline-block;
  width:18px;
  height:18px;
  border-radius:50%;
  border:2px solid rgba(255,255,255,0.4);
  border-top-color: white;
  animation:spin 0.8s linear infinite;
}
@keyframes spin{ to{ transform:rotate(360deg) } }

/* responsive */
@media (max-width:480px){
  .card{ padding:18px; border-radius:10px }
  .title{ font-size:18px }
}
</style>