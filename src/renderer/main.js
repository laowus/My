import { createApp } from "vue";
import App from "./App.vue";
import "./assets/styles/reset.css";
import "./assets/styles/global.css";
import "./assets/styles/iconfont/iconfont.css";
//Router
import { router } from "./route/router";
//LazyLoad
import VueLazyLoad from "vue3-lazyload";
import { createPinia } from "pinia";
import piniaPersist from "pinia-plugin-persist";

const pinia = createPinia();
pinia.use(piniaPersist);

window.$ = document.querySelector.bind(document);
const app = createApp(App);

//应用：配置全局异常处理器
app.config.errorHandler = (err, vm, info) => {
  console.log(err, vm, info);
};
app
  .use(pinia)
  .use(router)
  .use(VueLazyLoad, {
    loading: "icon.png",
    error: "icon.png"
  })
  .mount("#app");
