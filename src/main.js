import Vue from "vue";
import App from "./App.vue";
import { version } from "../package.json";
// Vuesax Component Framework
import Vuesax from "vuesax";
import notification from "vue-notification-ui";
Vue.use(notification, {
  position: "notification-top-right", // top, bottom, left, right
  duration: 5000, // default
  left: 20, // default
  bottom: 20, // default
  top: 20, // default
  right: 40, // default
});
import "material-icons/iconfont/material-icons.css"; //Material Icons
import "vuesax/dist/vuesax.css"; // Vuesax

import "devextreme/dist/css/dx.common.css";
import "devextreme/dist/css/dx.light.css";
import { baseURL } from "./productionStatus";
//import 'devextreme/dist/css/dx.dark.css';
import VueHtmlToPaper from "vue-html-to-paper";

const options = {
  name: "_blank",
  specs: ["fullscreen=yes", "titlebar=yes", "scrollbars=yes"],
  styles: [
    "https://dev-panel.d7ksuper.com/assets/css/main.css",
    "https://dev-panel.d7ksuper.com/assets/scss/main.css",
    "https://dev-panel.d7ksuper.com/assets/css/iconfont.css",
    "https://dev-panel.d7ksuper.com/assets/css/loader.css",
    "https://unpkg.com/kidlat-css/css/kidlat.css",
    "https://dev-panel.d7ksuper.com/loader.css",
    "https://cdn.jsdelivr.net/npm/vuesax/dist/vuesax.css",
    "https://maxcdn.bootstrapcdn.com/bootstrap/4.0.0/css/bootstrap.min.css",
    "https://fonts.googleapis.com/icon?family=Material+Icons",
  ],
  timeout: 1000, // default timeout before the print window appears
  autoClose: true, // if false, the window will not close after printing
  windowTitle: window.document.title, // override the window title
};

Vue.use(VueHtmlToPaper, options);

Vue.use(Vuesax);

import Autocomplete from "v-autocomplete";

// You need a specific loader for CSS files like https://github.com/webpack/css-loader
import "v-autocomplete/dist/v-autocomplete.css";

Vue.use(Autocomplete);

Vue.use(require("vue-moment"));

Vue.prototype.$apiUrl = baseURL;

// axios
import axios from "./axios.js";
Vue.prototype.$http = axios;

import VueMask from "v-mask";
Vue.use(VueMask);

axios.interceptors.request.use((config) => {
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
axios.interceptors.response.use(null, async (error) => {
  if (error.response.status == 401) {
    localStorage.removeItem("UserToken");
    router.push({
      name: "pages/login",
    });
    LoadingRemoving();
  }
  if (error.response.status == 403) {
    router.push({
      name: "page-error-403",
    });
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

import VueMeta from "vue-meta";
Vue.filter("toCurrency", function (value, paraBirimi) {
  if (typeof value !== "number") {
    return value;
  }

  var birim = "";
  if (paraBirimi == "$") {
    birim = "USD";
  } else if (paraBirimi == "€") {
    birim = "EUR";
  } else if (paraBirimi == "£") {
    birim = "GBP";
  } else {
    birim = "TRY";
  }
  var formatter = new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: birim,
    minimumFractionDigits: 0,
  });
  return formatter.format(value);
});
Vue.use(VueMeta);
// Vuex Store
import store from "./store/store";
import VueQRCodeComponent from "vue-qr-generator";
Vue.component("qr-code", VueQRCodeComponent);
// Vuejs - Vue wrapper for hammerjs
import { VueHammer } from "vue2-hammer";
Vue.use(VueHammer);

// PrismJS
import "prismjs";
import "prismjs/themes/prism-tomorrow.css";

// Feather font icon
require("./assets/css/iconfont.css");

import vueCalendar from "vue2-simple-calendar";

Vue.use(vueCalendar);

import { metadata } from "core-js/fn/reflect";

// Vue select css
// Note: In latest version you have to add it separately
// import 'vue-select/dist/vue-select.css';

//alias

Vue.prototype.$logWrite = function (propertyName, meta_data, meta_value) {};

new Vue({
  router,
  store,
  render: (h) => h(App),
}).$mount("#app");
