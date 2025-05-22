<template>
  <div>
    <vs-card
      style="height: 50vh"
      class="p-4 flex flex-col items-center justify-center text-center"
    >
      <div v-if="currentPlatform && platformInfo[currentPlatform]">
        <h1>Hoş geldiniz.</h1>
        <img
          :src="platformInfo[currentPlatform].logo"
          alt="Logo"
          style="max-height: 100px; height: 100px"
        />
      </div>

      <div v-else>
        <h1>Hoş geldiniz.</h1>
      </div>
    </vs-card>
  </div>
</template>

<script>
export default {
  data() {
    return {
      currentPlatform: null,
      platformInfo: {
        "panel.faraero.com.tr": {
          logo: "https://document.d7ksuper.com/Dokuman/logo/faraero.png",
        },
        "panel.farhym.com": {
          logo: "https://document.d7ksuper.com/Dokuman/logo/farhym.png",
        },
        // Buraya diğer platformları da ekleyebilirsin:
        // "panel.ornekfirma.com": { logo: "https://..." },
      },
    };
  },
  created() {
    this.currentPlatform = localStorage.getItem("selectedPlatform");
  },
};
</script>
