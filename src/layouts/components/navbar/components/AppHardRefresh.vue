<template>
  <vx-tooltip text="Önbelleği temizle ve yenile" position="bottom">
    <feather-icon
      icon="RefreshCwIcon"
      class="cursor-pointer mt-1 sm:mr-6 mr-2"
      :class="{ 'app-hard-refresh--spinning': refreshing }"
      @click="onRefreshClick"
    />
  </vx-tooltip>
</template>

<script>
import { hardRefreshApp } from "@/utils/hardRefreshApp";

export default {
  name: "AppHardRefresh",
  data() {
    return {
      refreshing: false,
    };
  },
  methods: {
    onRefreshClick() {
      this.$vs.dialog({
        type: "confirm",
        color: "primary",
        title: "Siteyi yenile",
        text:
          "Önbellek temizlenip site yeniden yüklenecek. Oturumunuz korunur; güncel sürümü almak için kullanın.",
        acceptText: "Yenile",
        cancelText: "Vazgeç",
        accept: () => {
          this.refreshing = true;
          if (this.$vs && this.$vs.loading) {
            this.$vs.loading({
              text: "Önbellek temizleniyor...",
            });
          }
          hardRefreshApp();
        },
      });
    },
  },
};
</script>

<style scoped>
.app-hard-refresh--spinning {
  animation: app-hard-refresh-spin 0.8s linear infinite;
}

@keyframes app-hard-refresh-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
