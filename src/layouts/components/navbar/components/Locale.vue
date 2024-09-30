<template>
  <div>
    <!-- <b-nav-item-dropdown
      id="dropdown-grouped"
      variant="link"
      class="dropdown-language"
      right
    >
      <template #button-content>
        <b-img
          :src="currentLocale != null ? currentLocale.img : ''"
          height="14px"
          width="22px"
          :alt="currentLocale.locale"
        />
        <span class="ml-50 text-body">{{
          currentLocale != null ? currentLocale.name : ""
        }}</span>
      </template>
      <b-dropdown-item
        v-for="localeObj in locales"
        :key="localeObj.locale"
        @click="localeSet(localeObj)"
      >
        <b-img
          :src="localeObj.img"
          height="14px"
          width="22px"
          :alt="localeObj.locale"
        />
        <span class="ml-50">{{ localeObj.name }}</span>
      </b-dropdown-item>
    </b-nav-item-dropdown> -->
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
        >
          <b-img
            :src="localeObj.img"
            height="14px"
            width="22px"
            :alt="localeObj.locale"
          />
          <span class="ml-2">{{ localeObj.name }}</span>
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
        name: "English",
      },
      {
        locale: "de",
        img: require("@/assets/images/flags/de.png"),
        name: "German",
      },
      {
        locale: "tr",
        img: require("@/assets/images/flags/tr.png"),
        name: "Turkish",
      },
    ];

    const currentLocale = null;
    return {
      locales,
      currentLocale,
    };
  },
  created() {
    let locale = localStorage.getItem("locale");
    if (locale) {
      this.$i18n.locale = locale;
      locale = this.locales.find((l) => l.locale === locale);
    } else {
      locale = this.locales.find((l) => l.locale === this.$i18n.locale);
    }
    this.currentLocale = locale;
  },
  methods: {
    localeSet(set) {
      //console.log(set);
      this.$i18n.locale = set.locale;
      localStorage.setItem("locale", set.locale);
      this.currentLocale = set;
    },
  },
};
</script>

<style>
</style>
