<template>
  <div class="dashboard-container">
    <!-- Sidebar -->
    <aside class="sidebar">
      <h2>{{ adminStore.nameAdmin }}</h2>
      <nav>
        <ul>
          <li><router-link to="/dashboard/home">home Course</router-link></li>
          <li><router-link to="/dashboard/manajemen">manajemen Course</router-link></li>
          <li><router-link to="/dashboard/settings">settings Course</router-link></li>
          <li><router-link to="/dashboard/history">History</router-link></li>
        </ul>
      </nav>
      <button class="logout-btn" @click="logout">Logout</button>
    </aside>

    <!-- Main content -->
    <main class="main-content">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { adminAuthStore } from '@/stores/adminAuth';
import { RouterLink,RouterView } from 'vue-router';
const adminStore=adminAuthStore()
const logout=function(){
  alert("Logout berhasil!");
    adminStore.logoutAccounts()
  // nanti diarahkan ke login page

}


</script>

<style scoped>
.dashboard-container {
  display: flex;
  min-height: 100vh;
  background: #f5f5f5;
}

/* Sidebar */
.sidebar {
  width: 250px;
  height: 100vh;
  background: #2c3e50;
  color: white;
  padding: 20px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
}

.sidebar h2 {
  margin-bottom: 20px;
  font-size: 20px;
}

/* Nav list */
.sidebar nav ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.sidebar nav li {
  margin-bottom: 12px;
}

.sidebar nav a {
  display: block;
  padding: 8px 12px;
  border-radius: 4px;
  color: white;
  text-decoration: none;
  font-size: 15px;
  transition: background 0.3s ease, color 0.3s ease;
}

.sidebar nav a:hover {
  background: rgba(255, 255, 255, 0.1);
}

.sidebar nav a.router-link-active {
  font-weight: bold;
  background: #1abc9c;
  color: white;
}

/* Tombol logout */
.logout-btn {
  padding: 10px;
  background: #e74c3c;
  border: none;
  border-radius: 6px;
  color: white;
  cursor: pointer;
  transition: background 0.3s ease;
}

.logout-btn:hover {
  background: #c0392b;
}

/* Konten utama */
.main-content {
  flex: 1;
  padding: 20px;
}

/* Responsive */
@media (max-width: 768px) {
  .dashboard-container {
    flex-direction: column;
  }

  .sidebar {
    width: 100%;
    flex-direction: column;
    padding: 10px;
  }

  .sidebar h2 {
    margin-bottom: 10px;
    text-align: center;
  }

  .sidebar nav ul {
    display: flex;
    justify-content: center;
    gap: 10px;
    flex-wrap: wrap;
  }

  .sidebar nav li {
    margin: 0;
  }

  .sidebar nav a {
    padding: 6px 10px;
    font-size: 14px;
  }

  .logout-btn {
    margin-top: 10px;
    align-self: center;
    width: 100%;
    max-width: 200px;
  }
}
</style>

