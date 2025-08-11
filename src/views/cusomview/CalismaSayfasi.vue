<template>
  <div>
    <div class="vx-row" style="margin-top: 20px">
      <div class="vx-col w-full lg:w-1/3">
        <vs-button color="dark" @click="otoYaz()" class="w-full mt-6">
          Otomatik
        </vs-button>
      </div>
      <div class="vx-col w-full lg:w-1/3">
        <vs-button color="success" @click="download()" class="w-full mt-6">
          İndir
        </vs-button>
      </div>
      <div class="vx-col w-full lg:w-1/3">
        <vs-button color="danger" @click="manuYaz()" class="w-full mt-6">
          Manuel
        </vs-button>
      </div>
    </div>
    <!-- PDF'e dönüştürülecek alan -->
    <div id="etiketDiv" v-if="imageUrl" style="width: 98mm; height: 70mm">
      <img
        :src="imageUrl"
        alt="Etiket"
        style="width: 98mm; height: 68mm; margin-top: 1mm"
      />
    </div>
    <div class="vx-row" style="margin-top: 20px">
      <div class="vx-col w-full">
        <uretim-hareketleri
          :tezgahObject="tezgahObject"
          :style="{ display: showDurusDuzenle }"
        ></uretim-hareketleri>
      </div>
    </div>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
  DxExport,
  DxSelection,
  DxGroupPanel,
  DxGrouping,
  DxFilterRow,
  DxLoadPanel,
  DxMasterDetail,
  DxColumnFixing,
  DxStateStoring,
  DxHeaderFilter,
  DxFilterPanel,
  DxColumnChooser,
  DxPager,
  DxEditing,
  DxLookup,
  DxForm,
  DxPaging,
  DxSearchPanel,
  DxFilterBuilderPopup,
  DxScrolling,
  DxRequiredRule,
  DxEmailRule,
  DxPatternRule,
  DxAsyncRule,
  DxTotalItem,
  DxSummary,
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import vSelect from "vue-select";
import UretimHareketleri from "./pageComponent/UretimHareketleri.vue";
import { Base64 } from "js-base64";
import axios from "axios";
export default {
  components: {
    DxDataGrid,
    axios,
    DxColumn,
    DxExport,
    DxSelection,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxLoadPanel,
    DxMasterDetail,
    DxColumnFixing,
    DxStateStoring,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxEditing,
    DxLookup,
    DxForm,
    DxPaging,
    DxSearchPanel,
    DxFilterBuilderPopup,
    DxScrolling,
    DxRequiredRule,
    DxEmailRule,
    DxPatternRule,
    DxAsyncRule,
    DxTotalItem,
    DxSummary,
    moment,
    notify,
    DataSource,
    ArrayStore,
    vSelect,
    UretimHareketleri,
  },
  data() {
    return {
      tezgahObject: null,
      showDurusDuzenle: "none",
      imageUrl: null,
    };
  },

  methods: {
    async etiketGetir(etiket) {
      var etiketResult = await this.$http.get("v1/User/GetLabel?key=" + etiket);
      var ticket = etiketResult.data.data;
      if (ticket == null || ticket == undefined) {
        etiketResult = await this.$http.get(
          "v1/User/GetLabel?key=" + "StandartDocumentDetailLabel"
        );
        ticket = etiketResult.data.data;
      }

      return ticket.labelData;
    },
    async otoYaz() {
      var etiket = await this.etiketGetir("MalzemeTanitimKarti");
      console.log(etiket);
      const data = {
        zpl: Base64.encode(etiket), // Buraya gönderilecek base64 ZPL verisini yazın
        width: 100,
        height: 70,
      };
      var sendModel = {
        zplList: [],
        name: "100X70",
      };

      for (var i = 0; i < 3; ++i) {
        sendModel.zplList.push(data);
      }

      axios
        .post("https://zplconvert.d7ksuper.com/zpl/generate/pdf", sendModel)
        .then((response) => {
          window.open(response.data.fileUrl, "_blank");
        })
        .catch((error) => {
          console.error("Error:", error);
          // Hata durumunu işleyin
        });
    },
    async download() {
      var etiket = await this.etiketGetir("MalzemeTanitimKarti");

      const data = {
        zpl: Base64.encode(etiket),
        width: 100,
        height: 70,
      };

      var sendModel = {
        zplList: [],
        name: "100X70",
      };

      for (var i = 0; i < 3; ++i) {
        sendModel.zplList.push(data);
      }

      axios
        .post(
          "https://zplconvert.d7ksuper.com/zpl/generate/pdfDownload",
          sendModel,
          {
            responseType: "blob", // PDF dosyası için önemli
          }
        )
        .then((response) => {
          // Blob'dan bir dosya oluştur
          const blob = new Blob([response.data], { type: "application/pdf" });
          const url = window.URL.createObjectURL(blob);

          // Otomatik indirme için <a> elementi oluştur
          const link = document.createElement("a");
          link.href = url;
          link.download = "etiket.pdf"; // Dosya adı
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);

          // Blob URL’sini serbest bırak
          window.URL.revokeObjectURL(url);
        })
        .catch((error) => {
          console.error("PDF İndirme Hatası:", error);
        });
    },
    async manuYaz() {
      var etiket = await this.etiketGetir("MalzemeTanitimKarti");
      const listEtiket = [];
      const data = {
        zpl: Base64.encode(etiket), // Buraya gönderilecek base64 ZPL verisini yazın
        width: 100,
        height: 70,
      };
      var topluHtml = [];
      var htmlticket = "";
      for (var i = 0; i < 20; i++) {
        listEtiket.push(data);
      }
      await axios
        .post(
          "https://zplconvert.d7ksuper.com/zpl/generate/pnglist",
          listEtiket
        )
        .then((response) => {
          var satirlar = response.data.fileUrls; // string array
          var topluHtml = [];

          for (var i = 0; i < satirlar.length; i++) {
            htmlticket =
              "<html><head><title>Etiket</title></head><body class='document'><div class='page' style='z-index:5'><div class='subpage'><img style='width:" +
              data.width +
              "mm;height:" +
              data.height +
              "mm' src='@TICKET'></div></div></body><style>body{margin:0;padding:0;background-color:#fafafa;font:12pt Tahoma}.page{width:" +
              data.width +
              "mm;min-height:" +
              data.height +
              "mm;padding:0mm;margin:0mm auto;border-radius:5px;background:#fff;box-shadow:0 0 0 rgba(0,0,0,.1)}.subpage{height:" +
              data.height +
              "mm;outline:1mm #fff solid}@media print{body,html{width:" +
              data.width +
              "mm;height:" +
              data.height +
              "mm}}</style></html>";

            htmlticket = htmlticket.replaceAll("@TICKET", satirlar[i]);
            console.log(htmlticket);
            topluHtml.push(htmlticket);
          }

          if (satirlar.length == topluHtml.length) {
            var disp_setting =
              "toolbar=no,location=no,directories=no,menubar=no,scrollbars=no,width=1000,height=1000";
            const myWindow = window.open("", "_blank", disp_setting);
            const htmlContent = `${topluHtml.join("")}`;

            myWindow.document.open();
            myWindow.document.write(htmlContent);
            myWindow.focus();
            setTimeout(function () {
              myWindow.print();
              myWindow.close();
            }, 2000);
          }
        })
        .catch((error) => {
          console.error("Error:", error);
        });
    },
    async iptal() {
      this.tezgahObject = null;
      this.showDurusDuzenle = "none";
    },
    // Test makrosu
    async listele() {
      var tezgahObject = { Ad: "Ahmet Emin", Soyad: "Yılmaz", Yas: 30 };
      var js = JSON.stringify(tezgahObject);
      console.log(js);
      try {
        var request = {
          FunctionName: "d7kRun",
          MacroName: "D7KSUP007",
          JsonParams: js,
          MacroKey: "MediatorKodTesti",
        };

        console.log(request);

        await this.$http
          .post("Com/RunMacroWithAuth", request)
          .then(async (response) => {
            if (response.data.succeeded == false) {
              this.$vs.dialog({
                color: "danger",
                title: "Hata",
                text: response.data.message,
                acceptText: "Kapat",
                accept: null,
              });
              this.$vs.loading.close();
              return;
            }

            this.$vs.loading.close();
          });
      } catch {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "bir sorun oluştu lütfen tekrar deneyin.!",
          acceptText: "Kapat",
          accept: null,
        });
      }
    },
  },
};
</script>

<style></style>
