<template>
  <div class="vx-row mt-1">
    <div class="vx-col w-full lg:w-8/12">
      <div class="vx-row mt-1">
        <div class="vx-col w-full lg:w-8/12">
          <small for="">{{ $t("redBildirimi.labels.scanBarcode") }}</small>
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
              :placeholder="$t('redBildirimi.labels.barcodePlaceholder')"
              v-model="barcode"
              icon-no-border
              class="w-full"
              @keyup.enter="listele()"
            />
          </vx-input-group>
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col w-full lg:w-8/12">
          <small for="">{{ $t("redBildirimi.labels.productCode") }}</small>
          <vs-input
            v-model="selectedKod"
            style="color: red"
            disabled
            class="w-full"
          ></vs-input>
        </div>
      </div>
      <div class="vx-row mt-1">
        <div class="vx-col w-full lg:w-8/12">
          <small for="">{{ $t("redBildirimi.labels.productName") }}</small>
          <vs-input
            v-model="selectedAd"
            style="color: red"
            disabled
            class="w-full"
          ></vs-input>
        </div>
      </div>
      <div class="vx-row mt-1">
        <div class="vx-col w-full lg:w-8/12">
          <small for="">{{ $t("redBildirimi.labels.stockQuantity") }}</small>
          <vs-input
            v-model="selectedDepoMik"
            style="color: red"
            type="number"
            disabled
            class="w-full"
          ></vs-input>
        </div>
      </div>

      <div class="vx-row mt-3">
        <div class="vx-col w-full lg:w-8/12">
          <vs-button class="w-full" color="dark" @click="hataKodlariGetir()">
            {{ $t("redBildirimi.labels.selectErrorCode") }}
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-4/12" v-if="selectedHatakod">
          <label for="">
            <b> {{ $t("redBildirimi.labels.errorCodeLabel") }} </b
            >{{ selectedHatakod.KOD }}
          </label>
          <br />
          <label for="">
            <b> {{ $t("redBildirimi.labels.errorNameLabel") }} </b
            >{{ selectedHatakod.AD }}
          </label>
        </div>
      </div>
      <div class="vx-row mt-4">
        <div class="vx-col w-full lg:w-8/12">
          <small for="">{{ $t("redBildirimi.labels.machineSelect") }}</small>
          <vs-select autocomplete class="w-full" v-model="selectedTezgah">
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.KOD + ' - ' + item.AD"
              v-for="(item, index) in tezgahlar"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row mt-1">
        <div class="vx-col w-full lg:w-8/12">
          <small for="">{{ $t("redBildirimi.labels.operatorSelect") }}</small>
          <vs-select autocomplete class="w-full" v-model="selectedOperator">
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.KOD + ' - ' + item.AD"
              v-for="(item, index) in operatorler"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row mt-1">
        <div class="vx-col w-full lg:w-8/12">
          <small for="">{{ $t("redBildirimi.labels.scrapQuantity") }}</small>
          <vs-input
            v-model="retMiktar"
            style="color: red"
            type="number"
            class="w-full"
          ></vs-input>
        </div>
      </div>

      <div class="vx-row mt-1"></div>
    </div>
    <div class="vx-col w-full lg:w-3/12">
      <div class="vx-row mt-1">
        <div class="vx-col w-full">
          <vs-button
            class="w-full"
            color="success"
            @click="kaydet()"
            style="height: 80px"
          >
            {{ $t("redBildirimi.buttons.save") }}
          </vs-button>
        </div>
      </div>
      <div class="vx-row mt-5">
        <div class="vx-col w-full">
          <vs-button
            class="w-full"
            color="danger"
            @click="clearPage()"
            style="height: 80px"
          >
            {{ $t("redBildirimi.buttons.clear") }}
          </vs-button>
        </div>
      </div>
    </div>

    <vs-popup :title="$t('redBildirimi.popups.groupTypesTitle')" :active.sync="turlerPopup">
      <div class="vx-row">
        <div
          class="vx-col w-full lg:w-4/12 mt-2 mb-2"
          v-for="tur in grupTurleri"
        >
          <vs-button class="w-full" color="danger" @click="hataKoduAc(tur)">
            {{ tur.KOD }}
          </vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup :title="$t('redBildirimi.popups.errorTypesTitle')" :active.sync="prodPopup">
      <div class="vx-row">
        <div class="vx-col w-full lg:w-4/12 mt-3 mb-3" v-for="tur in hatalar">
          <vs-button class="w-full" color="warning" @click="hataSec(tur)">
            {{ tur.KOD }} - {{ tur.AD }}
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
import vSelect from "vue-select";
import DxDateBox from "devextreme-vue/date-box";
import redBildirimiMessages from "./redBildirimi.js";
export default {
  components: {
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
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      productSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),

      pageSizes: [10, 20, 40, 50],
      selectedKod: "",
      selectedAd: "",
      selectedDepoMik: 0,
      selectedSeri: "",
      barcode: "",
      selectedTezgah: null,
      selectedOperator: null,
      retMiktar: 0,
      tezgahlar: [],
      operatorler: [],
      grupTurleri: [],
      hatalar: [],
      turlerPopup: false,
      prodPopup: false,
      selectedHatakod: null,
    };
  },
  created() {
    if (this.$i18n && redBildirimiMessages) {
      Object.keys(redBildirimiMessages).forEach((locale) => {
        this.$i18n.mergeLocaleMessage(locale, redBildirimiMessages[locale]);
      });
    }
    this.tezgahSearch();
    this.operatorSearch();

    this.selectedKod = "";
    this.selectedAd = "";
    this.selectedDepoMik = 0;
    this.selectedSeri = "";
    this.barcode = "";
    this.selectedTezgah = null;
    this.selectedOperator = null;
    this.selectedHatakod = null;
    this.retMiktar = 0;
  },
  computed: {},
  watch: {},
  methods: {
    //Uts2PlakaBolPlakaList
    //Uts2PlakaBolStok01Getir
    async listele() {
      this.selectedAd = "";
      this.selectedKod = "";
      this.selectedDepoMik = 0;
      this.selectedSeri = "";

      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.barcode.toUpperCase(),
        queryKey: "Uts2RetBldStok01Getir",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            if (satirlar.length > 0) {
              var satir = satirlar[0];
              this.selectedAd = satir.AD;
              this.selectedKod = satir.KOD;
              this.selectedDepo = satir.DEPO;
              this.selectedDepoMik = satir.MIKTAR;
              this.selectedSeri = satir.SERINO;
            } else {
              this.$vs.notify({
                title: this.$t("redBildirimi.messages.warningTitle"),
                text: this.$t("redBildirimi.messages.barcodeNotFound"),
                color: "warning",
                position: "top-center",
              });
            }
            this.barcode = "";
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("redBildirimi.messages.errorTitle"),
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async hataSec(row) {
      this.selectedHatakod = row;
      this.prodPopup = false;
    },
    async hataKoduAc(satir) {
      this.turlerPopup = false;

      this.kriterler1 = {
        metin1: satir.KOD,
        queryKey: "Uts2RetBldHataList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.hatalar = JSON.parse(res.data.data.dataJson);
          this.prodPopup = true;
        });
    },
    async hataKodlariGetir() {
      this.kriterler1 = {
        queryKey: "Uts2RetBldHataGrupList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.grupTurleri = JSON.parse(res.data.data.dataJson);
          this.turlerPopup = true;
        });
    },
    async kaydet() {
      if (!this.selectedTezgah) {
        this.$vs.notify({
          title: this.$t("redBildirimi.messages.errorTitle"),
          text: this.$t("redBildirimi.messages.machineRequired"),
          color: "danger",
          position: "top-center",
          time: 4000,
        });
        return;
      }

      if (!this.selectedSeri) {
        this.$vs.notify({
          title: this.$t("redBildirimi.messages.errorTitle"),
          text: this.$t("redBildirimi.messages.serialRequired"),
          color: "danger",
          position: "top-center",
          time: 4000,
        });
        return;
      }

      if (this.retMiktar == null || this.retMiktar <= 0) {
        this.$vs.notify({
          title: this.$t("redBildirimi.messages.errorTitle"),
          text: this.$t("redBildirimi.messages.quantityRequired"),
          color: "danger",
          position: "top-center",
          time: 4000,
        });
        return;
      }

      if (
        this.retMiktar > 0 &&
        (!this.selectedHatakod || !this.selectedHatakod.KOD)
      ) {
        this.$vs.notify({
          title: this.$t("redBildirimi.messages.errorTitle"),
          text: this.$t("redBildirimi.messages.errorCodeRequired"),
          color: "danger",
          position: "top-center",
          time: 4000,
        });
        return;
      }

      if (!this.selectedOperator) {
        this.$vs.notify({
          title: this.$t("redBildirimi.messages.errorTitle"),
          text: this.$t("redBildirimi.messages.operatorRequired"),
          color: "danger",
          position: "top-center",
          time: 4000,
        });
        return;
      }

      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: this.$t("redBildirimi.dialogs.confirmTitle"),
        text: this.$t("redBildirimi.dialogs.confirmText"),
        acceptText: this.$t("redBildirimi.dialogs.confirmAccept"),
        cancelText: this.$t("redBildirimi.dialogs.confirmCancel"),
        accept: async () => {
          this.$vs.loading();
          var jsonmodel = {
            TEZGAH: this.selectedTezgah,
            SERINO: this.selectedSeri,
            MIKTAR: parseInt(this.retMiktar),
            HATAKOD: this.selectedHatakod.KOD,
            OPERATOR: this.selectedOperator,
          };

          console.log(jsonmodel);

          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "PLS-082",
            JsonParams: jsonconvert,
            MacroKey: "Uts2RetBildir",
          };
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              this.$vs.loading.close();
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.notify({
                  title: this.$t("redBildirimi.messages.successTitle"),
                  text: this.$t("redBildirimi.messages.operationSuccess"),
                  color: "success",
                  position: "top-center",
                });
                this.clearPage();
                // this.$emit("some-event");
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: this.$t("redBildirimi.messages.errorTitle"),
                  text:
                    this.$t("redBildirimi.messages.operationError") +
                    response.message,
                  color: "danger",
                  position: "top-center",
                  time: 6000,
                });
                return;
              }
            })
            .catch((response) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: this.$t("redBildirimi.messages.errorTitle"),
                text:
                  this.$t("redBildirimi.messages.operationErrorShort") +
                  response.message,
                color: "danger",
                position: "top-center",
              });
            });
        },
      });
    },
    async tezgahSearch() {
      this.kriterler1 = {
        queryKey: "Uts2TumTezgahList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.tezgahlar = JSON.parse(res.data.data.dataJson);
        });
    },
    async operatorSearch() {
      this.kriterler1 = {
        queryKey: "Uts2OprtList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.operatorler = JSON.parse(res.data.data.dataJson);
        });
    },
    async clearPage() {
      this.selectedKod = "";
      this.selectedAd = "";
      this.selectedSeri = "";
      this.barcode = "";
      this.selectedTezgah = null;
      this.selectedOperator = null;
      this.retMiktar = 0;
      this.selectedDepoMik = 0;
      this.grupTurleri = [];
      this.hatalar = [];
      this.selectedHatakod = null;
    },
  },
};
</script>
<style></style>
