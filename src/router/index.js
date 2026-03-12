import { createWebHistory, createRouter } from 'vue-router'

import HomeView from '@/views/HomeView.vue'
import JobsView from '@/views/JobsView.vue'
import JobView from '@/views/JobView.vue'
import AddJobView from '@/views/AddJobView.vue'

const routes = [
  { path: '/', component: HomeView },
  {
    path: '/jobs',
    component: JobsView,
  },
  {
    path: '/jobs/:id',
    component: JobView,
  },
  {
    path: '/add-job',
    component: AddJobView,
  },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})
