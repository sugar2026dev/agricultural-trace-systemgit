import Vue from 'vue'
import 'normalize.css/normalize.css'
import ElementUI from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'
import '@/styles/index.scss' 
import App from './App'
import store from './store'
import router from './router'
import '@/permission'

// 如果 icons 目录有问题，注释掉下面这一行可以防止白屏
// import '@/icons' 

Vue.use(ElementUI)
Vue.config.productionTip = false

new Vue({
  el: '#app',
  router,
  store,
  render: h => h(App)
})