<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-3/12"></div>
      <div class="vx-col w-full lg:w-5/12"></div>
      <div class="vx-col w-full lg:w-4/12">
        <label>{{ $t("etiketBolme.labels.barcodeScan") }} </label>
        <vx-input-group
          class="mb-base"
          prependClasses="border border-solid border-grey border-r-0"
        >
          <template slot="prepend">
            <div class="prepend-text" @click="listele()">
              <a class="flex items-center text-sm">
                <feather-icon icon="SearchIcon" svgClasses="w-5 h-5" />
              </a>
            </div>
          </template>
          <vs-input
            :placeholder="$t('etiketBolme.labels.barcodePlaceholder')"
            v-model="barcodeCode"
            icon-no-border
            class="w-full"
            @keyup.enter="listele()"
          />
        </vx-input-group>
      </div>
    </div>
    <div class="vx-row">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          height="65vh"
          :word-wrap-enabled="true"
          :show-borders="true"
          :show-row-lines="true"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
        >
          <DxPaging :enabled="true" />

          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxColumnFixing :enabled="true" />
          <DxColumnChooser :enabled="false" />
          <DxGroupPanel :visible="false" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxGrouping :auto-expand-all="true" />

          <DxEditing
            :allow-updating="true"
            :allow-adding="false"
            :allow-deleting="false"
            :allow-editing="true"
            mode="cell"
          />
          <DxColumn
            data-field="KOD"
            :caption="$t('etiketBolme.grid.stockCode')"
            :allow-editing="false"
          />
          <DxColumn
            data-field="AD"
            :caption="$t('etiketBolme.grid.stockName')"
            :allow-editing="false"
          />
          <DxColumn
            data-field="SERINO"
            :caption="$t('etiketBolme.grid.serialNo')"
            :allow-editing="false"
          />

          <DxColumn
            data-field="LOTNUMBER"
            :caption="$t('etiketBolme.grid.lotNo')"
            :allow-editing="false"
          />
          <DxColumn
            :width="40"
            data-field="LOCATION1"
            :caption="$t('etiketBolme.grid.l1')"
            :allow-editing="false"
          />
          <DxColumn
            :width="40"
            data-field="LOCATION2"
            :caption="$t('etiketBolme.grid.l2')"
            :allow-editing="false"
          />
          <DxColumn
            :width="40"
            data-field="LOCATION3"
            :caption="$t('etiketBolme.grid.l3')"
            :allow-editing="false"
          />
          <DxColumn
            :width="40"
            data-field="LOCATION4"
            :caption="$t('etiketBolme.grid.l4')"
            :allow-editing="false"
          />

          <DxColumn
            data-field="SF_MIKTAR"
            :caption="$t('etiketBolme.grid.stockAmount')"
            format="#,##0.###"
            data-type="number"
            :allow-editing="false"
          />

          <DxColumn
            data-field="SF_UNIT"
            :caption="$t('etiketBolme.grid.unit')"
            :allow-editing="false"
          />

          <DxColumn
            :caption="$t('etiketBolme.grid.action')"
            alignment="right"
            :fixed="true"
            :width="145"
            fixedPosition="right"
            cell-template="settingTemplate"
          />
          <template #settingTemplate="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full lg:w-6/12">
                <vs-button
                  style="width: 60px; padding: 4px"
                  color="danger"
                  icon-pack="feather"
                  icon="icon-scissors"
                  @click="detayGit(data.data)"
                  >{{ $t("etiketBolme.grid.split") }}
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-6/12"></div>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
    <vs-popup
      class="holamundo"
      :title="$t('etiketBolme.popups.splitLabelTitle')"
      height="auto"
      :active.sync="popupDetail"
    >
      <div class="vx-row">
        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            class="w-full"
            style="color: red"
            v-model="seciliSatir.KOD"
            disabled
            :label="$t('etiketBolme.labels.stockCode')"
          />
        </div>
        <div class="vx-col w-full lg:w-5/12">
          <vs-input
            class="w-full"
            style="color: red"
            v-model="seciliSatir.AD"
            disabled
            :label="$t('etiketBolme.labels.stockName')"
          />
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            class="w-full"
            style="color: red"
            type="number"
            v-model="seciliSatir.SF_MIKTAR"
            :label="$t('etiketBolme.labels.stockQuantity')"
            disabled
          />
        </div>
      </div>

      <div class="vx-row" style="margin-top: 20px">
        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            class="w-full"
            type="number"
            v-model="paketMiktari"
            :label="$t('etiketBolme.labels.packageQuantity')"
          />
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            class="w-full"
            type="number"
            v-model="paketIcerik"
            :label="$t('etiketBolme.labels.contentQuantity')"
          />
        </div>
        <div class="vx-col lg:w-3/12">
          <vs-input
            type="number"
            v-model="toplamMik"
            disabled
            :label="$t('etiketBolme.labels.totalQuantity')"
          />
        </div>
      </div>
      <div class="vx-row" style="margin-top: 20px">
        <div class="vx-col w-full lg:w-8/12"></div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-button
            class="w-full"
            style="float: right"
            color="danger"
            icon-pack="feather"
            icon="icon-scissors"
            @click="sendData()"
            >{{ $t("etiketBolme.buttons.splitAndLabel") }}
          </vs-button>
        </div>
      </div>
    </vs-popup>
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
  DxGroupItem,
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import { BTabs, BTab } from "bootstrap-vue";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import { DxItem } from "devextreme-vue/form";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import DatePicker from "vue2-datepicker";
import DxDateBox from "devextreme-vue/date-box";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import * as lang from "vuejs-datepicker/src/locale";
import etiketServisi from "../../../etiketServisi.js";
import { Base64 } from "js-base64";
import axios from "axios";
import etiketBolmeMessages from "./etiketBolme.js";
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
export default {
  components: {
    DxGroupItem,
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
    DxCheckBox,
    DxScrollView,
    DxDateBox,
    DxSummary,
    DxTotalItem,
    DatePicker,
    axios,
  },
  data() {
    return {
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      pageSizes: [50, 100, 200, 500],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      popupDetail: false,
      languages: lang,
      barcodeCode: "",
      depolar: [],
      selectedDepo: "",
      seciliSatir: "",
      paketMiktari: 0,
      paketIcerik: 0,
      toplamMiktar: 0,
      newLotNo: "",
      lotnumaralari: [],
      popupLotnumber: false,
    };
  },
  created() {
    if (this.$i18n && etiketBolmeMessages) {
      Object.keys(etiketBolmeMessages).forEach((locale) => {
        this.$i18n.mergeLocaleMessage(locale, etiketBolmeMessages[locale]);
      });
    }
  },
  computed: {
    toplamMik() {
      this.toplamMiktar = this.paketIcerik * this.paketMiktari;
      if (this.toplamMiktar > this.seciliSatir.SF_MIKTAR) {
        notify(this.$t("etiketBolme.messages.totalExceedsStock"), "error");
        this.paketIcerik = 0;
        this.paketMiktari = 0;
        return 0;
      }
      return this.toplamMiktar;
    },
  },
  methods: {
    async detayGit(data) {
      this.seciliSatir = data;
      this.paketIcerik = 0;
      this.paketMiktari = 0;
      this.popupDetail = true;
      this.newLotNo = data.NEWLOTNUMBER;
    },

    // Auto Önceki Evrak Görüntüleme
    async sendData() {
      if (this.paketMiktari == 0 || this.paketMiktari == "") {
        notify(
          this.$t("etiketBolme.messages.packageAmountRequired"),
          "error",
          1000
        );
        return;
      }
      if (this.paketIcerik == 0 || this.paketIcerik == "") {
        notify(
          this.$t("etiketBolme.messages.packageContentRequired"),
          "error",
          1000
        );
        return;
      }
      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: this.$t("etiketBolme.dialogs.splitLabelTitle"),
        text: this.$t("etiketBolme.dialogs.splitLabelText"),
        acceptText: this.$t("etiketBolme.dialogs.confirmYes"),
        cancelText: this.$t("etiketBolme.dialogs.confirmNo"),
        accept: async () => {
          this.popupDetail = false;
          var jsonmodel = {
            AD: this.seciliSatir.AD,
            AMBCODE: this.seciliSatir.AMBCODE,
            FOKOD: this.seciliSatir.FOKOD,
            KOD: this.seciliSatir.KOD,
            LOCATION1: this.seciliSatir.LOCATION1,
            LOCATION2: this.seciliSatir.LOCATION2,
            LOCATION3: this.seciliSatir.LOCATION3,
            LOCATION4: this.seciliSatir.LOCATION4,
            LOTNUMBER: this.seciliSatir.LOTNUMBER,
            SERINO: this.seciliSatir.SERINO,
            SF_MIKTAR: this.seciliSatir.SF_MIKTAR,
            SF_UNIT: this.seciliSatir.SF_UNIT,
            VRI_NUM1: this.seciliSatir.VRI_NUM1,
            VRI_NUM2: this.seciliSatir.VRI_NUM2,
            VRI_RECETE: this.seciliSatir.VRI_RECETE,
            VRI_VR_C: this.seciliSatir.VRI_VR_C,
            VRI_VR_R1: this.seciliSatir.VRI_VR_R1,
            VRI_VR_R2: this.seciliSatir.VRI_VR_R2,
            VRI_VR_R3: this.seciliSatir.VRI_VR_R3,
            PAKET_MIKTAR: this.paketMiktari,
            PAKET_ICERIKIKTAR: this.paketIcerik,
            NEWLOTNUMBER: this.newLotNo,
            NEWSERINO: "",
          };

          this.$vs.loading();

          try {
            var request = {
              FunctionName: "d7kRun",
              MacroName: "D7KSUP007",
              JsonParams: JSON.stringify(jsonmodel),
              MacroKey: "BolmeEtiketlemeWebOlustur",
            };

            await this.$http
              .post("Com/RunMacroWithAuth", request)
              .then(async (response0) => {
                this.$vs.loading.close();

                var response = JSON.parse(response0.data.data);
                if (response.result == true) {
                  this.$vs.notify({
                    title: this.$t("etiketBolme.messages.successTitle"),
                    text: this.$t("etiketBolme.messages.operationSuccess"),
                    color: "success",
                    position: "top-center",
                  });

                  this.$vs.loading.close();
                  if (response.data != "" || response.data != null) {
                    var evraklar = await this.evrakEtiketBilgileri(
                      response.data
                    );
                    if (evraklar.length > 0) {
                      var etiket = await this.etiketGetir(
                        evraklar[0].FORM_KODU
                      );
                      var etiketler = await this.etiketleriDuzenle(
                        etiket,
                        evraklar
                      );
                      await this.etiketYaz(etiketler);
                      this.$emit("some-event");
                    } else {
                      this.$vs.notify({
                        title: this.$t("etiketBolme.messages.successTitle"),
                        text: this.$t("etiketBolme.messages.noDocumentToPrint"),
                        color: "success",
                        position: "top-center",
                      });
                      this.$emit("some-event");
                    }
                  } else {
                    this.$vs.notify({
                      title: this.$t("etiketBolme.messages.successTitle"),
                      text: this.$t("etiketBolme.messages.noDocumentToPrint"),
                      color: "success",
                      position: "top-center",
                    });
                    this.$emit("some-event");
                  }
                  //this.$emit("some-event");
                } else {
                  this.$vs.loading.close();
                  this.$vs.notify({
                    title: this.$t("etiketBolme.messages.errorTitle"),
                    text:
                      this.$t("etiketBolme.messages.operationError") +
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
              title: this.$t("etiketBolme.dialogs.genericErrorTitle"),
              text: this.$t("etiketBolme.dialogs.genericErrorText"),
              acceptText: this.$t("etiketBolme.dialogs.close"),
              accept: null,
            });
          }
        },
      });
    },
    /// Etiket Aralıgı
    async evrakEtiketBilgileri(docno) {
      if (!docno) return [];
      var docs = docno.split("_");
      var evraklar = [];
      this.$vs.loading({ type: "square" }); // Loading başlat
      try {
        for (var i = 0; i < docs.length; i++) {
          this.kriterler1 = {
            metin1: "STOK25",
            metin2: docs[i],
            queryKey: "Uts4EtiketUret",
          };
          const response = await this.$http.post(
            "v1/Dynamic/GetQueryReplaceData",
            this.kriterler1
          );
          if (response.status === 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach((element) => {
              evraklar.push(element);
            });
          }
        }
      } catch (error) {
        this.$vs.notify({
          title: this.$t("etiketBolme.messages.errorTitle"),
          text:
            (error.response &&
              error.response.data &&
              error.response.data.Message) ||
            this.$t("etiketBolme.messages.documentLabelUnknownError"),
          color: "red",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close(); // Loading sonunda kapat
      }
      return evraklar;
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
          title: this.$t("etiketBolme.messages.errorTitle"),
          text:
            (error.response &&
              error.response.data &&
              error.response.data.Message) ||
            this.$t("etiketBolme.messages.templateUnknownError"),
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
            title: this.$t("etiketBolme.messages.errorTitle"),
            text:
              (error.response && error.response.data) ||
              this.$t("etiketBolme.messages.printGeneralError"),
            color: "danger",
            position: "top-center",
          });
        });
    },

    /// Etiket Aralıgı
    closePopup() {
      this.popupDetail = false;
    },
    async listele() {
      var seriNo = this.barcodeCode.trim();
      this.barcodeCode = "";
      this.$vs.loading();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.kriterler1 = {
        metin1: seriNo,
        queryKey: "BolmeEtiketlemeUts",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              title: this.$t("etiketBolme.messages.successTitle"),
              text: this.$t("etiketBolme.messages.listSuccess"),
              color: "success",
              position: "top-center",
            });
            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach((or) => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("etiketBolme.messages.errorTitle"),
            text:
              (error.response &&
                error.response.data &&
                error.response.data.Message) ||
              this.$t("etiketBolme.messages.listErrorUnknown"),
            color: "red",
            position: "top-center",
          });
        });
    },
  },
};
</script>
<style type="text/css">
.ColumnsAutomatic {
  background-color: #f5f5f5;
}
</style>
