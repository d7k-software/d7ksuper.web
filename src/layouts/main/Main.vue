<!-- =========================================================================================
    File Name: Main.vue
    Description: Main layout
    ----------------------------------------------------------------------------------------
    Item Name: Vuexy - Vuejs, HTML & Laravel Admin Dashboard Template
    Author: Pixinvent
    Author URL: http://www.themeforest.net/user/pixinvent
========================================================================================== -->

<template>
  <div
    class="layout--main"
    :class="[
      layoutTypeClass,
      navbarClasses,
      footerClasses,
      { 'no-scroll': isAppPage },
    ]"
  >
    <the-customizer
      v-if="!disableCustomizer"
      :footerType="footerType"
      :hideScrollToTop="hideScrollToTop"
      :navbarType="navbarType"
      :navbarColor="navbarColor"
      :routerTransition="routerTransition"
      @toggleHideScrollToTop="toggleHideScrollToTop"
      @updateFooter="updateFooter"
      @updateNavbar="updateNavbar"
      @updateNavbarColor="updateNavbarColor"
      @updateRouterTransition="updateRouterTransition"
    />

    <v-nav-menu
      :navMenuItems="navMenuItems"
      title="D7KSUPER"
      parent=".layout--main"
      style="z-index: 7 !important"
    />

    <div
      id="content-area"
      ref="contentArea"
      :class="[contentAreaClass, { 'show-overlay': bodyOverlay }]"
    >
      <div id="content-overlay" />

      <!-- Navbar -->

      <template v-if="mainLayoutType === 'horizontal' && windowWidth >= 1200">
        <the-navbar-horizontal
          :navbarType="navbarType"
          :class="[
            { 'text-white': isNavbarDark && !isThemeDark },
            { 'text-base': !isNavbarDark && isThemeDark },
          ]"
        />

        <div style="height: 62px" v-if="navbarType === 'static'"></div>

        <h-nav-menu
          :class="[
            { 'text-white': isNavbarDark && !isThemeDark },
            { 'text-base': !isNavbarDark && isThemeDark },
          ]"
          :navMenuItems="navMenuItems"
        />

        <div
          v-if="showHorizontalNavSpacer"
          class="horizontal-nav-spacer"
          :style="{
            height: `${horizontalNavSpacerHeight}px`,
            minHeight: 'var(--horizontal-nav-spacer-height, 0px)',
          }"
          aria-hidden="true"
        />
      </template>

      <template v-else>
        <the-navbar-vertical
          :navbarColor="navbarColor"
          :class="[
            { 'text-white': isNavbarDark && !isThemeDark },
            { 'text-base': !isNavbarDark && isThemeDark },
          ]"
        />
      </template>
      <!-- /Navbar -->

      <div class="content-wrapper">
        <div class="router-view" style="padding-bottom: 0px !important">
          <div class="router-content" ref="routerContent" v-if="isReady">
            <transition :name="routerTransition">
              <div
                v-if="$route.meta.breadcrumb || $route.meta.pageTitle"
                class="router-header flex flex-wrap items-center mb-6"
              >
                <div
                  class="content-area__heading"
                  :class="{
                    'pr-4 border-0 md:border-r border-solid border-grey-light':
                      $route.meta.breadcrumb,
                  }"
                >
                  <h2 class="mb-1">{{ routeTitle }}</h2>
                </div>
                <!-- BREADCRUMB -->
                <vx-breadcrumb
                  class="ml-4 md:block hidden"
                  v-if="$route.meta.breadcrumb"
                  :route="$route"
                  :isRTL="$vs.rtl"
                />

                <!-- DROPDOWN -->
                <vs-dropdown
                  vs-trigger-click
                  class="ml-auto md:block hidden cursor-pointer"
                >
                  <vs-button radius icon="icon-settings" icon-pack="feather" />

                  <vs-dropdown-menu class="w-32">
                    <vs-dropdown-item>
                      <div
                        @click="$router.push('/pages/profile').catch(() => {})"
                        class="flex items-center"
                      >
                        <feather-icon
                          icon="UserIcon"
                          class="inline-block mr-2"
                          svgClasses="w-4 h-4"
                        />
                        <span>Profile</span>
                      </div>
                    </vs-dropdown-item>
                    <vs-dropdown-item>
                      <div
                        @click="$router.push('/apps/todo').catch(() => {})"
                        class="flex items-center"
                      >
                        <feather-icon
                          icon="CheckSquareIcon"
                          class="inline-block mr-2"
                          svgClasses="w-4 h-4"
                        />
                        <span>Tasks</span>
                      </div>
                    </vs-dropdown-item>
                    <vs-dropdown-item>
                      <div
                        @click="$router.push('/apps/email').catch(() => {})"
                        class="flex items-center"
                      >
                        <feather-icon
                          icon="MailIcon"
                          class="inline-block mr-2"
                          svgClasses="w-4 h-4"
                        />
                        <span>Inbox</span>
                      </div>
                    </vs-dropdown-item>
                  </vs-dropdown-menu>
                </vs-dropdown>
              </div>
            </transition>

            <div class="content-area__content" ref="contentAreaContent">
              <back-to-top
                bottom="5%"
                :right="$vs.rtl ? 'calc(100% - 2.2rem - 38px)' : '30px'"
                visibleoffset="500"
                v-if="!hideScrollToTop"
              >
                <vs-button
                  icon-pack="feather"
                  icon="icon-arrow-up"
                  class="shadow-lg btn-back-to-top"
                />
              </back-to-top>
              <transition :name="routerTransition" mode="out-in">
                <router-view
                  @changeRouteTitle="changeRouteTitle"
                  @setAppClasses="
                    (classesStr) => $emit('setAppClasses', classesStr)
                  "
                />
              </transition>
            </div>
          </div>
        </div>
      </div>

      <the-footer />
    </div>
    <B2bCustomerSupport
      v-if="$platformSettings('LIVECHAT') && getMyUser.b2BCariCode !== null"
    />
    <BubleWidget
      v-if="$platformSettings('SUGGESTION') && getMyUser.b2BCariCode !== null"
    />
  </div>
