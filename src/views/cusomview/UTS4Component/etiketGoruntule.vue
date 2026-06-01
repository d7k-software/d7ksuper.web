<template>
  <div class="w-full">
    <div class="vx-row mt-2">
      <div class="vx-col w-full">
        <div class="vx-row">
          <div
            v-for="(prod, index) in evrakList"
            :key="prod.ID || index"
            class="vx-col w-full lg:w-4/12"
          >
            <vs-button
              :color="cardColor(index)"
              class="w-full flex items-center justify-center text-center mb-4"
              style="height: 170px"
              @click="selectJob(prod, index)"
            >
              {{ prod.TARIH }} - {{ prod.SAAT }}
              <br />
              {{ $t("etiketGoruntule.cards.evrakNo") }}: {{ prod.EVRAKNO }}
              <br />
              {{ $t("etiketGoruntule.cards.saglam") }}: {{ prod.SAGLAM }}
              <br />
              {{ $t("etiketGoruntule.cards.fire") }}: {{ prod.FIRE }}
              <br />
              {{ $t("etiketGoruntule.cards.urunSayisi") }}:
              {{ prod.URUNSAYISI }}
              <br />
              {{ prod.URUN }}
            </vs-button>
          </div>
        </div>
      </div>
    </div>

    <div class="vx-row mt-4">
      <div class="vx-col w-full lg:w-2/12"></div>

      <template v-if="etiketIslemYetkili">
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            class="w-full flex items-center justify-center text-center mb-4"
            style="height: 90px"
            size="large"
            color="success"
            @click="selectButton('ETK')"
          >
            {{ $t("etiketGoruntule.buttons.getLabel") }}
          </vs-button>
        </div>

        <div class="vx-col w-full lg:w-1/12"></div>

        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            class="w-full flex items-center justify-center text-center mb-4"
            style="height: 90px"
            size="large"
            color="danger"
            @click="selectButton('IPT')"
          >
            {{ $t("etiketGoruntule.buttons.cancelProduction") }}
          </vs-button>
        </div>
      </template>

      <div
        v-else
        class="vx-col w-full lg:w-5/12 flex items-center justify-center text-center mb-4 px-4"
        style="min-height: 90px"
      >
        <p
          v-if="etiketIslemYetkiAciklama"
          class="m-0"
          style="color: #ea5455; font-weight: 600; line-height: 1.4"
        >
          {{ etiketIslemYetkiAciklama }}
        </p>
        <p v-else-if="etiketYetkiYuklendi" class="m-0 text-grey">
          {{ $t("etiketGoruntule.messages.labelOperationsNotAllowed") }}
        </p>
      </div>

      <div class="vx-col w-full lg:w-1/12" v-if="etiketIslemYetkili"></div>

      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          color="dark"
          class="w-full flex items-center justify-center text-center mb-4"
          style="height: 90px"
          size="large"
          @click="cikis()"
        >
          {{ $t("etiketGoruntule.buttons.exit") }}
        </vs-button>
      </div>

      <div class="vx-col w-full lg:w-2/12"></div>
    </div>
  </div>
</template>

