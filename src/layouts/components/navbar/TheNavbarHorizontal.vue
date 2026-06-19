<!-- =========================================================================================
  File Name: TheNavbar.vue
  Description: Navbar component
  Component Name: TheNavbar
  ----------------------------------------------------------------------------------------
  Item Name: Vuexy - Vuejs, HTML & Laravel Admin Dashboard Template
  Author: Pixinvent
  Author URL: http://www.themeforest.net/user/pixinvent
========================================================================================== -->

<template>
  <div class="relative horizontal-top-navbar" style="z-index: 10 !important">
    <div class="vx-navbar-wrapper navbar-full p-0">
      <vs-navbar
        class="navbar-custom navbar-skelton"
        style="padding-top: 5px"
        :class="navbarClasses"
        :style="navbarStyle"
        :color="navbarColor"
      >
        <!-- <bookmarks :navbarColor="navbarColor" v-if="windowWidth >= 99asda2" /> -->
        <div class="navbar-branding-row relative flex w-full items-center">
          <nav-branding variant="horizontal" class="flex min-w-0 z-10" />
          <div class="flex items-center flex-shrink-0 ml-auto z-10 relative">
            <vs-dropdown
              v-if="paraBirimiGoster"
              vs-custom-content
              vs-trigger-click
              class="cursor-pointer"
              style="margin-right: 10px"
            >
              <span class="cursor-pointer flex items-center i18n-locale">
                <img class="h-4 w-5" :src="i18n_locale_img" />
                <span class="hidden sm:block ml-2">
                  {{ getCurrentLocaleData.lang }}
                </span>
              </span>
              <vs-dropdown-menu class="w-48 i18n-dropdown vx-navbar-dropdown">
                <vs-dropdown-item @click="updateLocale('$')">
                  <img
                    class="h-4 w-5 mr-1"
                    src="https://bigpara.hurriyet.com.tr/Assets/images/mini_bayrak/USDTRY.png"
                    alt="$"
                  />Dolar &nbsp;
                </vs-dropdown-item>
                <vs-dropdown-item @click="updateLocale('€')">
                  <img
                    class="h-4 w-5 mr-1"
                    src="https://bigpara.hurriyet.com.tr/Assets/images/mini_bayrak/EURTRY.png"
                    alt="€"
                  />Euro &nbsp;
                </vs-dropdown-item>
                <vs-dropdown-item @click="updateLocale('₺')">
                  <img
                    class="h-4 w-5 mr-1"
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Flag_of_Turkey.svg/640px-Flag_of_Turkey.svg.png"
                    alt="₺"
                  />Türk Lirası &nbsp;
                </vs-dropdown-item>
              </vs-dropdown-menu>
            </vs-dropdown>
            <app-hard-refresh />
            <Language />

            <CustomerSupportNavBar />
            <asked-questions
              v-if="
                $platformSettings('SSS') &&
                $platformSettings('SSS').statu === true
              "
            />
            <nav-contact-us />
            <!-- <search-bar class="mr-4" /> -->
            <company-select-drop-down
              v-if="$platformSettings('COMPANYSELECT')"
            />

            <notification-drop-down />

            <profile-drop-down />
          </div>
          <nav-platform-logo />
        </div>
      </vs-navbar>
    </div>
  </div>
</template>

<script>
import Bookmarks from "./components/Bookmarks.vue";
import SearchBar from "./components/SearchBar.vue";
import NotificationDropDown from "./components/NotificationDropDown.vue";
import CompanySelectDropDown from "./components/CompanySelectDropDown.vue";
import NavContactUs from "./components/NavContactUs.vue";
import ProfileDropDown from "./components/ProfileDropDown.vue";
import Logo from "../Logo.vue";
import AskedQuestions from "./components/askedQuestions.vue";
import CustomerSupportNavBar from "./components/CustomerSupportNavbar.vue";
import Language from "./components/Locale.vue";
import AppHardRefresh from "./components/AppHardRefresh.vue";
import NavBranding from "./components/NavBranding.vue";
import NavPlatformLogo from "./components/NavPlatformLogo.vue";
import { syncHorizontalTopNavbarOffset } from "@/utils/horizontalNavLayout";
var emitter = require("tiny-emitter/instance");

export default {
  name: "the-navbar-horizontal",
  props: {
    logo: { type: String },
    navbarType: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      locale: "$",
      paraBirimiGoster: false,
    };
  },
  components: {
    Logo,
    Bookmarks,
    SearchBar,
    CustomerSupportNavBar,
    NotificationDropDown,
    ProfileDropDown,
    CompanySelectDropDown,
    NavContactUs,
    AskedQuestions,
    Language,
    AppHardRefresh,
    NavBranding,
    NavPlatformLogo,
  },
  computed: {
    navbarColor() {
      let color = "#fff";
      if (this.navbarType === "sticky") color = "#f7f7f7";
      else if (this.navbarType === "static") {
        if (this.scrollY < 50) {
          color = "#f7f7f7";
        }
      }

      if (this.isThemedark === "dark") {
        if (color === "#fff") {
          color = "#10163a";
        } else {
          color = "#262c49";
        }
      }

      return color;
    },
    isThemedark() {
      return this.$store.state.theme;
    },
    navbarStyle() {
      return this.navbarType === "static"
        ? { transition: "all .25s ease-in-out" }
        : {};
    },
    navbarClasses() {
      return this.scrollY > 5 && this.navbarType === "static"
        ? null
        : "d-theme-dark-light-bg shadow-none";
    },
    scrollY() {
      return this.$store.state.scrollY;
    },
    verticalNavMenuWidth() {
      return this.$store.state.verticalNavMenuWidth;
    },
    windowWidth() {
      return this.$store.state.windowWidth;
    },
    i18n_locale_img() {
      if (this.locale === "$")
        return "https://bigpara.hurriyet.com.tr/Assets/images/mini_bayrak/USDTRY.png";
      else if (this.locale === "€")
        return "https://bigpara.hurriyet.com.tr/Assets/images/mini_bayrak/EURTRY.png";
      else
        return "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Flag_of_Turkey.svg/640px-Flag_of_Turkey.svg.png";
    },
    getCurrentLocaleData() {
      if (this.locale === "$") return { flag: "$", lang: "Dolar" };
      else if (this.locale === "€") return { flag: "€", lang: "Euro" };
      else return { flag: "₺", lang: "Türk Lirası" };
    },
  },
  async created() {
    var user = JSON.parse(localStorage.getItem("UserData"));
    if (user && user.email != "becoca_25@hotmail.com") {
      var token = localStorage.getItem("UserToken");
      if (token != null) {
        if (this.$route.name == "finansHome") {
          this.paraBirimiGoster = true;
        } else {
          this.paraBirimiGoster = false;
        }
      }
    }
  },
  mounted() {
    var self = this;
    this.locale = localStorage.getItem("seciliPara");
    emitter.on("ParaBirimiGoster", function (goster) {
      self.paraBirimiGoster = goster;
    });
    this.$nextTick(() => {
      syncHorizontalTopNavbarOffset();
      requestAnimationFrame(() => syncHorizontalTopNavbarOffset());
    });
  },
  updated() {
    this.$nextTick(() => {
      syncHorizontalTopNavbarOffset();
      this.$root.$emit("horizontal-nav-layout-changed");
    });
  },
  methods: {
    updateLocale(l) {
      this.locale = l;
      localStorage.setItem("seciliPara", l);
      emitter.emit("ParaBirimiDegisti", l);
    },
  },
};
</script>