</template>

<script>
import BackToTop from "vue-backtotop";
import HNavMenu from "@/layouts/components/horizontal-nav-menu/HorizontalNavMenu.vue";
import TheNavbarHorizontal from "@/layouts/components/navbar/TheNavbarHorizontal.vue";
import TheCustomizer from "@/layouts/components/customizer/TheCustomizer.vue";
import TheNavbarVertical from "@/layouts/components/navbar/TheNavbarVertical.vue";
import TheFooter from "@/layouts/components/TheFooter.vue";
import themeConfig from "@/../themeConfig.js";
import VNavMenu from "@/layouts/components/vertical-nav-menu/VerticalNavMenu.vue";
import VueResizeObserver from "vue-resize-observer";
import { mapGetters } from "vuex/dist/vuex.common.js";
import { checkPlatform } from "../../utils/checkPlatform";
import B2bCustomerSupport from "@/layouts/components/CustomerSupport/CustomerSupport.vue";
import BubleWidget from "../components/BubleWidget/BubleWidget.vue";
import axios from "axios";
import { applyUserTheme } from "@/utils/applyUserTheme";
import { updateHorizontalNavLayout } from "@/utils/horizontalNavLayout";
export default {
  components: {
    BubleWidget,
    B2bCustomerSupport,
    BackToTop,
    HNavMenu,
    TheFooter,
    TheNavbarHorizontal,
    TheNavbarVertical,
    VNavMenu,
    TheCustomizer,
    VueResizeObserver,
  },
  data() {
    return {
      isReady: false,
      width: null,
      height: null,
      observer: null,
      disableCustomizer: themeConfig.disableCustomizer,
      footerType: themeConfig.footerType || "static",
      hideScrollToTop: themeConfig.hideScrollToTop,
      isNavbarDark: false,
      navbarColor: themeConfig.navbarColor || "#fff",
      navbarType: themeConfig.navbarType || "floating",
      navMenuItems: [],
      routerTransition: themeConfig.routerTransition || "none",
      routeTitle: this.$route.meta.pageTitle,
      contentAreaResizeHandler: null,
      horizontalNavSpacerHeight: 0,
    };
  },

  watch: {
    $route() {
      this.routeTitle = this.$route.meta.pageTitle;
      this.updateContentAreaHeight();
    },
    isThemeDark(val) {
      const color = this.navbarColor === "#fff" && val ? "#10163a" : "#fff";
      this.updateNavbarColor(color);
    },
    "$store.state.mainLayoutType"(val) {
      this.setNavMenuVisibility(val);
      this.$nextTick(() => {
        this.applyHorizontalNavLayout();
        this.setupHorizontalNavObservers();
        this.updateContentAreaHeight();
      });
    },
    navbarType() {
      this.$nextTick(() => {
        requestAnimationFrame(() => {
          this.applyHorizontalNavLayout();
          this.setupHorizontalNavObservers();
          this.updateContentAreaHeight();
        });
      });
    },
    footerType() {
      this.updateContentAreaHeight();
    },
    windowWidth() {
      this.applyHorizontalNavLayout();
      this.setupHorizontalNavObservers();
      this.updateContentAreaHeight();
    },
    isReady(val) {
      if (val) {
        this.$nextTick(() => {
          requestAnimationFrame(() => {
            this.applyHorizontalNavLayout();
            this.updateContentAreaHeight();
          });
        });
      }
    },
  },
  computed: {
    ...mapGetters("signalRStore", ["getMyUser"]),
    showHorizontalNavSpacer() {
      return (
        this.mainLayoutType === "horizontal" &&
        this.windowWidth >= 1200 &&
        (this.navbarType === "sticky" || this.navbarType === "floating")
      );
    },

    bodyOverlay() {
      return this.$store.state.bodyOverlay;
    },
    contentAreaClass() {
      if (this.mainLayoutType === "vertical") {
        if (this.verticalNavMenuWidth === "default")
          return "content-area-reduced";
        else if (this.verticalNavMenuWidth === "reduced")
          return "content-area-lg";
        else return "content-area-full";
      } else return "content-area-full";
    },
    footerClasses() {
      return {
        "footer-hidden": this.footerType === "hidden",
        "footer-sticky": this.footerType === "sticky",
        "footer-static": this.footerType === "static",
      };
    },
    isAppPage() {
      return this.$route.meta.no_scroll;
    },
    isThemeDark() {
      return this.$store.state.theme === "dark";
    },
    layoutTypeClass() {
      return `main-${this.mainLayoutType}`;
    },
    mainLayoutType() {
      return this.$store.state.mainLayoutType;
    },
    navbarClasses() {
      return {
        "navbar-hidden": this.navbarType === "hidden",
        "navbar-sticky": this.navbarType === "sticky",
        "navbar-static": this.navbarType === "static",
        "navbar-floating": this.navbarType === "floating",
      };
    },
    verticalNavMenuWidth() {
      return this.$store.state.verticalNavMenuWidth;
    },
    windowWidth() {
      return this.$store.state.windowWidth;
    },
  },
  methods: {
    changeRouteTitle(title) {
      this.routeTitle = title;
    },
    updateNavbar(val) {
      if (val === "static")
        this.updateNavbarColor(this.isThemeDark ? "#10163a" : "#fff");
      this.navbarType = val;
    },
    updateNavbarColor(val) {
      this.navbarColor = val;
      if (val === "#fff") this.isNavbarDark = false;
      else this.isNavbarDark = true;
    },
    updateFooter(val) {
      this.footerType = val;
    },
    updateRouterTransition(val) {
      this.routerTransition = val;
    },
    toggleHideScrollToTop(val) {
      this.hideScrollToTop = val;
    },
    applyHorizontalNavLayout() {
      updateHorizontalNavLayout(this);
    },
    setupHorizontalNavObservers() {
      this.teardownHorizontalNavObservers();

      if (
        this.mainLayoutType !== "horizontal" ||
        this.windowWidth < 1200 ||
        typeof ResizeObserver === "undefined"
      ) {
        return;
      }

      const handler = () => this.applyHorizontalNavLayout();
      this._horizontalNavResizeHandler = handler;

      this._horizontalNavObserver = new ResizeObserver(handler);

      const topNav = document.querySelector(".vx-navbar-wrapper.navbar-full");
      const menuItems = document.querySelector(".nav-menu-wrapper .menu-items");
      const menuWrapper = document.querySelector(".nav-menu-wrapper");

      if (topNav) this._horizontalNavObserver.observe(topNav);
      if (menuItems) this._horizontalNavObserver.observe(menuItems);
      else if (menuWrapper) this._horizontalNavObserver.observe(menuWrapper);
    },
    teardownHorizontalNavObservers() {
      if (this._horizontalNavObserver) {
        this._horizontalNavObserver.disconnect();
        this._horizontalNavObserver = null;
      }
      this._horizontalNavResizeHandler = null;
    },
    updateContentAreaHeight() {
      this.$nextTick(() => {
        const contentEl = this.$refs.contentAreaContent;
        if (!contentEl) return;

        const viewportHeight = window.innerHeight;
        const { top } = contentEl.getBoundingClientRect();
        let bottomGap = 0;

        if (this.footerType === "sticky") {
          const footer = this.$el.querySelector(".the-footer");
          if (footer) bottomGap = footer.offsetHeight;
        } else if (this.footerType === "static") {
          const footer = this.$el.querySelector(".the-footer");
          if (footer) {
            const footerRect = footer.getBoundingClientRect();
            if (footerRect.height > 0 && footerRect.top < viewportHeight) {
              bottomGap = Math.max(0, viewportHeight - footerRect.top);
            }
          }
        }

        const height = Math.max(viewportHeight - top - bottomGap - 2, 120);
        contentEl.style.height = `${height}px`;
        contentEl.style.maxHeight = `${height}px`;
      });
    },

    updateNavbarColor(val) {
      this.navbarColor = val;
      if (val === "#fff") this.isNavbarDark = false;
      else this.isNavbarDark = true;
    },
    setNavMenuVisibility(layoutType) {
      if (
        (layoutType === "horizontal" && this.windowWidth >= 1200) ||
        (layoutType === "vertical" && this.windowWidth < 1200)
      ) {
        this.$store.commit("TOGGLE_IS_VERTICAL_NAV_MENU_ACTIVE", false);
        this.$store.dispatch("updateVerticalNavMenuWidth", "no-nav-menu");
      } else {
        this.$store.commit("TOGGLE_IS_VERTICAL_NAV_MENU_ACTIVE", true);
      }
    },
  },
  async created() {
    const color =
      this.navbarColor === "#fff" && this.isThemeDark
        ? "#10163a"
        : this.navbarColor;
    this.updateNavbarColor(color);
    this.setNavMenuVisibility(this.$store.state.mainLayoutType);
    var user = JSON.parse(localStorage.getItem("UserData"));
    var menu = JSON.parse(localStorage.getItem("UserMenu"));
    var extractMenus = JSON.parse(localStorage.getItem("D7kExtractMenus"));
    var returnedMenu = [];
    await checkPlatform(this.$store);
    await this.$store.dispatch("platformSettingsStore/fetchPlatformSettings");
    var menu_home = {
      url: "/",
      name: "D7K",
      slug: "home",
      icon: "HomeIcon",
      key: this.$store.getters["platformSettingsStore/getMainPage"] || null,
    };
    returnedMenu.push(menu_home);

    if (menu != null) {
      extractMenus.forEach((extractMenu) => {
        returnedMenu.push(extractMenu);
      });
      menu.forEach((x) => {
        var menu_added = {
          header: x.caption,
          icon: x.icon,
          colorOne: x.colorOne,
          colorTwo: x.colorTwo,
          items: [],
        };
        x.pages.forEach((sub) => {
          var sub_menu_items = {
            url: "/Modules/" + sub.key,
            name: sub.caption,
            slug: sub.key,
            icon: sub.icon,
          };
          menu_added.items.push(sub_menu_items);
        });
        returnedMenu.push(menu_added);
      });
    }

    if (user.isAdmin == true) {
      var menu_addedLocalAdminUser = {
        header: "SİSTEM",
        icon: "SettingsIcon",
        items: [],
      };
      var sub_menu_itemslocal1 = {
        url: "/localadmin/localadmin_kullanicilar",
        name: "KULLANICILAR",
        slug: "/localadmin/localadmin_kullanicilar",
        icon: "UserPlusIcon",
      };

      var sub_menu_itemslocal2 = {
        url: "/localadmin/localadmin_roller",
        name: "ROLLER",
        slug: "/localadmin/localadmin_roller",
        icon: "ApertureIcon",
      };

      var sub_menu_itemslocal3 = {
        url: "/localadmin/localadmin_sorgular",
        name: "SORGULAR",
        slug: "/localadmin/localadmin_sorgular",
        icon: "GitPullRequestIcon",
      };

      var sub_menu_itemslocal4 = {
        url: "/localadmin/localadmin_makrolar",
        name: "MAKROLAR",
        slug: "/localadmin/localadmin_makrolar",
        icon: "CodeIcon",
      };
      var sub_menu_itemslocal5 = {
        url: "/localadmin/localadmin_istekLoglari",
        name: "İSTEK LOGLARI",
        slug: "/localadmin/localadmin_istekLoglari",
        icon: "CodeIcon",
      };

      menu_addedLocalAdminUser.items.push(sub_menu_itemslocal1);
      menu_addedLocalAdminUser.items.push(sub_menu_itemslocal2);
      menu_addedLocalAdminUser.items.push(sub_menu_itemslocal3);
      menu_addedLocalAdminUser.items.push(sub_menu_itemslocal4);
      menu_addedLocalAdminUser.items.push(sub_menu_itemslocal5);
      returnedMenu.push(menu_addedLocalAdminUser);
    }

    if (
      user.email == "becoca_25@hotmail.com" ||
      user.email == "d7ksuper@shaesk.com"
    ) {
      var menu_addedBecocaUser = {
        header: "DİĞER İŞLEMLER",
        icon: "UserIcon",
        items: [],
      };
      var sub_menu_itemsUser1 = {
        url: "/system/notifyView",
        name: "DUYURULAR",
        slug: "home",
        icon: "PhoneIcon",
      };
      var sub_menu_itemsUser2 = {
        url: "/system/printer",
        name: "ETİKETLER",
        slug: "home",
        icon: "PrinterIcon",
      };
      var sub_menu_itemsUser3 = {
        url: "/system/notificationView",
        name: "BİLDİRİMLER",
        slug: "home",
        icon: "BellIcon",
      };
      menu_addedBecocaUser.items.push(sub_menu_itemsUser1);
      menu_addedBecocaUser.items.push(sub_menu_itemsUser2);
      menu_addedBecocaUser.items.push(sub_menu_itemsUser3);
      returnedMenu.push(menu_addedBecocaUser);

      var menu_addedCustomer = {
        header: "MÜŞTERİ İŞLEMLERİ",
        icon: "UsersIcon",
        items: [],
      };
      var sub_menu_itemsCustomer1 = {
        url: "/system/customer",
        name: "MÜŞTERİLER",
        slug: "/system/customer",
        icon: "UsersIcon",
      };
      var sub_menu_itemsCustomer0 = {
        url: "/system/system_newcustomer",
        name: "YENİ MÜŞTERİ",
        slug: "/system/system_newcustomer",
        icon: "UserPlusIcon",
      };
      var sub_menu_itemsCustomer2 = {
        url: "/system/system_alluser",
        name: "KULLANICILAR",
        slug: "/system/system_alluser",
        icon: "UsersIcon",
      };
      var sub_menu_itemsCustomer3 = {
        url: "/system/system_allPermission",
        name: "İZİNLER",
        slug: "/system/system_allPermission",
        icon: "KeyIcon",
      };

      var sub_menu_items_tasks = {
        url: "/system/system_tasks",
        name: "GÖREVLER",
        slug: "/system/system_tasks",
        icon: "KeyIcon",
      };
      var sub_menu_items_tasks2 = {
        url: "/system/system_packet",
        name: "PAKETLER",
        slug: "/system/system_packet",
        icon: "PackageIcon",
      };
      var sub_menu_items_tasks3 = {
        url: "/system/system_lisans",
        name: "LİSANS YÖNETİMİ",
        slug: "/system/system_lisans",
        icon: "Share2Icon",
      };
      var sub_menu_items_tasks4 = {
        url: "/system/system_activity",
        name: "AKTİF OTURUMLAR",
        slug: "/system/system_activity",
        icon: "ActivityIcon",
      };
      var sub_menu_items_tasks5 = {
        url: "/system/system_demo",
        name: "DEMO TALEPLERİ",
        slug: "/system/system_demo",
        icon: "ToolIcon",
      };

      menu_addedCustomer.items.push(sub_menu_itemsCustomer1);
      menu_addedCustomer.items.push(sub_menu_itemsCustomer0);
      menu_addedCustomer.items.push(sub_menu_itemsCustomer2);
      menu_addedCustomer.items.push(sub_menu_itemsCustomer3);
      menu_addedCustomer.items.push(sub_menu_items_tasks);
      menu_addedCustomer.items.push(sub_menu_items_tasks2);
      menu_addedCustomer.items.push(sub_menu_items_tasks3);
      menu_addedCustomer.items.push(sub_menu_items_tasks4);
      menu_addedCustomer.items.push(sub_menu_items_tasks5);
      returnedMenu.push(menu_addedCustomer);

      // ESKİ ROL İŞLEMLERİ
      // returnedMenu.push({
      //   url: "/system/rolmodul",
      //   name: "ROL MODÜL İŞLEMLERİ",
      //   slug: "home",
      //   icon: "SlidersIcon",
      // });

      var menu_addedBecoca = {
        header: "LOGLAR",
        icon: "CpuIcon",
        items: [],
      };

      var sub_menu_itemsLog2 = {
        url: "/system/requestlogs",
        name: "SİSTEM İSTEK LOGLARI",
        slug: "/system/requestlogs",
        icon: "KeyIcon",
      };
      var sub_menu_itemsLog3 = {
        url: "/system/system_otpLog",
        name: "SMS LOGLARI",
        slug: "/system/system_otpLog",
        icon: "SmartphoneIcon",
      };
      var sub_menu_itemsLog4 = {
        url: "/system/system_newLogs",
        name: "YENİ SİSTEM LOGLARI",
        slug: "/system/system_newLogs",
        icon: "KeyIcon",
      };
      var sub_menu_itemsLog5 = {
        url: "/cusomview/D7KKullaniciTakipSistemi",
        name: "KULLANICI LOGLARI",
        slug: "/cusomview/D7KKullaniciTakipSistemi",
        icon: "BookOpenIcon",
      };
      var sub_menu_itemsLog6 = {
        url: "/system/system_exLogs",
        name: "HATA LOGLARI",
        slug: "/system/system_exLogs",
        icon: "XIcon",
      };
      var sub_menu_itemsLog7 = {
        url: "/system/system_mferror",
        name: "MF ERROR",
        slug: "/system/system_mferror",
        icon: "XIcon",
      };

      menu_addedBecoca.items.push(sub_menu_itemsLog2);
      menu_addedBecoca.items.push(sub_menu_itemsLog3);
      menu_addedBecoca.items.push(sub_menu_itemsLog4);
      menu_addedBecoca.items.push(sub_menu_itemsLog5);
      menu_addedBecoca.items.push(sub_menu_itemsLog6);
      menu_addedBecoca.items.push(sub_menu_itemsLog7);
      returnedMenu.push(menu_addedBecoca);

      var menu_addedRoles = {
        header: "ROL MODÜL İŞLEMLERİ",
        icon: "SlidersIcon",
        items: [],
      };

      var sub_menu_itemsRole = {
        url: "/system/system_roleView",
        name: "ROL İŞLEMLERİ",
        slug: "/system/system_roleView",
        icon: "TargetIcon",
      };
      var sub_menu_itemsRole2 = {
        url: "/system/system_modulview",
        name: "MODUL İŞLEMLERİ",
        slug: "/system/system_modulview",
        icon: "TargetIcon",
      };

      var sub_menu_itemsRole4 = {
        url: "/system/system_macros",
        name: "MAKRO İŞLEMLERİ",
        slug: "/system/system_macros",
        icon: "TargetIcon",
      };

      menu_addedRoles.items.push(sub_menu_itemsRole);
      menu_addedRoles.items.push(sub_menu_itemsRole4);
      menu_addedRoles.items.push(sub_menu_itemsRole2);

      returnedMenu.push(menu_addedRoles);

      var menu_newMenu = {
        header: "YENİ İŞLEMLER",
        icon: "FigmaIcon",
        items: [],
      };

      var sub_menu_newMenu = {
        url: "/system/system_newqueries",
        name: "SORGU İŞLEMLERİ",
        slug: "/system/system_newqueries",
        icon: "AlignLeftIcon",
      };
      var sub_menu_newMenu2 = {
        url: "/system/system_soapAction",
        name: "SOAPACTION İŞLEMLERİ",
        slug: "/system/system_soapAction",
        icon: "AlignLeftIcon",
      };
      var sub_menu_newMenu3 = {
        url: "/system/system_newmacros",
        name: "MAKRO İŞLEMLERİ",
        slug: "/system/system_newmacros",
        icon: "AlignLeftIcon",
      };
      var sub_menu_newMenu4 = {
        url: "/system/system_platform_elements",
        name: "PLATFORM ELEMENT İŞLEMLERİ",
        slug: "/system/system_platform_elements",
        icon: "TargetIcon",
      };
      var sub_menu_newMenu5 = {
        url: "/system/system_localquery",
        name: "LOKAL SORGULA",
        slug: "/system/system_localquery",
        icon: "TargetIcon",
      };
      var sub_menu_newMenu6 = {
        url: "/system/system_query_dynamic_kriter",
        name: "DİNAMİK SORGU KRİTERLERİ",
        slug: "/system/system_query_dynamic_kriter",
        icon: "AlignLeftIcon",
      };
      menu_newMenu.items.push(sub_menu_newMenu);
      menu_newMenu.items.push(sub_menu_newMenu6);
      menu_newMenu.items.push(sub_menu_newMenu2);
      menu_newMenu.items.push(sub_menu_newMenu3);
      menu_newMenu.items.push(sub_menu_newMenu4);
      menu_newMenu.items.push(sub_menu_newMenu5);
      returnedMenu.push(menu_newMenu);

      var menu_newMenu = {
        header: "TV İŞLEMLERİ",
        icon: "TvIcon",
        items: [],
      };

      var sub_menu_newMenu = {
        url: "/system/system_tvPages",
        name: "TV SAYFASI OLUŞTUR",
        slug: "/system/system_tvPages",
        icon: "PlusIcon",
      };
      var sub_menu_newMenu2 = {
        url: "/system/system_tvuser",
        name: "TV KULLANICI YETKİLERİ",
        slug: "/system/system_tvuser",
        icon: "UserPlusIcon",
      };

      menu_newMenu.items.push(sub_menu_newMenu);
      menu_newMenu.items.push(sub_menu_newMenu2);
      returnedMenu.push(menu_newMenu);

      var menu_b2bMenu = {
        header: "B2B İŞLEMLERİ",
        icon: "ShoppingBagIcon",
        items: [],
      };
      var menu_b2bMenu2 = {
        url: "/system/b2b_users",
        name: "B2B Kullanıcılar",
        slug: "/system/b2b_users",
        icon: "UserPlusIcon",
      };

      menu_b2bMenu.items.push(menu_b2bMenu2);
      returnedMenu.push(menu_b2bMenu);
    }

    this.navMenuItems = returnedMenu;

    var theme = JSON.parse(localStorage.getItem("UserTheme"));
    applyUserTheme(this, theme);
    this.$nextTick(() => {
      this.applyHorizontalNavLayout();
      this.setupHorizontalNavObservers();
      this.updateContentAreaHeight();
    });
  },
  async mounted() {
    this.isReady = true;

    this.$root.$on(
      "horizontal-nav-layout-changed",
      this.applyHorizontalNavLayout
    );

    this.$nextTick(() => {
      this.applyHorizontalNavLayout();
      this.setupHorizontalNavObservers();
      this.updateContentAreaHeight();
    });

    this.contentAreaResizeHandler = () => this.updateContentAreaHeight();
    window.addEventListener("resize", this.contentAreaResizeHandler);
  },
  beforeDestroy() {
    this.$root.$off(
      "horizontal-nav-layout-changed",
      this.applyHorizontalNavLayout
    );
    this.teardownHorizontalNavObservers();

    if (this.contentAreaResizeHandler) {
      window.removeEventListener("resize", this.contentAreaResizeHandler);
    }
  },
};
</script>

<style></style>
