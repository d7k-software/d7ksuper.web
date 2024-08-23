<!-- =========================================================================================
  File Name: App.vue
  Description: Main vue file - APP
  ----------------------------------------------------------------------------------------
  Item Name: Vuexy - Vuejs, HTML & Laravel Admin Dashboard Template
  Author: Pixinvent
  Author URL: http://www.themeforest.net/user/pixinvent
========================================================================================== -->

<template>
  <div id="app" :class="vueAppClasses" v-resize="onResize">
    <router-view @setAppClasses="setAppClasses" />
  </div>
</template>

<script>
import { version } from "../package.json";
import * as firebase from "firebase/app";
import "firebase/messaging";
import themeConfig from "@/../themeConfig.js";
import deMessages from "devextreme/localization/messages/tr.json";
import ruMessages from "devextreme/localization/messages/en.json";
import { locale, loadMessages } from "devextreme/localization";
import { isMobile, isAndroid, isIOS } from "mobile-device-detect";
import { userTracker, customerSupport, logger } from "@/utils/signalR";
import resize from "vue-resize-directive";

export default {
  metaInfo: {
    changed(metaInfo) {
      firebase.analytics().logEvent("sayfa", "sayfaAdi", metaInfo.title);
    },
  },
  directives: {
    resize,
  },
  data() {
    return {
      vueAppClasses: [],
      messaging: firebase.messaging(),
    };
  },
  watch: {
    "$store.state.theme"(val) {
      this.toggleClassInBody(val);
    },
    "$vs.rtl"(val) {
      document.documentElement.setAttribute("dir", val ? "rtl" : "ltr");
    },
    $route(to) {
      if (logger) {
        console.log(logger);
        this.$store.dispatch("signalRStore/updateCurrentLocation", to.fullPath);
      }
    },
  },
  methods: {
    // async manageTraceID() {
    //   if (logger) {
    //     let isTabReloaded = sessionStorage.getItem("isTabReloaded");
    //     //Sayfanın yenilendiğini mi yoksa henüz yeni mi açıldığını anlamak için bayrak ekliyorum
    //     console.log(isTabReloaded);
    //     if (!isTabReloaded) {
    //       //yenilenmemişse
    //       // Sekme sayacını al
    //       let tabCount = parseInt(localStorage.getItem("tabCount")) || 0;
    //       localStorage.setItem("tabCount", ++tabCount);
    //       sessionStorage.setItem("isTabReloaded", "true");
    //     }

    //     // Mevcut bir tracer ID'yi kontrol et
    //     let traceID = localStorage.getItem("traceID");
    //     if (!traceID) {
    //       // Tracer ID yoksa yeni bir ID oluştur
    //       await this.$store.dispatch("signalRStore/getTraceId");
    //     }
    //     console.log("Current Trace ID:", traceID);

    //     // Sekme kapatılırken sayaç ve tracer ID yönetimi
    //     window.addEventListener("beforeunload", (event) => {
    //       // Öncelikle isTabReloaded'ı kontrol etmiyoruz
    //       let tabCount = parseInt(localStorage.getItem("tabCount")) || 0;
    //       tabCount--;

    //       if (tabCount <= 0) {
    //         // Son sekme kapatıldığında tracer ID'yi sil
    //         localStorage.removeItem("traceID");
    //         localStorage.removeItem("tabCount");
    //       } else {
    //         localStorage.setItem("tabCount", tabCount);
    //       }

    //       // Yeniden yüklenmişse, işlemi durdur
    //       if (sessionStorage.getItem("isTabReloaded")) {
    //         sessionStorage.removeItem("isTabReloaded");
    //         event.preventDefault(); // Sayfa yenileniyorsa işlemi durdur
    //       }
    //     });
    //   }
    // },
    onResize() {
      const element = document.querySelector(".vx-navbar");
      if (element) {
        const height = element.offsetHeight;
        this.$store.commit("horizontalNavStore/setNavbarHeight", height);
      }
    },
    receiveMessage() {
      // try {
      //   this.messaging.onMessage(payload => {
      //     var notification = payload.notification;
      //     this.$vs.notify({
      //       time: 4000,
      //       title: notification.title,
      //       text: notification.body,
      //       color: "success",
      //       position: "top-right",
      //       icon: "mail"
      //     });
      //   });
      // } catch (e) {}
    },
    toggleClassInBody(className) {
      if (className === "dark") {
        if (document.body.className.match("theme-semi-dark"))
          document.body.classList.remove("theme-semi-dark");
        document.body.classList.add("theme-dark");
      } else if (className === "semi-dark") {
        if (document.body.className.match("theme-dark"))
          document.body.classList.remove("theme-dark");
        document.body.classList.add("theme-semi-dark");
      } else {
        if (document.body.className.match("theme-dark"))
          document.body.classList.remove("theme-dark");
        if (document.body.className.match("theme-semi-dark"))
          document.body.classList.remove("theme-semi-dark");
      }
    },
    setAppClasses(classesStr) {
      this.vueAppClasses.push(classesStr);
    },
    handleWindowResize() {
      this.$store.commit("UPDATE_WINDOW_WIDTH", window.innerWidth);

      document.documentElement.style.setProperty(
        "--vh",
        `${window.innerHeight * 0.01}px`
      );
    },
    handleScroll() {
      this.$store.commit("UPDATE_WINDOW_SCROLL_Y", window.scrollY);
    },
  },
  mounted() {
    this.onResize();
    this.$store.dispatch(
      "signalRStore/updateCurrentLocation",
      this.$route.fullPath
    );
    this.toggleClassInBody(themeConfig.theme);
    this.$store.commit("UPDATE_WINDOW_WIDTH", window.innerWidth);

    const vh = window.innerHeight * 0.01;
    // Then we set the value in the --vh custom property to the root of the document
    document.documentElement.style.setProperty("--vh", `${vh}px`);

    var user = JSON.parse(localStorage.getItem("UserData"));
    this.$analytics.setUserId(user.email);
    this.$analytics.setUserProperties(user);

    if (isMobile) {
      if (isAndroid)
        window.location.href = "market://details?id=com.d7ksuper.dinamoerp";
      if (isIOS)
        window.location.href =
          "https://apps.apple.com/tr/app/d7ksuper/id1528409473?l=tr";
    } else {
    }
  },
  async created() {
    if (!customerSupport || !userTracker) {
      await this.$store.dispatch("signalRStore/hubStarts");
    }
    if (localStorage.getItem("UserData")) {
      // await this.manageTraceID();
    }
    await this.$store.dispatch("signalRStore/getAllAgents");

    const dir = this.$vs.rtl ? "rtl" : "ltr";
    document.documentElement.setAttribute("dir", dir);

    window.addEventListener("resize", this.handleWindowResize);
    window.addEventListener("scroll", this.handleScroll);
    loadMessages(deMessages);
    locale("tr");

    firebase
      .messaging()
      .requestPermission()
      .then(() => {
        return firebase
          .messaging()
          .getToken()
          .then((token) => {
            localStorage.setItem("NotifiToken", token);

            var userData = localStorage.getItem("UserData");
            if (userData != null)
              this.$http.get("v1/User/TokenRegisterWeb?regToken=" + token);

            fetch(
              "https://iid.googleapis.com/iid/v1/" +
                token +
                "/rel/topics/general",
              {
                method: "POST",
                headers: new Headers({
                  Authorization:
                    "key=AAAA2RQPIqw:APA91bHmKTHP2o_IoJYBwN_XWYmgmtEQ5ESucvM7QFKPKDp675OD9Ncgo-zxiXuC5Z_c2pWcjucjWsVC4euzZzr9UbTNY_enNcPgVaZmDnF5ApQmNcKgNGWNscx7ReD1jc-WCCKL4OEo",
                }),
              }
            )
              .then((response) => {
                if (response.status < 200 || response.status >= 400) {
                  throw (
                    "Error subscribing to topic: " +
                    response.status +
                    " - " +
                    response.text()
                  );
                }
              })
              .catch((error) => {
                console.error(error);
              });
          })
          .catch((err) => {
            console.log("Error", err);
          });
      });

    this.receiveMessage();
  },
  destroyed() {
    window.removeEventListener("resize", this.handleWindowResize);
    window.removeEventListener("scroll", this.handleScroll);
  },
};
</script>
