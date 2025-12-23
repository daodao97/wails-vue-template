import { createRouter, createWebHashHistory } from 'vue-router'
import MainPage from '../components/Main/Index.vue'
import GeneralPage from '../components/General/Index.vue'

const routes = [
  { path: '/', component: MainPage },
  { path: '/settings', component: GeneralPage },
]

export default createRouter({
  history: createWebHashHistory(), // Use createWebHashHistory for hash-based routing
  routes
})
