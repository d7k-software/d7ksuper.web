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

import themeConfig from "@/../themeConfig.js";
import deMessages from "devextreme/localization/messages/tr.json";
import ruMessages from "devextreme/localization/messages/en.json";
import { locale, loadMessages } from "devextreme/localization";
import { isMobile, isAndroid, isIOS } from "mobile-device-detect";
import { userTracker, customerSupport } from "@/utils/signalR";
import resize from "vue-resize-directive";
import { firebaseApp } from "./utils/firebase";

export default {
  directives: {
    resize,
  },
  metaInfo: {},
  data() {
    return {
      vueAppClasses: [],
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
      this.$store.dispatch("signalRStore/updateCurrentLocation", to.fullPath);
    },
  },
  methods: {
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

      // Set --vh property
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
    firebaseApp;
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
    await this.$store.dispatch("signalRStore/getAllAgents");

    const dir = this.$vs.rtl ? "rtl" : "ltr";
    document.documentElement.setAttribute("dir", dir);

    window.addEventListener("resize", this.handleWindowResize);
    window.addEventListener("scroll", this.handleScroll);
    loadMessages(deMessages);
    locale("tr");
  },
  destroyed() {
    window.removeEventListener("resize", this.handleWindowResize);
    window.removeEventListener("scroll", this.handleScroll);
  },
};
</script>
