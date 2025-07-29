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
  <div class="relative" style="z-index: 7 !important">
    <div class="vx-navbar-wrapper navbar-full p-0">
      <vs-navbar
        class="navbar-custom navbar-skelton"
        style="padding-top: 5px"
        :class="navbarClasses"
        :style="navbarStyle"
        :color="navbarColor"
      >
        <!-- <bookmarks :navbarColor="navbarColor" v-if="windowWidth >= 99asda2" /> -->
        <div class="flex w-full justify-between">
          <div class="flex items-center h-[38px]">
            <div class="con-img ml-3">
              <img
                v-if="
                  $platformSettings('COMPANYLOGO') &&
                  $platformSettings('COMPANYLOGO').statu === true
                "
                key="onlineImg"
                :src="customer.logoUrl"
                alt="logo"
                height="38"
                class="cursor-pointer block p-1"
                style="border-radius: 10px !important"
                @error="setDefaultIcon"
                :style="{
                  display: $platformSettings('COMPANYLOGO')
                    ? ''
                    : 'none!important',
                }"
              />
            </div>
            <h6
              class="mt-2 ml-1"
              v-if="
                $platformSettings('COMPANYLOGO') &&
                $platformSettings('COMPANYLOGO').statu === true
              "
            >
              <b>{{ customer.description }}</b>
            </h6>
          </div>

          <div
            v-if="
              $platformSettings('COMPANYLOGO') &&
              $platformSettings('COMPANYLOGO').statu === true
            "
            class="flex justify-center"
            :class="{ 'w-1/3 pl-32 ': $platformSettings('COMPANYLOGO') }"
          >
            <router-link
              tag="div"
              to="/"
              class="vx-logo cursor-pointer flex items-center"
              :class="{ 'ml-32': !$platformSettings('COMPANYLOGO') }"
              v-if="
                $platformSettings('LOGO') &&
                $platformSettings('LOGO').statu === true
              "
            >
              <img
                v-if="
                  $platformSettings('COMPANYLOGO') &&
                  $platformSettings('COMPANYLOGO').statu === true
                "
                :src="
                  !$platformSettings('LOGO') || $platformSettings('LOGO').param
                "
                class="fill-current text-primary"
                :class="{
                  'w-56': !$platformSettings('COMPANYLOGO'),
                  'w-32': $platformSettings('COMPANYLOGO'),
                }"
              />
            </router-link>
          </div>
          <div class="flex items-center">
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
            <Language
              v-if="
                $platformSettings('LANGUAGE') &&
                $platformSettings('LANGUAGE').statu === true
              "
            />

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
      customer: {
        logoUrl: "",
      },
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
    if (user.email != "becoca_25@hotmail.com") {
      var token = localStorage.getItem("UserToken");
      if (token != null) {
        var customerJson = await this.$http.get("v1/User/GetUserInfo");
        this.customer = customerJson.data;
        this.$store.commit("signalRStore/setCustomerDesc", this.customer);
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
  },
  methods: {
    setDefaultIcon(event) {
      event.target.src = "https://link.d7ksuper.com/logo/d7k.png"; // Varsayılan ikon yolu burada
    },
    updateLocale(l) {
      this.locale = l;
      localStorage.setItem("seciliPara", l);
      emitter.emit("ParaBirimiDegisti", l);
    },
  },
};
</script>
