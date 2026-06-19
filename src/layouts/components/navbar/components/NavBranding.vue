<template>
  <div :class="rootClass">
    <div
      v-if="showCompanyLogo"
      class="nav-branding__company flex items-center h-[38px] ml-3"
    >
      <img
        key="companyLogoHorizontal"
        :src="customerLogoUrl"
        alt="logo"
        height="38"
        class="cursor-pointer block p-1 nav-branding__company-img"
        @error="setDefaultIcon"
      />
      <h6 class="mt-2 ml-1 mb-0">
        <b>{{ customerDescription }}</b>
      </h6>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import { isPlatformSettingEnabled } from "@/utils/platformSettingEnabled";
import { isCachedPlatformSettingEnabled } from "@/utils/platformSettingsCache";
import { isValidCustomerInfo } from "@/utils/customerInfo";

export default {
  name: "NavBranding",
  props: {
    variant: {
      type: String,
      default: "horizontal",
    },
  },
  computed: {
    ...mapGetters("signalRStore", ["getCustomer"]),
    rootClass() {
      return ["nav-branding", `nav-branding--${this.variant}`, "flex items-center min-w-0"];
    },
    showCompanyLogo() {
      return (
        isPlatformSettingEnabled(this.$platformSettings("COMPANYLOGO")) ||
        isCachedPlatformSettingEnabled("COMPANYLOGO")
      );
    },
    customerLogoUrl() {
      return (this.getCustomer && this.getCustomer.logoUrl) || "";
    },
    customerDescription() {
      return (this.getCustomer && this.getCustomer.description) || "";
    },
  },
  async created() {
    await this.ensureCustomerLoaded();
  },
  watch: {
    "$store.state.platformSettingsStore.platformSettings"() {
      this.ensureCustomerLoaded();
    },
  },
  methods: {
    async ensureCustomerLoaded() {
      if (isValidCustomerInfo(this.getCustomer)) return;

      const user = JSON.parse(localStorage.getItem("UserData") || "null");
      if (!user || user.email === "becoca_25@hotmail.com") return;

      const token = localStorage.getItem("UserToken");
      if (!token) return;

      try {
        const customerJson = await this.$http.get("v1/User/GetUserInfo");
        if (isValidCustomerInfo(customerJson.data)) {
          this.$store.commit("signalRStore/setCustomerDesc", customerJson.data);
        }
      } catch (e) {
        // cache korunur
      }
    },
    setDefaultIcon(event) {
      event.target.src = "https://link.d7ksuper.com/logo/d7k.png";
    },
  },
};
</script>

<style scoped>
.nav-branding__company-img {
  border-radius: 10px !important;
  height: 38px;
  width: auto;
}
</style>
