<template>
  <div class="vx-row" style="min-height: 50vh; background: #c8d2e0">
    <div class="vx-col w-full">
      <div class="vx-row justify-center items-center">
        <div
          class="vx-col w-full md:w-6/12 lg:w-4/12 mt-6"
          style="
            background: #c8d2e0;
            border-radius: 10px;
            box-shadow: 0 2px 8px #0002;
            padding: 32px 40px;
          "
        >
          <div class="vx-row">
            <div class="vx-col w-full">
              <div class="text-center mb-6">
                <span
                  style="
                    font-size: 2rem;
                    color: #ef2525;
                    font-weight: bold;
                    letter-spacing: 2px;
                  "
                >
                  {{ $t("kucukEtiket.title") }}
                </span>
              </div>
              <div>
                <div class="vx-row mb-2">
                  <div class="vx-col w-5/12 text-right font-semibold pr-2">
                    {{ $t("kucukEtiket.labels.customerCode") }}
                  </div>
                  <div class="vx-col w-7/12 text-left pl-2">
                    <b>{{ veri.MKOD }}</b>
                  </div>
                </div>
                <div class="vx-row mb-2">
                  <div class="vx-col w-5/12 text-right font-semibold pr-2">
                    {{ $t("kucukEtiket.labels.code") }}
                  </div>
                  <div class="vx-col w-7/12 text-left pl-2">
                    <b>{{ veri.KOD }}</b>
                  </div>
                </div>
                <div class="vx-row mb-2">
                  <div class="vx-col w-5/12 text-right font-semibold pr-2">
                    {{ $t("kucukEtiket.labels.trackingNo") }}
                  </div>
                  <div class="vx-col w-7/12 text-left pl-2">
                    <b>{{ veri.IZNO }}</b>
                  </div>
                </div>
                <div class="vx-row mb-4">
                  <div class="vx-col w-5/12 text-right font-semibold pr-2 mt-2">
                    {{ $t("kucukEtiket.labels.shipmentDate") }}
                  </div>
                  <div class="vx-col w-7/12 text-left pl-2">
                    <datepicker
                      v-model="form.SEVKTARIHI"
                      :language="languages.tr"
                      :format="format"
                      monday-first
                    ></datepicker>
                  </div>
                </div>
                <div class="vx-row mb-4">
                  <div class="vx-col w-5/12 text-right font-semibold pr-2 mt-2">
                    {{ $t("kucukEtiket.labels.revNo") }}
                  </div>
                  <div class="vx-col w-7/12 text-left pl-2">
                    <vs-input v-model="form.REV" class="w-full" />
                  </div>
                </div>
                <div class="vx-row mb-4">
                  <div class="vx-col w-5/12 text-right font-semibold pr-2 mt-2">
                    {{ $t("kucukEtiket.labels.company") }}
                  </div>
                  <div class="vx-col w-7/12 text-left pl-2">
                    <vs-select
                      class="w-full"
                      autocomplete
                      v-model="form.FIRMA"
                      :options="firmalar"
                    >
                      <vs-select-item
                        :key="index"
                        :value="item.KOD"
                        :text="item.KOD"
                        v-for="(item, index) in firmalar"
                      />
                    </vs-select>
                  </div>
                </div>
                <div class="vx-row mb-4">
                  <div class="vx-col w-5/12 text-right font-semibold pr-2 mt-2">
                    {{ $t("kucukEtiket.labels.quantity") }}
                  </div>
                  <div class="vx-col w-7/12 text-left pl-2">
                    <vs-input
                      v-model="form.ADET"
                      class="w-full"
                      type="number"
                    />
                  </div>
                </div>
                <div class="vx-row mb-4">
                  <div class="vx-col w-5/12 text-right font-semibold pr-2 mt-2">
                    {{ $t("kucukEtiket.labels.labelCount") }}
                  </div>
                  <div class="vx-col w-7/12 text-left pl-2">
                    <vs-input
                      v-model="form.ETIKETSAYISI"
                      class="w-full"
                      type="number"
                    />
                  </div>
                </div>
                <div class="vx-row mb-4">
                  <div class="vx-col w-5/12 text-right font-semibold pr-2 mt-2">
                    {{ $t("kucukEtiket.labels.note") }}
                  </div>
                  <div class="vx-col w-7/12 text-left pl-2">
                    <vs-select
                      class="w-full"
                      autocomplete
                      v-model="form.NOT"
                      :options="notlar"
                    >
                      <vs-select-item
                        :key="index"
                        :value="item.KOD"
                        :text="item.KOD"
                        v-for="(item, index) in notlar"
                      />
                    </vs-select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="vx-row justify-center items-center mt-5">
        <div class="vx-col w-full md:w-6/12 lg:w-4/12">
          <vs-button
            color="primary"
            class="w-full"
            size="large"
            style="
              background: #38587e !important;
              color: #fff;
              font-size: 1.2rem;
            "
            @click="etiketAl"
          >
            {{ $t("kucukEtiket.buttons.getLabel") }}
          </vs-button>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
