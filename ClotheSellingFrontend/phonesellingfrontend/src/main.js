// import './assets/main.css'

// import { createApp } from 'vue'
// import App from './App.vue'

// createApp(App).mount('#app')

import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";
import router from "./routers"; //
import Antd from "ant-design-vue";
import "ant-design-vue/dist/reset.css";

const app = createApp(App);
const pinia = createPinia();
app.use(pinia); // Sử dụng Pinia cho state management

app.use(router); //
app.use(Antd); // Sử dụng Ant Design Vue

app.mount("#app");
