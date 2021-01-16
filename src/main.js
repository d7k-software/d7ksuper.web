import Vue from "vue";
import App from "./App.vue";
import { version } from "../package.json";
// Vuesax Component Framework
import Vuesax from "vuesax";
import "material-icons/iconfont/material-icons.css"; //Material Icons
import "vuesax/dist/vuesax.css"; // Vuesax
import VModal from 'vue-js-modal'

import "devextreme/dist/css/dx.common.css";
import "devextreme/dist/css/dx.light.css";
//import 'devextreme/dist/css/dx.dark.css';

Vue.use(Vuesax);

Vue.use(require("vue-moment"));

//Vue.prototype.$apiUrl = "https://api.d7ksuper.com/api/v1/";
Vue.prototype.$apiUrl = "https://dev-api.d7ksuper.com/api/v1/";

// axios
import axios from "./axios.js";
Vue.prototype.$http = axios;

axios.interceptors.request.use(config => {
  //Token Bilgisi Global Olarak
  var token = localStorage.getItem("UserToken");
  config.headers["Authorization"] = "Bearer " + token;
  config.headers["Content-Type"] = "application/json";
  return config;
});

function LoadingRemoving() {
  const appLoading = document.getElementsByClassName(
    "vs-loading-color-null"
  )[0];
  if (appLoading) {
    appLoading.style.display = "none";
  }
}
axios.interceptors.response.use(null, async error => {
  if (error.response.status == 401) {
    localStorage.removeItem("UserToken");
    router.push({ name: "pages/login" });
    LoadingRemoving();
  }
  if (error.response.status == 403) {
    router.push({ name: "page-error-403" });
    LoadingRemoving();
  }
  return Promise.reject(error);
});

// Filters
import "./filters/filters.js";

//Printers
import "./filters/printerShaesk.js";

// Theme Configurations
import "../themeConfig.js";

// Globally Registered Components
import "./globalComponents.js";

// Styles: SCSS
import "./assets/scss/main.scss";

// Tailwind
import "@/assets/css/main.css";

// Vue Router
import router from "./router";

import VueMeta from 'vue-meta'

Vue.use(VueMeta)
// Vuex Store
import store from "./store/store";

// Vuejs - Vue wrapper for hammerjs
import { VueHammer } from "vue2-hammer";
Vue.use(VueHammer);

// PrismJS
import "prismjs";
import "prismjs/themes/prism-tomorrow.css";

// Feather font icon
require("./assets/css/iconfont.css");

import * as firebase from "firebase/app";
import "firebase/firestore";
import "firebase/analytics";
import { metadata } from "core-js/fn/reflect";

// Vue select css
// Note: In latest version you have to add it separately
// import 'vue-select/dist/vue-select.css';

var firebaseConfig = {
  apiKey: "AIzaSyAp7r3XcldGnZ7gx1YH7OLGUzxvulCdT4U",
  authDomain: "d7ksuper-panel-ebe4a.firebaseapp.com",
  databaseURL: "https://d7ksuper-panel-ebe4a.firebaseio.com",
  projectId: "d7ksuper-panel-ebe4a",
  storageBucket: "d7ksuper-panel-ebe4a.appspot.com",
  messagingSenderId: "472507559295",
  appId: "1:472507559295:web:e1d9239fcaf657e2e0fe4a",
  measurementId: "G-D46XL7P34Z"
};

firebase.initializeApp(firebaseConfig);
firebase.analytics();

Vue.config.productionTip = false;
Vue.use(VModal);

// alias
Vue.prototype.$analytics = firebase.analytics();

Vue.prototype.$logWrite = function(propertyName,meta_data,meta_value) {
  var user =JSON.parse(localStorage.getItem("UserData"));
  console.log(user);
  this.$analytics.setUserId(user.email);
  this.$analytics.setUserProperties(user);
  firebase.analytics().setCurrentScreen(page);
  firebase.analytics().logEvent(propertyName,meta_data,meta_value);
};

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount("#app");
