import { createRouter, createWebHistory } from 'vue-router';
import List from '../components/List.vue';
import Book from '../components/Book.vue';

const routes = [
  { path: '/', component: List },
  { path: '/book/:id', component: Book, props: true }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
