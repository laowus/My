import { createRouter, createWebHashHistory } from "vue-router";
import Home from "../views/Home.vue";
import Setting from "../views/Setting.vue";
import My from "../views/My.vue";

const routes = [
  {
    name: "首页",
    path: "/",
    component: Home
  },
  {
    name: "设置",
    path: "/setting",
    component: Setting
  },
  {
    name: "我的",
    path: "/my",
    component: My
  }
];

export const router = createRouter({
  history: createWebHashHistory(),
  routes
});
