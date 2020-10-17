import Vue from 'vue'
import App from './App.vue'

// Vuesax Component Framework
import Vuesax from 'vuesax'
import 'material-icons/iconfont/material-icons.css' //Material Icons
import 'vuesax/dist/vuesax.css' // Vuesax

import 'devextreme/dist/css/dx.common.css';
import 'devextreme/dist/css/dx.light.css';


Vue.use(Vuesax);

Vue.use(require('vue-moment'));


Vue.prototype.$apiUrl="https://dev-api.d7ksuper.com/api/v1/";
// axios
import axios from './axios.js'
Vue.prototype.$http = axios;


axios.interceptors.request.use(config => {
  //Token Bilgisi Global Olarak
  var token= localStorage.getItem('UserToken');
  config.headers["Authorization"] = "Bearer "+token;
  return config;

});

//Hata Mesajı Global Olarak
axios.interceptors.response.use(config => {
  if (config.status === 401) {
      alert("Oturum Süreniz Sona Erdi Lütfen Choysesdan Tekrar Giriş Yapınız!");
  }
  return config;
});

// Filters
import './filters/filters.js'


// Theme Configurations
import '../themeConfig.js'


// Globally Registered Components
import './globalComponents.js'


// Styles: SCSS
import './assets/scss/main.scss'


// Tailwind
import '@/assets/css/main.css'


// Vue Router
import router from './router'


// Vuex Store
import store from './store/store'


// Vuejs - Vue wrapper for hammerjs
import { VueHammer } from 'vue2-hammer'
Vue.use(VueHammer)


// PrismJS
import 'prismjs'
import 'prismjs/themes/prism-tomorrow.css'


// Feather font icon
require('./assets/css/iconfont.css')


// Vue select css
// Note: In latest version you have to add it separately
// import 'vue-select/dist/vue-select.css';


Vue.config.productionTip = false

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')
