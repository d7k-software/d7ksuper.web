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
    />
    <vs-popup class="holamundo" title="Ürün Ekle" height="auto" :active.sync="addPopup">
      <div class="vx-row" style="height:300px">
        <div class="vx-col w-full">
          <p>xx</p>
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col sm:w-1/2 w-full"></div>
        <div class="vx-col sm:w-1/2 w-full"></div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import GrupPopup from "../../ui-elements/grupKodDuzenleme.vue"; //gruplar için ekleniyor.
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
      aktifPopupAc: false,
      addPopup: false
    };
  },

  mounted() {
    var self = this;
    emitter.on("GrupKodlariDuzenle", function(data) {
      self.popupAc("GRUP KODLARI", "GECOUST", "STKGK3", self.grup3ler);
      self.getGrupkod3(data);
      console.log("Geldi1");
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
    veridegisimi(tablonunAdi, kosulu, verileri, basariDurumu) {
      if (basariDurumu == true) {
        if (kosulu == "QVALSC") {
          this.grup3ler = verileri;
        }
      }
    },
    async getGrupkod3(x) {
      if (this.grup3ler == null) {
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
      }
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