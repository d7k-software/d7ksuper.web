<template>
  <div id="profile-page">
    <vx-card class="mt-base">
      <div class="vx-row" style="margin: 0">
        <div
          class="vx-col w-full"
          style="
            height: %100px;
            padding-left: 3px;
            padding-right: 3px;
            float: right !important;
          "
        >
          <vs-button
            color="success"
            icon="icon-print"
            icon-pack="feather"
            class="lg:w-2/12 sm:w-2/12 md:w-2/12"
            style="height: %100px; float: right !important"
            @click="listele"
          >
            İstekleri Listele</vs-button
          >
        </div>
      </div>

      <div class="vx-row">
        <div class="vx-col w-full" style="margin-top: 1%">
          <DxDataGrid
            :data-source="dataSource"
            :word-wrap-enabled="true"
            :remote-operations="false"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            column-resizing-mode="widget"
            :column-min-width="50"
            :row-alternation-enabled="true"
            :show-borders="true"
          >
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
            <DxHeaderFilter :visible="true" />
            <DxColumn
              data-field="createTime"
              caption="Oluşturma Tarihi"
              data-type="datetime"
              sort-order="desc"
              :width="130"
            />
            <DxColumn data-field="requestData" caption="İstek Verisi" />
            <!-- <DxColumn data-field="requestUrl" caption="İstek Url" /> -->
            <!-- <DxColumn data-field="totalTime.days" caption="Gün" :width="70" />
            <DxColumn data-field="totalTime.hours" caption="Saat" :width="70" /> -->
            <!-- <DxColumn
              data-field="totalTime.minutes"
              caption="Dakika"
              :width="80"
            />
            <DxColumn
              data-field="totalTime.seconds"
              caption="Saniye"
              :width="80"
            />
            <DxColumn
              data-field="totalTime.milliseconds"
              caption="MiliSaniye"
              :width="100"
            /> -->

            <DxGroupPanel :visible="true" />
            <DxSearchPanel :visible="true" :highlight-case-sensitive="true" />
            <DxGrouping :auto-expand-all="true" />
            <DxPager
              :allowed-page-sizes="pageSizes"
              :show-page-size-selector="true"
            />
            <DxPaging :page-size="50" />
          </DxDataGrid>
        </div>
      </div>
    </vx-card>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
  DxSummary,
  DxTotalItem,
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
import { DxScrollView } from "devextreme-vue/scroll-view";
import { exportDataGrid } from "devextreme/excel_exporter";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
import DxButton from "devextreme-vue/button";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import { DxItem } from "devextreme-vue/form";
import vSelect from "vue-select";
import DxCheckBox from "devextreme-vue/check-box";
import { VueContext } from "vue-context";
import GrupPopup from "../grupPopup.vue"; //gruplar için ekleniyor.

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
export default {
  props: ["url", "comp"],
  components: {
    "v-select": vSelect,
    DataSource,
    DxSummary,
    DxTotalItem,
    ArrayStore,
    DxRequiredRule,
    DxEmailRule,
    DxPatternRule,
    DxAsyncRule,
    DxCheckBox,
    DxScrollView,
    DxButton,
    DxDataGrid,
    VueContext,
    GrupPopup,
    DxColumn,
    DxExport,
    DxSelection,
    DxSearchPanel,
    DxFilterBuilderPopup,
    DxItem,
    DxScrolling,
    DxGroupPanel,
    DxEditing,
    DxPopup,
    DxLookup,
    DxForm,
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
    DxPaging,
  },
  data() {
    return {
      dataSource: [],
    };
  },
  metaInfo() {
    return {
      title: "Sistem İstek Logları",
    };
  },
  async created() {},
  methods: {
    async listele() {
      this.$vs.loading();

      var response = await this.$http.get("Log/GetListLog");
      this.dataSource = response.data;
      console.log(this.dataSource);
      this.$vs.loading.close();
    },
  },
  mounted() {
    const uData = JSON.parse(localStorage.getItem("UserData"));
    if (uData.isAdmin !== true) {
      window.location.href = "/";
      $this.$vs.loading.close();
      return;
    }
  },
};
</script>
 

<style>
</style>
