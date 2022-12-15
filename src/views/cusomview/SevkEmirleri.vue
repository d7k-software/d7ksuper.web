<template>
  <div class="hello">
    <b-tabs v-model="tabIndex" pills horizontal class="flex-tab-row">
      <b-tab
        title="Üretim Emirleri"
        active
        title-item-class="mytab"
        @click="tabback()"
      >
        <div class="vx-row" style="margin-top: 10px">
          <div class="vx-col w-full lg:w-3/12"></div>
          <div class="vx-col w-full lg:w-3/12"></div>

          <div class="vx-col w-full lg:w-3/12"></div>
          <div
            class="vx-col w-full lg:w-2/12"
            style="float: right !important; margin-top: 20px"
          >
            <vs-button
              color="success"
              style="height: %100px; float: right !important"
              @click="listele"
            >
              Listele</vs-button
            >
          </div>
        </div>
        <div class="vx-row" style="margin-top: 10px">
          <div class="vx-col w-full">
            <DxDataGrid
              :data-source="dataSource"
              :remote-operations="false"
              :allow-column-resizing="true"
              :allow-column-reordering="true"
              column-resizing-mode="widget"
              :column-min-width="120"
              :row-alternation-enabled="false"
              :show-borders="true"
              :show-row-lines="true"
              :show-column-headers="true"
              :word-wrap-enabled="true"
              height="650px"
            >
              <DxEditing
                :allow-updating="false"
                :allow-adding="false"
                :allow-deleting="false"
                mode="popup"
              >
              </DxEditing>
              <DxFilterRow :visible="true" />
              <DxFilterPanel :visible="false" />
              <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
              <DxHeaderFilter :visible="false" />

              <DxColumnFixing :enabled="true" />
              <DxColumn
                data-field="ID"
                caption="ID"
                :visible="false"
                sort-order="desc"
              />

              <DxColumn data-field="UE_NO" caption="MPS No" />
              <DxColumn data-field="ANA_URUN_KODU" caption="Kod" />
              <DxColumn data-field="ANA_URUN_ACIK" caption="Ad" />
              <DxColumn data-field="IS_ISTASYONU" caption="İş İstasyonu" />
              <DxColumn
                data-field="UE_PLN_MIKTAR"
                caption="İş Emri Miktarı"
                :width="120"
                format="#,##0"
                dataType="number"
              />
              <DxColumn
                data-field="URETIM_MIKTARI"
                caption="Üretilen Miktar"
                :width="120"
                format="#,##0"
                dataType="number"
              />
              <DxColumn
                data-field="BAKIYE_MIKTAR"
                caption="Bakiye Miktar"
                :width="120"
                format="#,##0"
                dataType="number"
              />

              <DxColumnFixing :enabled="true" />

              <DxGroupPanel :visible="false" />
              <DxSearchPanel
                :visible="false"
                :highlight-case-sensitive="true"
              />
              <DxGrouping :auto-expand-all="false" />
              <DxPager
                :allowed-page-sizes="pageSizes"
                :show-page-size-selector="true"
              />
              <DxPaging :page-size="100" />
            </DxDataGrid>
          </div>
        </div>
      </b-tab>
      <b-tab
        title="Operasyon"
        @click="tabnext()"
        :disabled="tabActive"
        title-item-class="mytab"
      >
      </b-tab>
      <b-tab title="Gizli" title-item-class="mytab"> </b-tab>
    </b-tabs>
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

export default {
  components: {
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
        }),
      }),

      tabIndex: 0,
      tabActive: false,
    };
  },

  mounted() {},

  methods: {
    async uretimBildirHesapla() {
      if (this.tabIndex == 1) {
        this.tabIndex = 2;
      }
    },
    tabnext() {
      console.log("ileri Geldim");
    },
    tabback() {
      console.log("geri Geldim");
    },

    async vardiyaSec() {
      if (this.seciliVardiya == "" || this.seciliVardiya == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Önce Vardiya Seçiniz",
          color: "danger",
          position: "top-center",
        });
        return;
      }
    },

    async listele() {
      console.log("listele");
    },
  },
};
</script> 
<style >
.flex-tab-row ul {
  position: relative;
}
.flex-tab-row ul li:first-child {
  float: left;
}
.flex-tab-row ul li:last-child {
  display: none;
}
.nav-pills .mytab .nav-link:not(.active) {
  background-color: #4caf50 !important;
  opacity: 0.5;
}

.nav-pills .mytab .nav-link {
  background-color: #4caf50;
  border-radius: 10px;
  border: none;
  color: white;
  padding: 10px;
  text-align: center;
  text-decoration: none;
  display: inline-block;
  font-size: 16px;
  margin: 4px 2px;
  cursor: pointer;
}
.nav .nav-pills {
  position: relative !important;
}
.nav-item .mytab {
  float: left !important;
}
.tab-content > .tab-pane {
  border: 3px solid #4caf50;
  border-left: 0px none;
  border-right: 0px none;
  border-bottom: 0px none;
}
</style>

<style scoped>
.nav-item {
  background-color: #4caf50;
  border: none;
  color: white;
  padding: 15px 32px;
  text-align: center;
  text-decoration: none;
  display: inline-block;
  font-size: 16px;
  margin: 4px 2px;
  cursor: pointer;
}
.con-vs-card.dx-template-wrapper {
  margin-bottom: 0px;
}

#bluediv {
  width: 150px;
  background-color: lightblue;
  word-wrap: break-word !important;
}

th,
td {
  border: 0.5px solid black;
  width: 43%;
  padding: 5px;
}
</style>