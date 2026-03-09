<template>
  <div>
    <vs-dropdown vs-custom-content vs-trigger-click class="cursor-pointer">
      <feather-icon
        icon="GlobeIcon"
        class="cursor-pointer mt-1 sm:mr-6 mr-2"
        badge
      />

      <vs-dropdown-menu>
        <vs-dropdown-item
          v-for="localeObj in locales"
          :key="localeObj.locale"
          @click="localeSet(localeObj)"
          class="locale-item"
        >
          <div class="locale-item-content">
            <b-img
              :src="localeObj.img"
              height="14px"
              width="22px"
              :alt="localeObj.locale"
            />
            <span class="ml-2">{{ localeObj.name }}</span>
          </div>
        </vs-dropdown-item>
      </vs-dropdown-menu>
    </vs-dropdown>
  </div>
</template>

<script>
import { BNavItemDropdown, BDropdownItem, BImg } from "bootstrap-vue";

export default {
  components: {
    BNavItemDropdown,
    BDropdownItem,
    BImg,
  },
  setup() {
    const locales = [
      {
        locale: "en",
        img: require("@/assets/images/flags/en.png"),
        name: "EN",
      },
      {
        locale: "ro",
        img: require("@/assets/images/flags/ro.png"),
        name: "RO",
      },
      {
        locale: "tr",
        img: require("@/assets/images/flags/tr.png"),
        name: "TR",
      },
    ];

    const currentLocale = null;
    return {
      locales,
      currentLocale,
    };
  },
  created() {
    let locale =
      localStorage.getItem("appLanguage") || localStorage.getItem("locale");
    if (locale) {
      this.$i18n.locale = locale;
      locale = this.locales.find((l) => l.locale === locale);
    } else {
      locale = this.locales.find((l) => l.locale === this.$i18n.locale);
    }
    if (locale) {
      localStorage.setItem("appLanguage", locale.locale);
      localStorage.setItem("locale", locale.locale);
    }
    this.currentLocale = locale;
  },
  methods: {
    async localeSet(set) {
      this.$i18n.locale = set.locale;
      localStorage.setItem("locale", set.locale);
      localStorage.setItem("appLanguage", set.locale);
      this.currentLocale = set;

      // Login olmamışsa menü yenilemeye çalışma
      const uData = JSON.parse(localStorage.getItem("UserData"));
      if (!uData) return;

      if (uData.email == "becoca_25@hotmail.com") {
        this.$vs.notify({
          title: "Admin kullanıcısı için dil seçimi yapılamaz.",
          text: "Admin kullanıcısı için dil seçimi yapılamaz.",
          color: "warning",
          position: "top-right",
        });
        return;
      }

      try {
        if (this.$vs && this.$vs.loading) {
          this.$vs.loading();
        }

        const languageParam =
          localStorage.getItem("appLanguage") || this.$i18n.locale || "tr";

        const platformId =
          this.$store.getters["checkPlatformStore/getPlatformId"];

        const menuResponse = await this.$http.get(
          `v1/User/NewGetMyMenus?platformId=${platformId}&roleId=${uData.roleId}&language=${languageParam}`
        );

        let menu = menuResponse.data.data;
        let extractMenus = [];

        await this.$store.dispatch(
          "platformSettingsStore/fetchPlatformSettings"
        );
        const mainPage =
          this.$store.getters["platformSettingsStore/getPlatformSettingByKey"](
            "D7K"
          );

        menu = menu.filter((item) => {
          item.pages = item.pages.filter((pages) => {
            pages.components = pages.components.filter((components) => {
              if (components.isMenu === true) {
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

            return pages.components.length > 0;
          });
          return item.pages.length > 0;
        });

        localStorage.setItem("UserMenu", JSON.stringify(menu));
        localStorage.setItem("D7kExtractMenus", JSON.stringify(extractMenus));
      } catch (e) {
        // sessiz geç
      } finally {
        if (this.$vs && this.$vs.loading) {
          this.$vs.loading.close();
        }
        // Menüleri ve layout'u yeni dille yeniden yükle
        window.location.reload();
      }
    },
  },
};
</script>

<style scoped>
.locale-item-content {
  display: inline-flex;
  align-items: center;
}
</style>
