// router/index.js
import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    component: () => import('../layout/LayOut.vue'),
    redirect:'/pages/MainPage/MainPage',
    children: [
      {
        path: '/pages/MainPage/MainPage',
        component: () => import('../pages/MainPage/MainPage.vue')
      },
      {
        path: '/pages/ListPage/ListPage',
        component: () => import('../pages/ListPage/ListPage.vue')
      },
      {
        path: '/pages/EntrancePage/EntrancePage',
        component: () => import('../pages/EntrancePage/EntrancePage.vue')
      },
    ]
  }
]

const router = createRouter({
  history: createWebHashHistory(import.meta.env.VITE_BASE_URL),
  routes
})

router.beforeEach((to, _, next) => {
  const url = new URL(window.location.href);
  const resolvedRoute = router.resolve(to);
  if(resolvedRoute.href === "#/"){
    window.location.href = `${url.origin}/web/index.html`;
  }

  next(); 
});

export default router
