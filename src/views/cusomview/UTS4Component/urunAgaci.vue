<template>
  <div class="vx-row mt-1">
    <div class="vx-col w-full">
      <div class="vx-row mt-1">
        <div class="vx-col w-full lg:w-4/12">
          <small for="">{{ $t("urunAgaci.labels.productCode") }}</small>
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
              :placeholder="$t('urunAgaci.labels.barcodePlaceholder')"
              v-model="barcode"
              icon-no-border
              class="w-full"
              @keyup.enter="listele()"
            />
          </vx-input-group>
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <small for="">{{ $t("urunAgaci.labels.productCode") }}</small>
          <vs-input
            v-model="selectedKod"
            style="color: red"
            disabled
            class="w-full"
          ></vs-input>
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <small for="">{{ $t("urunAgaci.labels.productName") }}</small>
          <vs-input
            v-model="selectedAd"
            style="color: red"
            disabled
            class="w-full"
          ></vs-input>
        </div>
      </div>
      <div class="vx-row mt-1">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="dataSource"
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
            <DxHeaderFilter :visible="false" />
            <DxFilterRow :visible="false" />
            <DxFilterPanel :visible="false" />
            <DxGrouping :auto-expand-all="false" />

            <DxColumn
              :width="90"
              data-field="SIRANO"
              :caption="$t('urunAgaci.gridMain.rowNo')"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              :width="140"
              data-field="OPERASYON"
              :caption="$t('urunAgaci.gridMain.operation')"
              :allow-editing="false"
              :visible="true"
            />

            <DxColumn
              :width="90"
              data-field="INPUTTYPE"
              :caption="$t('urunAgaci.gridMain.type')"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              :width="120"
              data-field="ASAMA"
              :caption="$t('urunAgaci.gridMain.stage')"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              :width="120"
              data-field="KOD"
              :caption="$t('urunAgaci.gridMain.code')"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="AD"
              :caption="$t('urunAgaci.gridMain.name')"
              :allow-editing="false"
              :visible="true"
            />

            <DxColumn
              data-field="KALIPKODU"
              :caption="$t('urunAgaci.gridMain.moldCode')"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              :width="120"
              data-field="KALITE_NO"
              :caption="$t('urunAgaci.gridMain.qualityNo')"
              :allow-editing="false"
              :visible="true"
            />

            <DxColumn
              :width="120"
              data-field="SURE"
              :caption="$t('urunAgaci.gridMain.time')"
              data-type="number"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="BR"
              :caption="$t('urunAgaci.gridMain.unit')"
              :allow-editing="false"
              :visible="true"
            />
          </DxDataGrid>
        </div>
      </div>
      <vs-popup :title="$t('urunAgaci.popup.titleProducts')" :active.sync="prodPopup">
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
                :caption="$t('urunAgaci.popupGrid.code')"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                data-field="AD"
                :caption="$t('urunAgaci.popupGrid.name')"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                :width="120"
                :fixed="true"
                :caption="$t('urunAgaci.popupGrid.actions')"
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
                    >{{ $t("urunAgaci.popupGrid.select") }}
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
import urunAgaciMessages from "./urunAgaci.js";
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
      barcode: "",
      prodPopup: false,
    };
  },
  created() {
    if (this.$i18n && urunAgaciMessages) {
      Object.keys(urunAgaciMessages).forEach((locale) => {
        this.$i18n.mergeLocaleMessage(locale, urunAgaciMessages[locale]);
      });
    }
    if (this.mps != null) {
      this.selectedKod = this.mps.KOD.trim();
      this.selectedAd = this.mps.AD;
      this.bomGetir();
    }
  },
  computed: {},
  watch: {},
  methods: {
    //Uts2BomListele
    //Uts2BomKodBul
    async selectRow(satir) {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      this.$vs.loading();
      this.kriterler1 = {
        metin1: satir.KOD,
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
              this.selectedKod = satir.KOD;
              this.selectedAd = satir.AD;
              this.prodPopup = false;
            } else {
              this.dataSource = new DataSource({
                store: new ArrayStore({
                  data: null,
                }),
              });
              this.selectedKod = "";
              this.selectedAd = "";
              this.prodPopup = false;
            }
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("urunAgaci.messages.errorTitle"),
            text:
              (error.response && error.response.data) ||
              this.$t("urunAgaci.messages.generalError"),
            color: "danger",
            position: "top-center",
          });
        });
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
            title: this.$t("urunAgaci.messages.errorTitle"),
            text:
              (error.response && error.response.data) ||
              this.$t("urunAgaci.messages.generalError"),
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
            title: this.$t("urunAgaci.messages.errorTitle"),
            text:
              (error.response && error.response.data) ||
              this.$t("urunAgaci.messages.generalError"),
            color: "danger",
            position: "top-center",
          });
        });
    },
  },
};
</script>
<style></style>
