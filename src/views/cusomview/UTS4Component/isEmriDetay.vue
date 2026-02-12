<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-3/12 mt-2">
        <small for="">{{ $t("isEmriDetay.labels.barcodeScan") }}</small>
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
            :placeholder="$t('isEmriDetay.labels.barcodePlaceholder')"
            v-model="barcode"
            icon-no-border
            class="w-full"
            @keyup.enter="listele()"
          />
        </vx-input-group>
      </div>
      <div class="vx-col w-full lg:w-2/12"></div>
      <div class="vx-col w-full lg:w-2/12"></div>
      <div class="vx-col w-full lg:w-1/12 mt-6"></div>
      <div class="vx-col w-full lg:w-2/12 mt-6"></div>
      <div class="vx-col w-full lg:w-2/12 mt-6">
        <vs-button color="success" class="w-full mt-2" @click="clearPage()">
          {{ $t("isEmriDetay.buttons.clear") }}
        </vs-button>
      </div>
    </div>
    <div class="vx-row">
      <div class="vx-col w-full">
        <h4>{{ $t("isEmriDetay.titles.used") }}</h4>
      </div>
    </div>
    <div class="vx-row">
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
          height="20vh"
        >
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            mode="cell"
            :allow-deleting="false"
            :use-icons="true"
          />

          <DxPaging :enabled="false" />

          <DxExport :enabled="false" :allow-export-selected-data="false" />
          <DxColumnFixing :enabled="true" />
          <DxColumnChooser :enabled="false" />
          <DxGroupPanel :visible="false" />
          <DxHeaderFilter :visible="false" />
          <DxFilterRow :visible="false" />
          <DxFilterPanel :visible="false" />
          <DxGrouping :auto-expand-all="false" />
          <DxColumn
            :width="140"
            data-field="TUR"
            :caption="$t('isEmriDetay.gridUsed.type')"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            :width="140"
            data-field="KOD"
            :caption="$t('isEmriDetay.gridUsed.code')"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="AD"
            :caption="$t('isEmriDetay.gridUsed.name')"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="MIKTAR"
            :caption="$t('isEmriDetay.gridUsed.quantity')"
            format="#,##0.###"
            data-type="number"
            :allow-editing="false"
          />
          <DxColumn
            data-field="BR"
            :caption="$t('isEmriDetay.gridUsed.unit')"
            :allow-editing="false"
            :visible="true"
          />
        </DxDataGrid>
      </div>
    </div>
    <div class="vx-row mt-4">
      <div class="vx-col w-full">
        <h4>{{ $t("isEmriDetay.titles.produced") }}</h4>
      </div>
    </div>
    <div class="vx-row">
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
          height="20vh"
        >
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            mode="cell"
            :allow-deleting="false"
            :use-icons="true"
          />

          <DxPaging :enabled="false" />

          <DxExport :enabled="false" :allow-export-selected-data="false" />
          <DxColumnFixing :enabled="true" />
          <DxColumnChooser :enabled="false" />
          <DxGroupPanel :visible="false" />
          <DxHeaderFilter :visible="false" />
          <DxFilterRow :visible="false" />
          <DxFilterPanel :visible="false" />
          <DxGrouping :auto-expand-all="false" />

          <DxColumn
            :width="140"
            data-field="KOD"
            :caption="$t('isEmriDetay.gridProduced.code')"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="AD"
            :caption="$t('isEmriDetay.gridProduced.name')"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="BASKI_SAYISI"
            :caption="$t('isEmriDetay.gridProduced.printCount')"
            format="#,##0.###"
            data-type="number"
            :allow-editing="false"
          />
          <DxColumn
            data-field="MIKTAR"
            :caption="$t('isEmriDetay.gridProduced.totalQuantity')"
            format="#,##0.###"
            data-type="number"
            :allow-editing="false"
          />

          <DxColumn
            data-field="BR"
            :caption="$t('isEmriDetay.gridProduced.unit')"
            :allow-editing="false"
            :visible="true"
          />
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
import vSelect from "vue-select";
import DxDateBox from "devextreme-vue/date-box";
import isEmriDetayMessages from "./isEmriDetay.js";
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
      barcode: "",
      depolar: [],
      selectedAsama: "",
      asamalar: [],
      selectedDepo: "",
      transferSelected: [],
      selectedRows: [],
    };
  },
  created() {
    if (this.$i18n && isEmriDetayMessages) {
      Object.keys(isEmriDetayMessages).forEach((locale) => {
        this.$i18n.mergeLocaleMessage(locale, isEmriDetayMessages[locale]);
      });
    }
    if (!this.veri.EVRAKNO || this.veri.EVRAKNO.trim() != "") {
      this.barcode = this.veri.EVRAKNO;
      this.listele();
    }
  },
  methods: {
    async clearPage() {
      this.barcode = "";
      this.asamalar = "";
      this.selectedDepo = "";
      this.productSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
    },
    async listele() {
      this.malzemeListele1();
      this.malzemeListele2();
    },

    async malzemeListele1() {
      if (this.barcode == "" || this.barcode == null) {
        this.$vs.notify({
          title: this.$t("isEmriDetay.messages.errorTitle"),
          text: this.$t("isEmriDetay.messages.codeRequired"),
          color: "danger",
          position: "top-center",
        });
        return;
      }
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.barcode ? this.barcode.toUpperCase().trim() : "",
        queryKey: "Uts2IsEmriMpsTDetay",
      };

      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.dataSource = new DataSource({
              store: new ArrayStore({
                data: satirlar,
              }),
            });
            this.dataSource.reload();
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("isEmriDetay.messages.errorTitle"),
            text:
              (error.response && error.response.data) ||
              this.$t("isEmriDetay.messages.listError"),
            color: "danger",
            position: "top-center",
          });
        });
    },
    async malzemeListele2() {
      if (this.barcode == "" || this.barcode == null) {
        this.$vs.notify({
          title: this.$t("isEmriDetay.messages.errorTitle"),
          text: this.$t("isEmriDetay.messages.codeRequired"),
          color: "danger",
          position: "top-center",
        });
        return;
      }
      this.productSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.barcode ? this.barcode.toUpperCase().trim() : "",
        queryKey: "Uts2IsEmriMpsTMDetay",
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
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("isEmriDetay.messages.errorTitle"),
            text:
              (error.response && error.response.data) ||
              this.$t("isEmriDetay.messages.listError"),
            color: "danger",
            position: "top-center",
          });
        });
    },
    //Eklenecek ürün search
  },
};
</script>
<style></style>
