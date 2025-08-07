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
                  KÜÇÜK ETİKET YAZDIRMA
                </span>
              </div>
              <div>
                <div class="vx-row mb-2">
                  <div class="vx-col w-5/12 text-right font-semibold pr-2">
                    Müş. Kodu:
                  </div>
                  <div class="vx-col w-7/12 text-left pl-2">
                    <b>{{ veri.MKOD }}</b>
                  </div>
                </div>
                <div class="vx-row mb-2">
                  <div class="vx-col w-5/12 text-right font-semibold pr-2">
                    Kod:
                  </div>
                  <div class="vx-col w-7/12 text-left pl-2">
                    <b>{{ veri.KOD }}</b>
                  </div>
                </div>
                <div class="vx-row mb-2">
                  <div class="vx-col w-5/12 text-right font-semibold pr-2">
                    İzl. No:
                  </div>
                  <div class="vx-col w-7/12 text-left pl-2">
                    <b>{{ veri.IZNO }}</b>
                  </div>
                </div>
                <div class="vx-row mb-4">
                  <div class="vx-col w-5/12 text-right font-semibold pr-2 mt-2">
                    Sevk Tarihi:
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
                    ZGS/Rev No:
                  </div>
                  <div class="vx-col w-7/12 text-left pl-2">
                    <vs-input
                      v-model="form.REV"
                      class="w-full"
                      :value="veri.ZGS"
                    />
                  </div>
                </div>
                <div class="vx-row mb-4">
                  <div class="vx-col w-5/12 text-right font-semibold pr-2 mt-2">
                    Firma:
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
                    Adet:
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
                    Etiket Sayısı:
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
                    NOT:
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
            ETİKET AL
          </vs-button>
        </div>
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
import vSelect from "vue-select";
import "vue-select/dist/vue-select.css";
import * as lang from "vuejs-datepicker/src/locale";
import Datepicker from "vuejs-datepicker";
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
    console.log(this.makine);
    console.log(this.mps);
    console.log(this.veri);
    console.log(this.form);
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
            title: "Hata",
            text: error.response.data.Message,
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
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    async etiketAl() {
      console.log(this.form);
      console.log(this.veri);
      var etiket = await this.etiketGetir("KucukEtiket");
      console.log(etiket);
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
          title: "Hata",
          text: error.response.data.Message || "Bilinmeyen hata oluştu.",
          color: "red",
          position: "top-center",
        });
        return null;
      } finally {
        this.$vs.loading.close(); // Loading kapat
      }
    },
  },
};
</script>
