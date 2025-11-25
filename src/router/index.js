import { createRouter, createWebHistory } from 'vue-router'
import login from '@/views/login.vue'
import { adminAuthStore } from '@/stores/adminAuth'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'login',
      component: login,
    },
    {
      path:'/registers',
      name:'registers',
      component:()=> import('@/views/adminregister.vue')
    },
    {
      path: '/dashboard',
      name: 'dashboard',
       meta: { requiresAuth: true },
       children:[
        {
          path:'history',
          name:'history',
          component:()=>import('@/views/dashboardChild/history.vue')
        },
        {
        
          path:'home',
          name:'home',
           component: () => import('@/views/dashboardChild/home.vue'),
        },
                {
          path:'manajemen',
          name:'manajemen',
           component: () => import('@/views/dashboardChild/manajemen.vue'),
        },
                {
          path:'settings',
          name:'settings',
           component: () => import('@/views/dashboardChild/settings.vue'),
        },
            {
          path:'history',
          name:'history',
           component: () => import('@/views/dashboardChild/history.vue'),
        },
        
              {
          path:'createCourse',
          name:'createCourse',
          component:()=>import('@/views/dashboardChild/course/createCourse.vue')
        },
        {
                    path:'editCourse/:id',
          name:'editCourse',
          component:()=>import('@/views/dashboardChild/course/editCourse.vue')
        },

                            {
          path:'detailviewsCourse/:id',
          name:'detailviewsCourse',
           component: () => import('@/views/dashboardChild/course/detailviewsCourse.vue'),
        },
        {
          path:'watchVideo/:id',
          name:'watchVideo',
          component:()=>import('@/views/dashboardChild/videos/watchVideo.vue')
        },
                     {
          path:'uploadVideo/:id',
          name:'uploadVideo',
          component:()=>import('@/views/dashboardChild/videos/uploadVideo.vue')
        },
        {
          path:'detailVideo/:id',
          name:'detailVideo',
          component:()=> import('@/views/dashboardChild/videos/editVideo.vue')
        },

        // {
        //   path:'watchVideo/:id',
        //   name:'watchVideo',
        //   component:()=>import('@/views/dashboardChild/videos/watchVideo.vue')
        // }
       ],
      component: () => import('@/views/dashboard.vue'),
    },
  ],
})

// router.beforeEach((to, from, next) => {
//   const auth = adminAuthStore();
//   if (to.meta.requiresAuth && !auth.isAuthenticated) {
//     next("/");
//   } else {
//     next();
//   }
// })
export default router
