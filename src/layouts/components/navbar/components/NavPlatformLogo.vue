<template>
  <router-link
    v-if="showPlatformLogo"
    tag="div"
    to="/"
    class="nav-platform-logo vx-logo cursor-pointer"
  >
    <img
      :src="platformLogoUrl"
      alt="platform logo"
      class="nav-platform-logo__img fill-current text-primary"
    />
  </router-link>
</template>

<script>
import { isPlatformSettingEnabled } from "@/utils/platformSettingEnabled";
import {
  getCachedPlatformSettingByKey,
  isCachedPlatformSettingEnabled,
} from "@/utils/platformSettingsCache";

export default {
  name: "NavPlatformLogo",
  computed: {
    showCompanyLogo() {
      return (
        isPlatformSettingEnabled(this.$platformSettings("COMPANYLOGO")) ||
        isCachedPlatformSettingEnabled("COMPANYLOGO")
      );
    },
    showPlatformLogo() {
      if (!this.showCompanyLogo) return false;
      return (
        isPlatformSettingEnabled(this.$platformSettings("LOGO")) ||
        isCachedPlatformSettingEnabled("LOGO")
      );
    },
    platformLogoUrl() {
      const setting =
        this.$platformSettings("LOGO") ||
        getCachedPlatformSettingByKey("LOGO");
      return (setting && setting.param) || "";
    },
  },
};
</script>

<style scoped>
.nav-platform-logo {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: auto;
}

.nav-platform-logo__img {
  width: 8rem;
  max-width: 40vw;
  height: auto;
}
</style>
