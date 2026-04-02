import { createRouter, createWebHistory } from "vue-router";
import articleRoute from './article';

const routes = [
  {
    path: "/",
    name: "home",
    component: () => import("@views/HomePage.vue"),
  },
  {
    path: "/about",
    name: "about",
    component: () => import("@views/AboutPage.vue"),
  },
  articleRoute
];

export const router = createRouter({
  linkActiveClass: "active",
  linkExactActiveClass: "active",
  history: createWebHistory(),
  routes,
});
