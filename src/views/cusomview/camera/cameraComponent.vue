<template>
  <div class="hello">
    <div class="vx-row">
      <div class="vx-col w-full" style="float: center">
        <div
          style="
            max-width: 480px !important;
            max-height: 360px !important;
            overflow: auto;
            width: 100% !important;
            height: 100% !important;
            margin-left: auto;
            margin-right: auto;
          "
        >
          <StreamBarcodeReader
            v-if="isLive"
            @decode="(a) => onDecode(a)"
            @loaded="() => onLoaded()"
          ></StreamBarcodeReader>
        </div>
      </div>
    </div>
    <div class="vx-row" style="margin-top: 10px">
      <div class="vx-col w-full" style="text-align: center">
        <h3>{{ barcode }}</h3>
      </div>
    </div>
    <div class="vx-row" style="margin-top: 10px">
      <div class="vx-col w-full">
        <vs-button color="danger" class="w-full" @click="onLoaded()"
          >Tekrar
        </vs-button>
      </div>
    </div>
  </div>
</template>

<script>
import { StreamBarcodeReader } from "vue-barcode-reader";

export default {
  name: "BarcodeCamera",
  components: {
    StreamBarcodeReader,
  },
  data() {
    return {
      barcode: "",
      isLive: false,
    };
  },
  props: {
    msg: String,
  },
  props: ["listener"],
  created() {
    this.isLive = true;
  },
  beforeDestroy() {
    this.isLive = false;
  },
  methods: {
    replyDaddy() {
      this.$emit("listener", this.barcode);
    },
    onDecode(a) {
      //console.log(a);
      this.barcode = a;
    },
    onLoaded() {
      this.barcode = "";
      //console.log("load");
    },
  },
  watch: {
    barcode: function () {
      this.replyDaddy();
    },
  },
};
</script>
<style scoped>
</style>
