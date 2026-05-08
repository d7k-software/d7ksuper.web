<template>
  <div class="vx-row mt-1" style="height: 60vh; overflow: auto">
    <div class="vx-col w-full">
      <div class="vx-row mt-1">
        <div class="vx-col w-full lg:w-4/12">
          <small for="">{{ $t("isemriOlusturSrl.labels.partCode") }}</small>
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
              :placeholder="$t('isemriOlusturSrl.placeholders.barcode')"
              v-model="barcode"
              icon-no-border
              class="w-full"
              @keyup.enter="listele()"
            />
          </vx-input-group>
        </div>
        <div class="vx-col w-full lg:w-6/12"></div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button @click="temizle" class="w-full mt-6" color="danger">
            {{ $t("isemriOlusturSrl.buttons.clear") }}
          </vs-button>
        </div>
      </div>
      <div class="vx-row mt-1">
        <div class="vx-col w-full lg:w-4/12">
          <small for="">{{ $t("isemriOlusturSrl.labels.station") }}</small>
          <vs-select autocomplete class="w-full" v-model="tezgahSelected">
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.KOD + ' - ' + item.AD"
              v-for="(item, index) in tezgahlar"
            />
          </vs-select>
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <small for="">{{ $t("isemriOlusturSrl.labels.date") }}</small>
          <datepicker
            v-model="tarih"
            :language="languages.tr"
            :format="format"
            monday-first
          ></datepicker>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <small for="">{{ $t("isemriOlusturSrl.labels.shift") }}</small>
          <vs-select autocomplete class="w-full" v-model="vardiyaSelected">
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.KOD + ' - ' + item.AD"
              v-for="(item, index) in vardiyalar"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row mt-5">
        <div class="vx-col w-full lg:w-4/12">
          <small for="">{{ $t("isemriOlusturSrl.labels.productCode") }}</small>
          <vs-input
            v-model="selectedKod"
            style="color: red"
            disabled
            class="w-full"
          ></vs-input>
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <small for="">{{ $t("isemriOlusturSrl.labels.productName") }}</small>
          <vs-input
            v-model="selectedAd"
            style="color: red"
            disabled
            class="w-full"
          ></vs-input>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <small for="">{{ $t("isemriOlusturSrl.labels.quantity") }}</small>
          <vs-input
            v-model="miktar"
            type="number"
            style="color: red"
            class="w-full"
          ></vs-input>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button @click="makroSend" class="w-full mt-6" color="success">
            {{ $t("isemriOlusturSrl.buttons.createWorkOrder") }}
          </vs-button>
        </div>
      </div>

      <vs-popup
        :title="$t('isemriOlusturSrl.popup.productsTitle')"
        :active.sync="prodPopup"
      >
        <div class="vx-row mt-2 mb-6">
          <div class="vx-col w-full">
            <DxDataGrid
              :data-source="productSource"
              :show-borders="true"
              :remote-operations="false"
              :column-min-width="50"
              :show-row-lines="true"
              :word-wrap-enabled="false"
              :row-alternation-enabled="false"
              :allow-column-reordering="false"
              :allow-column-resizing="false"
              :column-auto-width="true"
              column-resizing-mode="widget"
              height="60vh"
            >
              <DxEditing
                :allow-updating="false"
                :allow-adding="false"
                mode="cell"
                :allow-deleting="false"
                :use-icons="true"
              />

              <DxPaging :enabled="true" />
              <DxPager
                :show-page-size-selector="true"
                :allowed-page-sizes="pageSizes"
                :show-info="true"
              />
              <DxExport :enabled="false" :allow-export-selected-data="false" />
              <DxColumnFixing :enabled="true" />
              <DxColumnChooser :enabled="false" />
              <DxGroupPanel :visible="false" />
              <DxHeaderFilter :visible="true" />
              <DxFilterRow :visible="true" />
              <DxFilterPanel :visible="true" />
              <DxGrouping :auto-expand-all="false" />

              <DxColumn
                :width="120"
                data-field="KOD"
                :caption="$t('isemriOlusturSrl.grid.code')"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                data-field="AD"
                :caption="$t('isemriOlusturSrl.grid.name')"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                :width="120"
                :fixed="true"
                :caption="$t('isemriOlusturSrl.grid.actions')"
                fixedPosition="right"
                cellTemplate="KartTemplate"
              ></DxColumn>

              <template #KartTemplate="{ data }">
                <div class="flex flex-wrap">
                  <vs-button
                    class="w-full"
                    style="padding: 2px"
                    size="sm"
                    color="danger"
                    @click="selectRow(data.data)"
                    >{{ $t("isemriOlusturSrl.buttons.select") }}
                  </vs-button>
                </div>
              </template>
            </DxDataGrid>
          </div>
        </div>
      </vs-popup>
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
import vSelect from "vue-select";
import DxDateBox from "devextreme-vue/date-box";
import * as lang from "vuejs-datepicker/src/locale";
import Datepicker from "vuejs-datepicker";
import isemriOlusturSrlMessages from "@/views/Languages/IsemriOlusturSrl.js";
export default {
  props: {
    makine: {
      type: Object,
    },
    mps: {
      type: Object,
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
      format: "dd/MM/yyyy",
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
      miktar: 0,
      barcode: "",
      tezgahSelected: null,
      vardiyaSelected: null,
      tarih: new Date(),
      prodPopup: false,
      tezgahlar: [],
      vardiyalar: [],
    };
  },
  created() {
    if (this.$i18n && isemriOlusturSrlMessages) {
      Object.keys(isemriOlusturSrlMessages).forEach((locale) => {
        this.$i18n.mergeLocaleMessage(locale, isemriOlusturSrlMessages[locale]);
      });
    }
    if (this.mps != null) {
      this.selectedKod = this.mps.KOD.trim();
      this.selectedAd = this.mps.AD;
      this.bomGetir();
    }
    this.TezgahListesiGetir();
    this.VardiyaListesiGetir();
  },
  computed: {},
  watch: {},
  methods: {
    async TezgahListesiGetir() {
      this.$vs.loading();

      this.kriterler1 = {
        queryKey: "TezgahListesiGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.tezgahlar = satirlar;
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("tezgahPlanlama.messages.errorTitle"),
            text:
              (error.response &&
                error.response.data &&
                error.response.data.Message) ||
              this.$t("tezgahPlanlama.messages.apiGeneralError"),
            color: "red",
            position: "top-center",
          });
        });
    },
    async VardiyaListesiGetir() {
      this.$vs.loading();

      this.kriterler1 = {
        queryKey: "Uts2VardiyaList",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.vardiyalar = satirlar;
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("tezgahPlanlama.messages.errorTitle"),
            text:
              (error.response &&
                error.response.data &&
                error.response.data.Message) ||
              this.$t("tezgahPlanlama.messages.apiGeneralError"),
            color: "red",
            position: "top-center",
          });
        });
    },
    async temizle() {
      this.miktar = 0;
      this.selectedKod = "";
      this.selectedAd = "";
      this.tezgahSelected = null;
      this.vardiyaSelected = null;
      this.tarih = new Date();
    },
    async makroSend() {
      if (this.miktar == 0 || this.miktar == "" || this.miktar == null) {
        this.$vs.notify({
          title: this.$t("isemriOlusturSrl.messages.errorTitle"),
          text: this.$t("isemriOlusturSrl.messages.quantityInvalid"),
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (
        this.selectedKod == 0 ||
        this.selectedKod == "" ||
        this.selectedKod == null
      ) {
        this.$vs.notify({
          title: this.$t("isemriOlusturSrl.messages.errorTitle"),
          text: this.$t("isemriOlusturSrl.messages.codeRequired"),
          color: "danger",
          position: "top-center",
        });
        return;
      }
      // tezgah ve vardiya seçimi boş olamaz
      if (
        this.tezgahSelected == null ||
        this.tezgahSelected == "" ||
        this.tezgahSelected == null
      ) {
        this.$vs.notify({
          title: this.$t("isemriOlusturSrl.messages.errorTitle"),
          text: this.$t("isemriOlusturSrl.messages.stationRequired"),
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (
        this.vardiyaSelected == null ||
        this.vardiyaSelected == "" ||
        this.vardiyaSelected == null
      ) {
        this.$vs.notify({
          title: this.$t("isemriOlusturSrl.messages.errorTitle"),
          text: this.$t("isemriOlusturSrl.messages.shiftRequired"),
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.tarih == null || this.tarih == "" || this.tarih == null) {
        this.$vs.notify({
          title: this.$t("isemriOlusturSrl.messages.errorTitle"),
          text: this.$t("isemriOlusturSrl.messages.dateRequired"),
          color: "danger",
          position: "top-center",
        });
        return;
      }

      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: this.$t("isemriOlusturSrl.dialogs.confirmTitle"),
        text: this.$t("isemriOlusturSrl.dialogs.confirmText"),
        acceptText: this.$t("isemriOlusturSrl.dialogs.acceptText"),
        cancelText: this.$t("isemriOlusturSrl.dialogs.cancelText"),
        accept: async () => {
          this.popupDetail = false;
          var jsonmodel = {
            MIKTAR: this.miktar,
            KOD: this.selectedKod,
          };
          this.$vs.loading();
          var reqItems = [];
          var reqItem = {
            PartCode: this.selectedKod,
            Quantity: this.miktar,
            Shift: this.vardiyaSelected,
            WorkStation: this.tezgahSelected,
            Date: moment(this.tarih).format("YYYY/MM/DD"),
          };
          reqItems.push(reqItem);

          var language = localStorage.getItem("locale");
          var jsonList = {
            List: reqItems,
          };

          this.kriterler1 = {
            metin1: JSON.stringify(jsonList),
            metin2: language || "tr",
            queryKey: "IsemriOlusturSrl",
          };
          this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then(async (response) => {
              this.$vs.loading.close();
              if (response.status == 200) {
                var satirlar = JSON.parse(response.data.data.dataJson);
                if (satirlar.length > 0) {
                  var satir = satirlar[0];

                  if (satir.Result == 1) {
                    this.$vs.notify({
                      title: this.$t("isemriOlusturSrl.messages.successTitle"),
                      text: this.$t("isemriOlusturSrl.messages.jobCreateSuccess"),
                      color: "success",
                      position: "top-center",
                    });
                    this.temizle();
                  } else {
                    this.$vs.notify({
                      title: this.$t("isemriOlusturSrl.messages.errorTitle"),
                      text: satir.ErrorMessage,
                      color: "danger",
                      position: "top-center",
                    });
                  }
                }
              }
            })
            .catch((error) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: this.$t("isemriOlusturSrl.messages.errorTitle"),
                text:
                  (error.response &&
                    error.response.data &&
                    error.response.data.Message) ||
                  this.$t("isemriOlusturSrl.messages.apiGeneralError"),
                color: "danger",
                position: "top-center",
              });
            });
        },
      });
    },
    async selectRow(satir) {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });

      this.selectedKod = satir.KOD;
      this.selectedAd = satir.AD;
      this.prodPopup = false;
    },
    async listele() {
      this.selectedAd = "";
      this.selectedKod = "";
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.barcode.toUpperCase(),
        queryKey: "Uts2BomKodBul",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.productSource = new DataSource({
              store: new ArrayStore({
                data: satirlar,
              }),
            });
            this.productSource.reload();
            this.prodPopup = true;
            this.barcode = "";
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("isemriOlusturSrl.messages.errorTitle"),
            text:
              (error.response &&
                error.response.data &&
                error.response.data.Message) ||
              this.$t("isemriOlusturSrl.messages.apiGeneralError"),
            color: "danger",
            position: "top-center",
          });
        });
    },
    async bomGetir() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.selectedKod,
        queryKey: "Uts2BomListele",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            if (satirlar.length > 0) {
              this.dataSource = new DataSource({
                store: new ArrayStore({
                  data: satirlar,
                }),
              });
            }
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("isemriOlusturSrl.messages.errorTitle"),
            text:
              (error.response &&
                error.response.data &&
                error.response.data.Message) ||
              this.$t("isemriOlusturSrl.messages.apiGeneralError"),
            color: "danger",
            position: "top-center",
          });
        });
    },
  },
};
</script>