<script>
// "2025/08/08 - 09:04|Evrakno : 2500075490|Sağlam : 24|Fire : 0|Ürün Sayısı : 1|MM 01 ..."
function parseMetinRow(row) {
  const parts = String(row.METIN || "").split("|");
  const safe = (i) => (parts[i] || "").trim();

  const afterColon = (s) => {
    const idx = s.indexOf(":");
    if (idx === -1) return "";
    return s.slice(idx + 1).trim();
  };

  const tarihSaat = safe(0);
  const dashIdx = tarihSaat.indexOf(" - ");
  const TARIH = dashIdx > -1 ? tarihSaat.slice(0, dashIdx) : tarihSaat;
  const SAAT = dashIdx > -1 ? tarihSaat.slice(dashIdx + 3) : "";

  return {
    ID: row.ID,
    EVRAKNO: row.EVRAKNO || afterColon(safe(1)),
    TARIH,
    SAAT,
    SAGLAM: Number(afterColon(safe(2)) || 0),
    FIRE: Number(afterColon(safe(3)) || 0),
    URUNSAYISI: Number(afterColon(safe(4)) || 0),
    URUN: safe(5) || "",
    // aşağıdakiler API'ndan gelmiyorsa boş bırakılır
    URTMIK: Number(afterColon(safe(2)) || 0), // "Üretim" alanına Sağlam'ı yansıtıyoruz
    MPSNO: safe(5) || "",
    KOD: "",
    SERINO: "",
  };
}
function etiketReplace(etiket, satir) {
  // Burada etiket.labelData veya etiketin içindeki template stringi alınacak
  let template = etiket.labelData + ""; // veya istediğin property

  var wrapCount = parseInt(etiket.wrapCount) || 30;
  // Aynı şekilde AD bölme
  let urunAd1 = satir.AD ? satir.AD.substring(0, wrapCount) : "";
  let urunAd2 =
    satir.AD && satir.AD.length > wrapCount
      ? satir.AD.substring(wrapCount)
      : "";

  const replaceMap = {
    "@EvrakNo": satir.EVRAKNO != null ? satir.EVRAKNO : "",
    "@PackingType": satir.PACKNO != null ? satir.PACKNO : "",
    "@Location": satir.LOK != null ? satir.LOK : "",
    "@TARIH": satir.TARIH != null ? satir.TARIH : "",
    "@UrunKod": satir.KOD != null ? satir.KOD : "",
    "@UrunAd1": urunAd1,
    "@UrunAd2": urunAd2,
    "@Birim": satir.BR != null ? satir.BR : "",
    "@SeriNo": satir.SERINO != null ? satir.SERINO : "",
    "@LotNo": satir.LOTNUMBER != null ? satir.LOTNUMBER : "",
    "@AsamaKod": satir.ASAMA != null ? satir.ASAMA : "",
    "@Miktar": satir.SF_MIKTAR != null ? satir.SF_MIKTAR : "",
    "@MpsNo": satir.MPSNO != null ? satir.MPSNO : "",
    "@Operator": satir.OPERATOR != null ? satir.OPERATOR : "",
    "@SonrakiOpr": satir.SONRAKI_ASAMA != null ? satir.SONRAKI_ASAMA : "",
    "@RefBarcodeValue": satir.SERINO != null ? satir.SERINO : "",
    "@KaliteOnay": "",
    "@IzNo": satir.MPSNO != null ? satir.MPSNO : "",
    "@Tarih": satir.TARIH != null ? satir.TARIH : "",
    "@SevkTarih": satir.TARIH != null ? satir.TARIH : "",
    "@ParcaAdi": satir.AD != null ? satir.AD : "",
    "@ParcaNo": satir.MKOD != null ? satir.MKOD : "",
    "@Musteri": satir.FIRMA != null ? satir.FIRMA : "",
    "@ParcaKod": satir.MKOD != null ? satir.MKOD : "",
    "@REV": satir.ZGS != null ? satir.ZGS : "",
    "@QMiktar": satir.SF_MIKTAR != null ? satir.SF_MIKTAR : "",
    "@FRMTARIH":
      satir.TARIH != null ? moment(satir.TARIH).format("DDMMYYYY") : "", //gunayyıl
    "@ETKTUR": satir.ETK_TUR != null ? satir.ETK_TUR : "",
  };

  let result = template;
  for (const key in replaceMap) {
    result = result.replace(new RegExp(key, "g"), replaceMap[key]);
  }
  return result;
}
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
  DxPopup,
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
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import { BTabs, BTab } from "bootstrap-vue";
import DxButton from "devextreme-vue/button";
import { DxItem } from "devextreme-vue/form";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import DxDateBox from "devextreme-vue/date-box";
import vSelect from "vue-select";
import "vue-select/dist/vue-select.css";
import * as lang from "vuejs-datepicker/src/locale";
import Datepicker from "vuejs-datepicker";
import { Base64 } from "js-base64";
import axios from "axios";
import etiketGoruntuleMessages from "./etiketGoruntule.js";
export default {
  props: {
    makine: {
      type: Object,
      required: true,
    },
  },
  components: {
    axios,
    Datepicker,
    DxDateBox,
    vSelect,
    BTabs,
    BTab,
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
    DxPopup,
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
    ArrayStore,
    DataSource,
    DxItem,
    DxButton,
    notify,
    moment,
  },
  data() {
    return {
      languages: lang,
      language: localStorage.getItem("language") || "tr",
      etiketler: [],

      evrakList: [], // kartta kullanılacak yapı
      selectedIndex: -1,
      selectedButton: null,
      format: "dd/MM/yyyy",
      etiketIslemYetkili: false,
      etiketIslemYetkiAciklama: "",
      etiketYetkiYuklendi: false,
    };
  },
  created() {
    if (this.$i18n && etiketGoruntuleMessages) {
      Object.keys(etiketGoruntuleMessages).forEach((locale) => {
        this.$i18n.mergeLocaleMessage(locale, etiketGoruntuleMessages[locale]);
      });
    }
    this.etiketIslemleriYetkiKontrol();
    this.son9UretimGetir();
  },
  computed: {
    /** Son (en yeni) üretim kartı — API sırasından bağımsız, en büyük ID */
    highlightedEvrakId() {
      if (!this.evrakList || !this.evrakList.length) return null;
      var maxId = null;
      for (var i = 0; i < this.evrakList.length; i++) {
        var id = Number(this.evrakList[i].ID);
        if (!isNaN(id) && (maxId === null || id > maxId)) maxId = id;
      }
      return maxId;
    },
    cards() {
      return (this.etiketler || []).map((x) => ({
        ID: x.ID,
        EVRAKNO: x.EVRAKNO,
        ...parseMetin(x.METIN),
      }));
    },
  },

  methods: {
    getEtiketYetkiDil() {
      return (
        this.language ||
        (this.$i18n && this.$i18n.locale) ||
        localStorage.getItem("language") ||
        "tr"
      );
    },
    async etiketIslemleriYetkiKontrol() {
      try {
        const resp = await this.$http.post("v1/Dynamic/GetQueryReplaceData", {
          queryKey: "Uts4EtiketIslemleriYetkiKontrol",
          metin1: this.getEtiketYetkiDil(),
        });
        const rows = JSON.parse(resp.data.data.dataJson) || [];
        const row = rows[0] || {};
        const sonuc =
          row.Sonuc != null ? row.Sonuc : row.SONUC != null ? row.SONUC : 0;
        const aciklama = row.aciklama || row.ACIKLAMA || row.Aciklama || "";
        this.etiketIslemYetkili = Number(sonuc) === 1;
        this.etiketIslemYetkiAciklama = aciklama;
      } catch (error) {
        this.etiketIslemYetkili = false;
        this.etiketIslemYetkiAciklama =
          (error &&
            error.response &&
            error.response.data &&
            error.response.data.Message) ||
          this.$t("etiketGoruntule.messages.labelOperationsPermissionError");
      } finally {
        this.etiketYetkiYuklendi = true;
      }
    },
    limitText(t, len = 42) {
      const s = String(t || "");
      return s.length > len ? s.slice(0, len - 1) + "…" : s;
    },
    isLatestProduction(prod) {
      return (
        prod &&
        this.highlightedEvrakId != null &&
        Number(prod.ID) === this.highlightedEvrakId
      );
    },
    cardColor(index) {
      if (this.selectedIndex === index) return "warning";
      var prod = this.evrakList[index];
      if (this.isLatestProduction(prod)) return "primary";
      return "dark";
    },
    async cikis() {
      this.$emit("some-event");
    },
    async son9UretimGetir() {
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.makine.TEZGAHKOD,
        queryKey: "Uts2Son9Uretim",
      };
      try {
        const resp = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.$vs.loading.close();
        if (resp.status === 200) {
          const rows = (JSON.parse(resp.data.data.dataJson) || []).slice();
          rows.sort((a, b) => Number(b.ID) - Number(a.ID));
          this.etiketler = rows;
          this.evrakList = rows.map(parseMetinRow);
        }
      } catch (error) {
        this.$vs.loading.close();
        this.$vs &&
          this.$vs.notify &&
          this.$vs.notify({
            title: this.$t("etiketGoruntule.messages.errorTitle"),
            text:
              (error &&
                error.response &&
                error.response.data &&
                error.response.data.Message) ||
              this.$t("etiketGoruntule.messages.listUnexpectedError"),
            color: "red",
            position: "top-center",
          });
      }
    },
    selectJob(prod, idx) {
      this.selectedIndex = idx;
      // TODO: seçilen üretimle ilgili aksiyonları burada yapacaksın
    },

    selectButton(key) {
      if (!this.etiketIslemYetkili) {
        return;
      }
      this.selectedButton = key;
      if (key === "ETK") {
        this.etiketAl();
      } else if (key === "IPT") {
        this.uretimIptal();
      }
    },
    uretimIptal() {
      var evrak = this.evrakList[this.selectedIndex];
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: this.$t("etiketGoruntule.dialogs.productionCancelTitle"),
        text: this.$t("etiketGoruntule.dialogs.productionCancelText"),
        acceptText: this.$t("etiketGoruntule.dialogs.confirmYes"),
        cancelText: this.$t("etiketGoruntule.dialogs.confirmNo"),
        accept: async () => {
          var jsonmodel = {
            ID: evrak.ID,
            EVRAKNO: evrak.EVRAKNO,
            LNG: this.language || "tr",
          };

          this.$vs.loading();

          try {
            var request = {
              FunctionName: "d7kRun",
              MacroName: "D7KSUP007",
              JsonParams: JSON.stringify(jsonmodel),
              MacroKey: "Uts2UretimIptal",
            };

            await this.$http
              .post("Com/RunMacroWithAuth", request)
              .then(async (response0) => {
                this.$vs.loading.close();

                var response = JSON.parse(response0.data.data);
                if (response.result == true) {
                  this.$vs.notify({
                    title: this.$t("etiketGoruntule.messages.successTitle"),
                    text: this.$t(
                      "etiketGoruntule.messages.productionCancelSuccess"
                    ),
                    color: "success",
                    position: "top-center",
                  });

                  this.$vs.loading.close();
                  this.$emit("some-event");
                } else {
                  this.$vs.loading.close();
                  this.$vs.notify({
                    title: this.$t("etiketGoruntule.messages.errorTitle"),
                    text:
                      this.$t(
                        "etiketGoruntule.messages.productionCancelError"
                      ) +
                      " " +
                      response.message,
                    color: "danger",
                    position: "top-center",
                    time: 6000,
                  });
                  return;
                }
              });
          } catch {
            this.$vs.loading.close();
            this.$vs.dialog({
              color: "danger",
              title: this.$t("etiketGoruntule.dialogs.genericErrorTitle"),
              text: this.$t("etiketGoruntule.dialogs.genericErrorText"),
              acceptText: this.$t("etiketGoruntule.dialogs.close"),
              accept: null,
            });
          }
        },
      });
    },
    async etiketAl() {
      if (!this.etiketIslemYetkili) {
        return;
      }
      var evrak = this.evrakList[this.selectedIndex];

      if (evrak.FIRE != null) {
        if (evrak.FIRE > 0) {
          this.$vs.dialog({
            title: this.$t("etiketGoruntule.dialogs.warningTitle"),
            text: this.$t("etiketGoruntule.dialogs.fireNotAllowedText"),
            color: "warning",
            acceptText: this.$t("etiketGoruntule.dialogs.ok"),
          });
          return;
        }
      }
      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: this.$t("etiketGoruntule.dialogs.labelPrintTitle"),
        text: this.$t("etiketGoruntule.dialogs.labelPrintText"),
        acceptText: this.$t("etiketGoruntule.dialogs.confirmYes"),
        cancelText: this.$t("etiketGoruntule.dialogs.confirmNo"),
        accept: async () => {
          this.$vs.loading();
          this.kriterler1 = {
            metin1: "STOK20",
            metin2: evrak.EVRAKNO,
            queryKey: "Uts4EtiketUret",
          };
          this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then(async (response) => {
              var satirlar = JSON.parse(response.data.data.dataJson);
              if (satirlar.length > 0) {
                var etiket = await this.etiketGetir(satirlar[0].FORM_KODU);
                var etiketler = await this.etiketleriDuzenle(etiket, satirlar);

                await this.etiketYaz(etiketler);
                this.$vs.loading.close();
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: this.$t("etiketGoruntule.messages.successTitle"),
                  text: this.$t(
                    "etiketGoruntule.messages.noDocumentToPrintText"
                  ),
                  color: "success",
                  position: "top-center",
                });
                this.$emit("some-event");
              }
            })
            .catch((error) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: this.$t("etiketGoruntule.messages.errorTitle"),
                text:
                  (error.response && error.response.data) ||
                  this.$t("etiketGoruntule.messages.labelPrintError"),
                color: "danger",
                position: "top-center",
              });
            });
        },
      });
      return;
    },
    async etiketGetir(etiket) {
      this.$vs.loading({ type: "square" }); // Loading başlat
      try {
        var etiketResult = await this.$http.get(
          "v1/User/GetLabel?key=" + etiket
        );
        var ticket = etiketResult.data.data;
        if (ticket == null || ticket == undefined) {
          return null;
        }
        return ticket;
      } catch (error) {
        this.$vs.notify({
          title: this.$t("etiketGoruntule.messages.errorTitle"),
          text:
            (error.response &&
              error.response.data &&
              error.response.data.Message) ||
            this.$t("etiketGoruntule.messages.labelTemplateError"),
          color: "red",
          position: "top-center",
        });
        return null;
      } finally {
        this.$vs.loading.close(); // Loading kapat
      }
    },
    async etiketleriDuzenle(etiket, satirlar) {
      var sendModel = {
        zplList: [],
        name: satirlar[0].FORM_KODU || "MalzemeTanitimStandart",
      };

      for (var i = 0; i < satirlar.length; ++i) {
        const baskiSayisi = satirlar[i].BASKI_SAYISI || 1; // BASKI_SAYISI yoksa 1 al

        for (var j = 0; j < baskiSayisi; ++j) {
          const data = {
            zpl: "", // Buraya gönderilecek base64 ZPL verisi yazın
            width: 100,
            height: 70,
          };

          var ticket = etiket;
          if (ticket.etiketBoyut == "100X100") {
            data.width = 100;
            data.height = 100;
          } else if (ticket.etiketBoyut == "100X120") {
            data.width = 100;
            data.height = 120;
          } else if (ticket.etiketBoyut == "100X80") {
            data.width = 100;
            data.height = 80;
          } else if (ticket.etiketBoyut == "100X40") {
            data.width = 100;
            data.height = 40;
          } else if (ticket.etiketBoyut == "170X100") {
            data.width = 170;
            data.height = 100;
          }

          const zpl = etiketReplace(ticket, satirlar[i]);
          data.zpl = Base64.encode(zpl);
          sendModel.zplList.push(data);
        }
      }

      return sendModel;
    },
    async etiketYaz(sendModel) {
      var sendList = [];
      var width = 0;
      var height = 0;

      for (var i = 0; i < sendModel.zplList.length; i++) {
        sendList.push(sendModel.zplList[i]);
        width = sendModel.zplList[i].width;
        height = sendModel.zplList[i].height;
      }
      // bu kısım da etiket boyutları listedeki ilk etiketten alınıyor...

      var htmlticket = "";
      this.$vs.loading({ type: "square" }); // Loading başlat
      await axios
        .post("https://zplconvert.d7ksuper.com/zpl/generate/pnglist", sendList)
        .then((response) => {
          var satirlar = response.data.fileUrls; // string array
          var topluHtml = [];

          for (var i = 0; i < satirlar.length; i++) {
            htmlticket =
              "<html><head><title>Etiket</title></head><body class='document'><div class='page' style='z-index:5'><div class='subpage'><img style='width:" +
              width +
              "mm;height:" +
              height +
              "mm' src='@TICKET'></div></div></body><style>body{margin:0;padding:0;background-color:#fafafa;font:12pt Tahoma}.page{width:" +
              width +
              "mm;min-height:" +
              height +
              "mm;padding:0mm;margin:0mm auto;border-radius:5px;background:#fff;box-shadow:0 0 0 rgba(0,0,0,.1)}.subpage{height:" +
              height +
              "mm;outline:1mm #fff solid}@media print{body,html{width:" +
              width +
              "mm;height:" +
              height +
              "mm}}</style></html>";

            htmlticket = htmlticket.replaceAll("@TICKET", satirlar[i]);
            topluHtml.push(htmlticket);
          }
          this.$vs.loading.close();
          if (satirlar.length == topluHtml.length) {
            var disp_setting =
              "toolbar=no,location=no,directories=no,menubar=no,scrollbars=no,width=1300,height=1000";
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
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("etiketGoruntule.messages.errorTitle"),
            text:
              (error.response && error.response.data) ||
              this.$t("etiketGoruntule.messages.labelPrintError"),
            color: "danger",
            position: "top-center",
          });
        });
    },
  },
};
</script>
