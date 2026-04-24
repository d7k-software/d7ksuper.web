<template>
  <div class="etiket-yazdirma">
    <!-- Criteria Section -->
    <div class="card mb-3">
      <div class="card-body">
        <div class="row">
          <div class="col-md-3">
            <label class="form-label">{{
              $t("etiketYazdirma.labels.warehouse")
            }}</label>
            <vs-select
              v-model="selectedDepo"
              :placeholder="$t('etiketYazdirma.labels.warehousePlaceholder')"
              class="w-full"
              autocomplete
            >
              <vs-select-item
                v-for="depo in depoOptions"
                :key="depo.KOD"
                :value="depo.KOD"
                :text="depo.KOD"
              />
            </vs-select>
          </div>
          <div class="col-md-3">
            <label class="form-label">{{
              $t("etiketYazdirma.labels.productCode")
            }}</label>
            <input
              v-model="urunKod"
              type="text"
              class="form-control"
              :placeholder="$t('etiketYazdirma.labels.productCodePlaceholder')"
            />
          </div>
          <div class="col-md-3">
            <label class="form-label">{{
              $t("etiketYazdirma.labels.serialNo")
            }}</label>
            <input
              v-model="seriNo"
              type="text"
              class="form-control"
              :placeholder="$t('etiketYazdirma.labels.serialNoPlaceholder')"
            />
          </div>
          <div class="col-md-3">
            <label class="form-label">&nbsp;</label>
            <div>
              <button
                @click="listele"
                class="btn btn-primary w-full"
                :disabled="loading || !isFormValid"
              >
                <i class="fas fa-list" v-if="!loading"></i>
                <span
                  class="spinner-border spinner-border-sm"
                  v-if="loading"
                ></span>
                {{ $t("etiketYazdirma.buttons.list") }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Data Grid -->
    <div class="card">
      <div class="card-body">
        <DxDataGrid
          :data-source="dataSource"
          :show-borders="true"
          :row-alternation-enabled="true"
          :hover-state-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          @selection-changed="onSelectionChanged"
          key-expr="ID"
          height="65vh"
        >
          <DxSelection mode="single" />
          <DxScrolling mode="virtual" />
          <DxPaging :page-size="50" />
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="[25, 50, 100]"
            :show-info="true"
            :show-navigation-buttons="true"
          />
          <DxFilterRow :visible="true" />
          <DxHeaderFilter :visible="true" />
          <DxColumnChooser :enabled="true" />
          <DxExport :enabled="true" />
          <DxColumn
            data-field="EVRAKNO"
            :caption="$t('etiketYazdirma.grid.evrakNo')"
            :width="120"
            cell-template="evrakno-template"
          />
          <DxColumn
            data-field="KOD"
            :caption="$t('etiketYazdirma.grid.code')"
            :width="150"
          />
          <DxColumn
            data-field="AD"
            :caption="$t('etiketYazdirma.grid.description')"
          />
          <DxColumn
            data-field="SERINO"
            :caption="$t('etiketYazdirma.grid.serialNo')"
            :width="120"
          />
          <DxColumn
            data-field="LOTNUMBER"
            :caption="$t('etiketYazdirma.grid.lotNo')"
            :width="120"
          />

          <DxColumn
            data-field="BR"
            :caption="$t('etiketYazdirma.grid.unit')"
            :width="80"
          />
          <DxColumn
            data-field="MIKTAR"
            :caption="$t('etiketYazdirma.grid.quantity')"
            :width="100"
            data-type="number"
          />
          <DxColumn
            data-field="DEPO"
            :caption="$t('etiketYazdirma.grid.warehouse')"
            :width="100"
          />
          <DxColumn
            data-field="L1"
            :caption="$t('etiketYazdirma.grid.l1')"
            :width="80"
          />
          <DxColumn
            data-field="L2"
            :caption="$t('etiketYazdirma.grid.l2')"
            :width="80"
          />
          <DxColumn
            data-field="L3"
            :caption="$t('etiketYazdirma.grid.l3')"
            :width="80"
          />
          <DxColumn
            data-field="ASAMA"
            :caption="$t('etiketYazdirma.grid.stage')"
            :width="100"
          />
          <DxColumn
            data-field="MPSNO"
            :caption="$t('etiketYazdirma.grid.mpsNo')"
            :width="120"
          />
          <DxColumn
            data-field="OPRT"
            :caption="$t('etiketYazdirma.grid.oprt')"
            :width="100"
          />

          <DxColumn
            data-field="TARIH"
            :caption="$t('etiketYazdirma.grid.date')"
            :width="120"
            data-type="date"
          />

          <DxColumn
            :caption="$t('etiketYazdirma.grid.actions')"
            :width="140"
            :allow-sorting="false"
            :allow-filtering="false"
            cell-template="actions-template"
          />

          <template #evrakno-template="{ data }">
            <span :class="{ 'text-danger': !data.value }">
              {{ data.value || $t("etiketYazdirma.grid.empty") }}
            </span>
          </template>

          <template #actions-template="{ data }">
            <vs-button
              @click="yazdirRow(data.data)"
              color="success"
              icon="print"
              >{{ $t("etiketYazdirma.buttons.print") }}</vs-button
            >
          </template>
        </DxDataGrid>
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
import { Base64 } from "js-base64";
import axios from "axios";
import etiketYazdirmaMessages from "./etiketYazdirma.js";
export default {
  props: {
    makine: {
      type: Object,
    },
    veri: {
      type: Object,
    },
  },
  components: {
    DxDateBox,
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
    Base64,
    axios,
  },
  data() {
    return {
      // Form fields
      selectedDepo: null,
      urunKod: "",
      seriNo: "",

      // Data sources
      dataSource: new DataSource({
        store: new ArrayStore({
          data: [],
        }),
      }),
      depoOptions: [],
      selectedRows: [],

      // UI state
      loading: false,
    };
  },
  computed: {
    isFormValid() {
      return (
        this.selectedDepo ||
        (this.urunKod && this.urunKod.trim() !== "") ||
        (this.seriNo && this.seriNo.trim() !== "")
      );
    },
  },
  async created() {
    if (this.$i18n && etiketYazdirmaMessages) {
      Object.keys(etiketYazdirmaMessages).forEach((locale) => {
        this.$i18n.mergeLocaleMessage(locale, etiketYazdirmaMessages[locale]);
      });
    }
    await this.loadDepolar();
  },
  methods: {
    // Load warehouse options
    async loadDepolar() {
      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          {
            queryKey: "Uts2GetDepo",
          }
        );

        if (response.status === 200) {
          const data = JSON.parse(response.data.data.dataJson);
          this.depoOptions = data;
        }
      } catch (error) {
        this.$vs.notify({
          title: this.$t("etiketYazdirma.messages.errorTitle"),
          text: this.$t("etiketYazdirma.messages.warehouseLoadError", {
            message: error.message,
          }),
          color: "danger",
          position: "top-center",
        });
      }
    },

    // List data based on criteria
    async listele() {
      // Validate form before making request
      if (!this.isFormValid) {
        this.$vs.notify({
          title: this.$t("etiketYazdirma.messages.warningTitle"),
          text: this.$t("etiketYazdirma.messages.criteriaWarning"),
          color: "warning",
          position: "top-center",
        });
        return;
      }

      this.loading = true;

      try {
        const kriterler = {
          metin1: this.selectedDepo ? this.selectedDepo : "",
          metin2: this.urunKod ? this.urunKod.trim() : "",
          metin3: this.seriNo ? this.seriNo.trim() : "",
          queryKey: "Uts2EtiketYazdirmaList",
        };

        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        if (response.status === 200) {
          const satirlar = JSON.parse(response.data.data.dataJson);
          this.dataSource = new DataSource({
            store: new ArrayStore({
              data: satirlar,
            }),
          });
          this.selectedRows = []; // Clear selection
        }
      } catch (error) {
        this.$vs.notify({
          title: this.$t("etiketYazdirma.messages.errorTitle"),
          text: this.$t("etiketYazdirma.messages.listError", {
            message: error.message,
          }),
          color: "danger",
          position: "top-center",
        });
      } finally {
        this.loading = false;
      }
    },

    // Handle row selection
    onSelectionChanged(e) {
      this.selectedRows = e.selectedRowsData;
    },

    // Print label for specific row
    async yazdirRow(rowData) {
      try {
        this.$vs.loading();

        // Get label data for the document
        // Check if EVRAKNO is empty
        let evraklar = [];
        if (!rowData.EVRAKNO || rowData.EVRAKNO.trim() === "") {
          evraklar = await this.evrakEtiketBilgileri(rowData.SERINO, "STOK01");
        } else {
          evraklar = await this.evrakEtiketBilgileri(rowData.EVRAKNO, "STOK20");
        }

        if (evraklar.length > 0) {
          // Get label template
          const etiket = await this.etiketGetir(evraklar[0].FORM_KODU);

          if (etiket) {
            // Process labels
            const etiketler = await this.etiketleriDuzenle(etiket, evraklar);

            // Print labels
            await this.etiketYaz(etiketler);

            this.$vs.notify({
              title: this.$t("etiketYazdirma.messages.successTitle"),
              text: this.$t("etiketYazdirma.messages.printStarted"),
              color: "success",
              position: "top-center",
            });
          } else {
            this.$vs.notify({
              title: this.$t("etiketYazdirma.messages.errorTitle"),
              text: this.$t("etiketYazdirma.messages.labelTemplateNotFound"),
              color: "danger",
              position: "top-center",
            });
          }
        } else {
          this.$vs.notify({
            title: this.$t("etiketYazdirma.messages.warningTitle"),
            text: this.$t("etiketYazdirma.messages.noLabelToPrint"),
            color: "warning",
            position: "top-center",
          });
        }

        this.$vs.loading.close();
      } catch (error) {
        this.$vs.loading.close();
        this.$vs.notify({
          title: this.$t("etiketYazdirma.messages.errorTitle"),
          text: this.$t("etiketYazdirma.messages.printError", {
            message: error.message,
          }),
          color: "danger",
          position: "top-center",
        });
      }
    },

    // Get label information for document
    async evrakEtiketBilgileri(docno, stokTip) {
      if (!docno) return [];

      try {
        const printParams = {
          metin1: stokTip,
          metin2: docno,
          queryKey: "Uts4EtiketUret",
        };

        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          printParams
        );

        if (response.status === 200) {
          const satirlar = JSON.parse(response.data.data.dataJson);
          return satirlar;
        }
        return [];
      } catch (error) {
        this.$vs.notify({
          title: this.$t("etiketYazdirma.messages.errorTitle"),
          text:
            (error.response &&
              error.response.data &&
              error.response.data.Message) ||
            this.$t("etiketYazdirma.messages.documentLabelUnknownError"),
          color: "red",
          position: "top-center",
        });
        return [];
      }
    },

    // Get label template
    async etiketGetir(etiket) {
      try {
        const etiketResult = await this.$http.get(
          "v1/User/GetLabel?key=" + etiket
        );
        const ticket = etiketResult.data.data;

        if (ticket == null || ticket == undefined) {
          return null;
        }
        return ticket;
      } catch (error) {
        this.$vs.notify({
          title: this.$t("etiketYazdirma.messages.errorTitle"),
          text:
            (error.response &&
              error.response.data &&
              error.response.data.Message) ||
            this.$t("etiketYazdirma.messages.templateUnknownError"),
          color: "red",
          position: "top-center",
        });
        return null;
      }
    },

    // Process labels
    async etiketleriDuzenle(etiket, satirlar) {
      const sendModel = {
        zplList: [],
        name: satirlar[0].FORM_KODU || "MalzemeTanitimStandart",
      };

      for (var i = 0; i < satirlar.length; ++i) {
        const baskiSayisi = satirlar[i].BASKI_SAYISI || 1;

        for (var j = 0; j < baskiSayisi; ++j) {
          const data = {
            zpl: "",
            width: 100,
            height: 70,
          };

          const ticket = etiket;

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

          const zpl = this.etiketReplace(ticket, satirlar[i]);
          data.zpl = Base64.encode(zpl);
          sendModel.zplList.push(data);
        }
      }

      return sendModel;
    },

    // Print labels
    async etiketYaz(sendModel) {
      const sendList = [];
      let width = 0;
      let height = 0;

      for (var i = 0; i < sendModel.zplList.length; i++) {
        sendList.push(sendModel.zplList[i]);
        width = sendModel.zplList[i].width;
        height = sendModel.zplList[i].height;
      }

      let htmlticket = "";

      try {
        const response = await axios.post(
          "https://zplconvert.d7ksuper.com/zpl/generate/pnglist",
          sendList
        );
        const satirlar = response.data.fileUrls;
        const topluHtml = [];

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

        if (satirlar.length == topluHtml.length) {
          const disp_setting =
            "toolbar=no,location=no,directories=no,menubar=no,scrollbars=no,width=1300,height=1000";
          const myWindow = window.open("", "_blank", disp_setting);
          const htmlContent = `${topluHtml.join("")}`;

          myWindow.document.open();
          myWindow.document.write(htmlContent);
          myWindow.document.close();
          myWindow.focus();

          // Print without auto-close
          setTimeout(function () {
            myWindow.print();
          }, 1000);
        }
      } catch (error) {
        this.$vs.notify({
          title: this.$t("etiketYazdirma.messages.errorTitle"),
          text:
            (error.response && error.response.data) ||
            this.$t("etiketYazdirma.messages.printGeneralError"),
          color: "danger",
          position: "top-center",
        });
      }
    },

    // Label template replacement function
    etiketReplace(etiket, satir) {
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
    },

    // Clear page
    async clearPage() {
      this.selectedDepo = null;
      this.urunKod = "";
      this.seriNo = "";
      this.selectedRows = [];
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: [],
        }),
      });
    },
  },
};
</script>
<style></style>
