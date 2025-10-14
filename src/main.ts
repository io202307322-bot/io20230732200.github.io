import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
//导入ElementPlus图标
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import router from './router/index'; // 引入路由配置

const app = createApp(App);
app.use(router);
app.use(ElementPlus)
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
  }
app.mount('#app');
