<template>
  <!-- NOTIFICATIONS -->
  <vs-dropdown vs-custom-content vs-trigger-click class="cursor-pointer">
    <feather-icon
      icon="ApertureIcon"
      class="cursor-pointer mt-1 sm:mr-6 mr-2"
      badge
    />

    <vs-dropdown-menu
      class="notification-dropdown dropdown-custom vx-navbar-dropdown"
    >
      <!--
        <div class="notification-top text-center p-5 bg-primary text-white">
            <h3 class="text-white">{{ selectedFirm.firmSelected }}</h3>
            <p class="opacity-75">Aktif Firma</p>
      </div>-->

      <component
        :is="scrollbarTag"
        ref="mainSidebarPs"
        class="scroll-area--nofications-dropdown p-0 mb-10"
        :settings="settings"
        :key="$vs.rtl"
      >
        <ul class="bordered-items">
          <li
            v-for="ntf in firmList"
            :key="ntf.index"
            class="flex justify-between px-4 py-4 notification cursor-pointer"
            @click="changeFirm(ntf)"
          >
            <div class="flex items-start">
              <feather-icon
                icon="PackageIcon"
                :svgClasses="[
                  `text-${ntf.caption}`,
                  'stroke-current mr-1 h-6 w-6',
                ]"
              ></feather-icon>
              <div class="mx-2">
                <span
                  class="font-medium block notification-title"
                  :class="[`text-${ntf.caption}`]"
                  >{{ ntf.caption }}</span
                >
                <small>{{ ntf.companyKey }}</small>
              </div>
            </div>
            <small class="mt-1 whitespace-no-wrap">
              {{
                selectedFirm.firmSelected == ntf.id + " - " + ntf.caption
                  ? $t('layout.company.active')
                  : ""
              }}
            </small>
          </li>
        </ul>
      </component>

      <div
        class="checkout-footer fixed bottom-0 rounded-b-lg text-primary w-full p-2 font-semibold text-center border border-b-0 border-l-0 border-r-0 border-solid d-theme-border-grey-light cursor-pointer"
      >
        <vs-button @click="firmalariGetir()" size="small">
          {{ $t('layout.company.refreshCompanies') }}
        </vs-button>
      </div>
    </vs-dropdown-menu>
  </vs-dropdown>
</template>

