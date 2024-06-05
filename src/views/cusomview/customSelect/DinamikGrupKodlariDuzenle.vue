<template>
  <div>
    <grup-popup
      class="holamundo"
      :title="aktifPopupBaslik"
      :tabloAdi="aktifPopupTablo"
      :kosul="aktifPopupEvrakNo"
      :veriler="aktifPopupVeriler"
      :active.sync="aktifPopupAc"
      @veridegisimiemit="veridegisimi"
      z-index="1000"
    />
  </div>
</template>

<script>
import GrupPopup from "../../grupPopup.vue"; //gruplar için ekleniyor.
var emitter = require("tiny-emitter/instance");
export default {
  components: { GrupPopup },
  data() {
    return {
      grup3ler: null,
      aktifPopupBaslik: "",
      aktifPopupTablo: "",
      aktifPopupEvrakNo: "",
      aktifPopupVeriler: [],
      aktifPopupAc: false
    };
  },

  mounted() {
    var self = this;
    emitter.on("GrupKodlariDuzenle", function(data) {
      self.getGrupkod3(data);
    });
  },
  methods: {
    popupAc(popupBaslik, popupTablo, popupEvrakNo, popupVeriler) {
      this.aktifPopupBaslik = popupBaslik;
      this.aktifPopupTablo = popupTablo;
      this.aktifPopupEvrakNo = popupEvrakNo;
      this.aktifPopupVeriler = JSON.parse(JSON.stringify(popupVeriler));
      this.aktifPopupAc = true;
    },
    veridegisimi(tabloAdi, kosulu, verileri, basariDurumu) {
      if (basariDurumu == true) {
        if (kosulu == "QVALSC") {
          this.grup3ler = verileri;
        }
      }
    },
    async getGrupkod3(x) {
      this.kriterler1 = {
        metin1: "GECOUST",
        metin2: x,
        queryKey: "DinamikGrupDataGetir"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.grup3ler = JSON.parse(response.data.data.dataJson);

      this.popupAc("GRUP KODLARI", "GECOUST", x, this.grup3ler);
    }
  }
};
</script>

<style scoped>
.with-button {
  display: flex;
  align-items: center;
}
.with-button .vs-input__content {
  flex: 1;
}
</style>