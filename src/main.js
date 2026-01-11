
import Vue from 'vue'
import 'normalize.css/normalize.css'
import ElementUI from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'
import '@/styles/index.scss' 
import App from './App'
import store from './store'
import router from './router'
import '@/permission'

// 模拟Element UI 绿色主题 (通过覆盖样式实现，这里做简单配置)
Vue.use(ElementUI)

Vue.config.productionTip = false

new Vue({
  el: '#app',
  router,
  store,
  render: h => h(App)
})