<script>
import VuePerfectScrollbar from "vue-perfect-scrollbar";
import axios from "axios";
import { baseURL } from "../../../../productionStatus";
import layoutMessages from "@/views/Languages/Layout.js";
export default {
  components: {
    VuePerfectScrollbar,
  },
  data() {
    return {
      settings: {
        maxScrollbarLength: 60,
        wheelSpeed: 0.6,
      },
      selectedFirm: null,
      firmList: [],
    };
  },
  mounted() {
    // Layout çevirilerini i18n'e merge et
    if (this.$i18n && layoutMessages) {
      Object.keys(layoutMessages).forEach((locale) => {
        this.$i18n.mergeLocaleMessage(locale, layoutMessages[locale]);
      });
    }
    this.getUserData();
  },
  computed: {
    scrollbarTag() {
      return this.$store.getters.scrollbarTag;
    },
  },
  methods: {
    firmalariGetir() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      const apiUr =
        `${baseURL}v1/Account/GetCompaniesUser?userId=` + userData.id;
      axios
        .get(apiUr, this.getAuthentication())
        .then(async (response) => {
          if (response.data.length > 0) {
            userData.companies = response.data;
            localStorage.setItem("UserData", JSON.stringify(userData));
            this.getUserData();
          }
        })
        .catch((error) => {
          console.error("Hata!", error.message);
        });
    },
    getUserData() {
      this.selectedFirm = JSON.parse(localStorage.getItem("UserData"));
      this.firmList = this.selectedFirm.companies;
    },
    elapsedTime(startTime) {
      const x = new Date(startTime);
      const now = new Date();
      let timeDiff = now - x;
      timeDiff /= 1000;

      const seconds = Math.round(timeDiff);
      timeDiff = Math.floor(timeDiff / 60);

      const minutes = Math.round(timeDiff % 60);
      timeDiff = Math.floor(timeDiff / 60);

      const hours = Math.round(timeDiff % 24);
      timeDiff = Math.floor(timeDiff / 24);

      const days = Math.round(timeDiff % 365);
      timeDiff = Math.floor(timeDiff / 365);

      const years = timeDiff;

      if (years > 0) {
        return `${years + (years > 1 ? " Yıl " : " Yıl ")}önce`;
      } else if (days > 0) {
        return `${days + (days > 1 ? " Gün " : " Gün ")}önce`;
      } else if (hours > 0) {
        return `${hours + (hours > 1 ? " Saat " : " Saat ")}önce`;
      } else if (minutes > 0) {
        return `${minutes + (minutes > 1 ? " Dakika " : " Dakika ")}önce`;
      } else if (seconds > 0) {
        return seconds + (seconds > 1 ? " Saniye önce" : "şimdi");
      }

      return "şimdi";
    },
    // Method for creating dummy notification time
    randomDate({ hr, min, sec }) {
      const date = new Date();

      if (hr) date.setHours(date.getHours() - hr);
      if (min) date.setMinutes(date.getMinutes() - min);
      if (sec) date.setSeconds(date.getSeconds() - sec);

      return date;
    },
    getAuthentication() {
      return {
        headers: {
          Authorization: "Bearer " + this.selectedFirm.firstToken,
        },
      };
    },
    changeFirm(firm) {
      this.$vs.loading();
      const req = {
        companyId: firm.id,
      };
      this.popupActive = false;
      const apiUr = `${baseURL}v1/Account/SelectCompany`;
      axios
        .post(apiUr, req, this.getAuthentication())
        .then(async (response) => {
          localStorage.setItem("UserToken", response.data.data.jwToken);
          localStorage.setItem(
            "secilenFirmaKeyi",
            this.firmList.filter((s) => s.id == firm.id)[0].companyKey
          );
          var userData = {
            email: response.data.data.email,
            roleId: response.data.data.roleId,
            fullName: response.data.data.fullName,
            id: response.data.data.id,
            profileImgUrl: response.data.data.profileImgUrl,
            title: response.data.data.title,
            erpStaffNo: response.data.data.erpStaffNo,
            erpUserName: response.data.data.erpUserName,
            firmSelected: firm.id + " - " + firm.caption,
            firstToken: this.selectedFirm.firstToken,
            companies: this.firmList,
            isAdmin: response.data.data.isAdmin,
            isDemo: response.data.data.isDemo,
            isUser: response.data.data.isUser,
          };
          var cevap = await this.$http.get(
            `v1/User/GetUserCompanyByRole?Id=` +
              userData.id +
              "&companyId=" +
              firm.id
          );

          if (cevap.data != null && cevap.data != "") {
            if (cevap.data.roleId != "" && cevap.data.roleId != null) {
              userData.roleId = cevap.data.roleId;
            }
          }

          localStorage.setItem("UserData", JSON.stringify(userData));

          const uData = JSON.parse(localStorage.getItem("UserData"));
          const languageParam =
            localStorage.getItem("appLanguage") ||
            (this.$i18n && this.$i18n.locale) ||
            "tr";
          var menuResponse = await this.$http.get(
            `v1/User/NewGetMyMenus?platformId=${
              this.$store.getters["checkPlatformStore/getPlatformId"]
            }&roleId=${uData.roleId}&language=${languageParam}`
          );
          var menu = menuResponse.data.data;
          var extractMenus = [];
          await this.$store.dispatch(
            "platformSettingsStore/fetchPlatformSettings"
          );
          var mainPage =
            this.$store.getters[
              "platformSettingsStore/getPlatformSettingByKey"
            ]("ANASAYFA");
          menu = menu.filter((item) => {
            item.pages = item.pages.filter((pages) => {
              pages.components = pages.components.filter((components) => {
                if (components.isMenu == true) {
                  if (!mainPage || components.key !== mainPage) {
                    extractMenus.push({
                      url: "/Modules/" + components.key,
                      name: components.name.toUpperCase(),
                      slug: components.key,
                      icon: "HomeIcon",
                      key: components.key,
                      caption: components.name.toUpperCase(),
                      componentType: components.componentType,
                      endPoint: components.endPoint,
                    });
                  }
                  return false;
                }
                return true;
              });

              return pages.components.length > 0 ? true : false;
            });
            return item.pages.length > 0 ? true : false;
          });
          localStorage.setItem("UserMenu", JSON.stringify(menu));
          localStorage.setItem("D7kExtractMenus", JSON.stringify(extractMenus));

          this.$vs.loading.close();
          location.reload();
        })
        .catch(async (error) => {
          this.errorMessage = error.message;
          if (error.response && error.response.status === 401) {
            var responseLogout = await this.$http.get(
              "v1/User/TokenRemoveWeb?regToken=" +
                localStorage.getItem("NotifiToken")
            );
            this.$vs.dialog({
              title: this.$t("layout.company.sessionExpiredTitle"),
              text: this.$t("layout.company.sessionExpiredText"),
              color: "warning",
              acceptText: this.$t("layout.company.sessionExpiredOk"),
            });
            this.logoutResponse = responseLogout.data.succeeded;
            localStorage.removeItem("UserToken");
            localStorage.removeItem("SignalRToken");
            localStorage.removeItem("UserData");
            localStorage.removeItem("UserMenu");
            localStorage.removeItem("RoleSetting");
            localStorage.removeItem("secilenFirmaKeyi");
            localStorage.removeItem("isAgent");
            localStorage.removeItem("D7kB2bMenus");
            this.$router.push("/pages/login").catch(() => {});
            this.$store.dispatch("signalRStore/resetState");
          } else {
            this.errorMessage = error.message;
          }
          this.$vs.loading.close();
        });
    },
  },
};
</script>