function etiketReplace(etiket, satir) {
  // Burada etiket.labelData veya etiketin içindeki template stringi alınacak
  let template = etiket.labelData + ""; // veya istediğin property

  // Aynı şekilde AD bölme
  let urunAd1 = satir.AD ? satir.AD.substring(0, 30) : "";
  let urunAd2 = satir.AD && satir.AD.length > 30 ? satir.AD.substring(30) : "";
  const replaceMap = {
    "@Musteri": satir.MKOD != null ? satir.MKOD : "",
    "@REV": satir.ZGS != null ? satir.ZGS : "",
    "@IzNo": satir.IZNO != null ? satir.IZNO : "",
    "@NotTarih": satir.NOTTARIH != null ? satir.NOTTARIH : "",
    "@FRMTARIH":
      satir.TARIH != null ? moment(satir.TARIH).format("DDMMYYYY") : "",
    "@QMiktar": satir.SF_MIKTAR != null ? satir.SF_MIKTAR : "",
    "@ParcaKod": satir.MKOD != null ? satir.MKOD : "",
    "@ParcaAdi": satir.AD != null ? satir.AD : "",
  };
  console.log(replaceMap);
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
import kucukEtiketMessages from "./kucukEtiket.js";
export default {
  props: {
    makine: {
      type: Object,
      required: true,
    },
    mps: {
      type: Object,
      required: true,
    },
    veri: {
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
      firmalar: [],
      notlar: [],
      format: "dd/MM/yyyy",
      form: {
        SEVKTARIHI: moment(new Date()).format("DD/MM/YYYY"),
        REV: "",
        FIRMA: null,
        ADET: 0,
        ETIKETSAYISI: 1,
        NOT: null,
      },
    };
  },
  created() {
    if (this.$i18n && kucukEtiketMessages) {
      Object.keys(kucukEtiketMessages).forEach((locale) => {
        this.$i18n.mergeLocaleMessage(locale, kucukEtiketMessages[locale]);
      });
    }
    this.firmaListesiGetir();
    this.notListesiGetir();
  },

  methods: {
    async firmaListesiGetir() {
      //Ust2UrtFirmaList
      this.kriterler1 = {
        queryKey: "Ust2UrtFirmaList",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.firmalar = satirlar;
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("kucukEtiket.messages.errorTitle"),
            text:
              (error.response &&
                error.response.data &&
                error.response.data.Message) ||
              this.$t("kucukEtiket.messages.companyListError"),
            color: "red",
            position: "top-center",
          });
        });
    },
    async notListesiGetir() {
      this.kriterler1 = {
        queryKey: "Ust2KucukEtkNotList",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.notlar = satirlar;
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("kucukEtiket.messages.errorTitle"),
            text:
              (error.response &&
                error.response.data &&
                error.response.data.Message) ||
              this.$t("kucukEtiket.messages.noteListError"),
            color: "red",
            position: "top-center",
          });
        });
    },
    async etiketAl() {
      if (this.form.ETIKETSAYISI == 0 || this.form.ETIKETSAYISI == null) {
        this.form.ETIKETSAYISI = 1;
      }
      if (this.form.NOT == "" || this.form.NOT == null) {
        this.$vs.notify({
          title: this.$t("kucukEtiket.messages.errorTitle"),
          text: this.$t("kucukEtiket.messages.noteRequired"),
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.form.SEVKTARIHI == "" || this.form.SEVKTARIHI == null) {
        this.$vs.notify({
          title: this.$t("kucukEtiket.messages.errorTitle"),
          text: this.$t("kucukEtiket.messages.dateRequired"),
          color: "danger",
          position: "top-center",
        });
        return;
      }

      if (this.form.FIRMA == "SNOEKS") {
        if (this.form.ADET == "" || this.form.ADET == null) {
          this.$vs.notify({
            title: this.$t("kucukEtiket.messages.warningTitle"),
            text: this.$t("kucukEtiket.messages.quantityRequired"),
            color: "warning",
            position: "top-center",
          });
          return;
        }
        var etiket = await this.etiketGetir("SnoeksKucukEtiket");
        var etiketler = await this.etiketDuzenleSnoeks(etiket);
        await this.etiketYaz(etiketler);
      } else {
        var etiket = await this.etiketGetir("KucukEtiket");
        var etiketler = await this.etiketDuzenle(etiket);
        await this.etiketYaz(etiketler);
      }
    },
    async etiketDuzenle(etiket) {
      var sendModel = {
        zplList: [],
        name: "KucukEtiket",
      };
      // Burada etiket verisi örüyorum....
      var etiketicerik = {
        MKOD: this.veri.MKOD || "",
        ZGS: this.form.REV || "",
        IZNO: this.veri.IZNO || "",
        NOTTARIH: (this.form.NOT || "") + " " + (this.form.SEVKTARIHI || ""),
      };

      for (var i = 0; i < this.form.ETIKETSAYISI; ++i) {
        const data = {
          zpl: "",
          width: 100,
          height: 40,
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
        }
        const zpl = etiketReplace(ticket, etiketicerik);
        data.zpl = Base64.encode(zpl);
        sendModel.zplList.push(data);
      }

      return sendModel;
    },
    async etiketDuzenleSnoeks(etiket) {
      var sendModel = {
        zplList: [],
        name: "KucukEtiket",
      };
      // Burada etiket verisi örüyorum....
      var etiketicerik = {
        MKOD: this.veri.MKOD || "",
        ZGS: this.veri.ZGS || "",
        IZNO: this.veri.IZNO || "",
        NOTTARIH: (this.form.NOT || "") + " " + (this.form.SEVKTARIHI || ""),
        TARIH: this.form.SEVKTARIHI || "",
        SF_MIKTAR: this.form.ADET || "",
        KOD: this.veri.KOD || "",
        AD: this.veri.AD || "",
      };

      for (var i = 0; i < this.form.ETIKETSAYISI; ++i) {
        const data = {
          zpl: "",
          width: 100,
          height: 40,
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
        }
        const zpl = etiketReplace(ticket, etiketicerik);
        data.zpl = Base64.encode(zpl);
        sendModel.zplList.push(data);
      }

      return sendModel;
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
          title: this.$t("kucukEtiket.messages.errorTitle"),
          text:
            (error.response &&
              error.response.data &&
              error.response.data.Message) ||
            this.$t("kucukEtiket.messages.labelTemplateError"),
          color: "red",
          position: "top-center",
        });
        return null;
      } finally {
        this.$vs.loading.close(); // Loading kapat
      }
    },
    async etiketYaz(sendModel) {
      this.$vs.loading({ type: "square" }); // Loading başlat
      axios
        .post("https://zplconvert.d7ksuper.com/zpl/generate/pdf", sendModel)
        .then((response) => {
          this.$vs.loading.close();

          window.open(response.data.fileUrl, "_blank");
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("kucukEtiket.messages.errorTitle"),
            text: this.$t("kucukEtiket.messages.printError"),
            color: "danger",
            position: "top-center",
          });
        });
    },
  },
};
</script>
