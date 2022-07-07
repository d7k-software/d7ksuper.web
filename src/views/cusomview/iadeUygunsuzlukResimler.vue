<template>
  <div style="display: flex">
    <span v-if="loading">Yükleniyor...</span>
    <div v-else style="display: flex">
      <img
        style="width: 150px; height: 150px; margin-right: 5px"
        :src="image.DocumentName"
        v-for="image in images"
        :key="image.Id"
      />
    </div>
  </div>
</template>

<script>
import axios from "axios";
export default {
  props: ["Id"],
  data() {
    return {
      images: [],
      loading: true,
    };
  },
  async created() {
    this.loading = true;
    var selectedFirm = JSON.parse(localStorage.getItem("UserData"));
    var firmData = selectedFirm.firmSelected.split("-");
    var firmCode = firmData[firmData.length - 1].trim();
    var images = await axios.get(
      "https://document.d7ksuper.com/api/ApiDocument/getDocumentsById?gelenId=" +
        this.Id +
        "&uygulamaAdi=IadeUygunsuzluk&firmaAdi=" +
        firmCode
    );
    this.images = images.data;
    this.loading = false;
  },
};
</script>
