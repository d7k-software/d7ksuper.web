<template>
  <div class="vx-row">
    <!-- GENEL KULLANIM İÇİN Listele Kaydet -->
    <div class="vx-col w-full">
      <div style="float: right">
        <vs-button class="mr-3 mb-2" @click="listele">Listele</vs-button>
        <vs-button color="primary" type="border" class="mb-2" @click="ekle"
          >Yeni Ekle</vs-button
        >
      </div>
    </div>

    <vs-popup
      fullscreen
      class="holamundo"
      title="Makro Tanımlama"
      :active.sync="popupGoster"
    >
      <div class="vx-row">
        <div class="vx-col sm:w-4/12 w-full mb-12">a</div>
        <div class="vx-col sm:w-4/12 w-full mb-12">b</div>
        <div class="vx-col sm:w-4/12 w-full mb-12">c</div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
export default {
  data() {
    return {
      popupGoster: false,
    };
  },
  methods: {
    listele() {},
    ekle() {
      this.popupGoster = true;
    },
  },
  metaInfo() {
    return {
      title: "Macro İşlemleri",
    };
  },
  mounted() {
    console.log("Açıldı");
    const uData = JSON.parse(localStorage.getItem("UserData"));
    switch (uData.email) {
      case "becoca_25@hotmail.com":
        console.log("bec");
        break;
      case "d7ksuper@shaesk.com":
        console.log("sha");
        break;
      default:
        window.location.href = "/";
        $this.$vs.loading.close();
        return;
    }
  },
  beforeDestroy() {
    if (!this.wasSidebarOpen) this.$store.commit("TOGGLE_REDUCE_BUTTON", false);
  },
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
