<template>
  <div>
    <div class="vx-row w-full">
      <div class="vx-col w-full lg:w-2/12" style="float: right">
        <vs-input label="Gelen" v-model="inputData"></vs-input>
      </div>
    </div>
    <div class="vx-row w-full">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          width="100%"
          :columns="columns"
          :word-wrap-enabled="true"
          :show-borders="true"
          :show-row-lines="true"
          :show-column-lines="true"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
          key-expr="id"
        >
          <DxStateStoring
            :enabled="true"
            type="custom"
            storage-key="storage"
            :customSave="saveLayout"
          />
          <DxPaging :page-size="10" />
          <DxPager :show-page-size-selector="true" allowed-page-sizes="10" :show-info="true" />
          <DxColumnFixing :enabled="true" />
          <DxColumnChooser :enabled="true" />
          <DxGroupPanel :visible="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxGrouping :auto-expand-all="true" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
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
  DxSummary
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
var emitter = require("tiny-emitter/instance");

export default {
  props: ["comp"],
  components: {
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
    moment,
    notify,
    DataSource,
    ArrayStore
  },
  data() {
    return {
      inputData: "",
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null
        })
      }),
      isMaster: false,
      url: "",
      columns: [
        { dataField: "id", caption: "Referans" },
        { dataField: "test", caption: "test" },
        { dataField: "test2", caption: "test2" }
      ]
    };
  },
  created() {
    var self = this;
    emitter.on("test", function(gelen) {
      self.gelenData(gelen);
    });
    this.compSetting();
  },
  methods: {
    async compSetting() {
      var settings = await this.$http.get(
        "v1/UserSetting/GetSettingByComponentKey?componentKey=" + this.comp.key
      );
      var columsData = settings.data.data.settingText;
      if (columsData != "") {
        this.columns = eval(columsData);
      }
    },
    async saveLayout(state) {
      state.columns.forEach(element => {
        var column_custom_ref = this.columns.filter(
          x => x.dataField == element.dataField
        )[0];
        if (column_custom_ref.cellTemplate != null)
          element.cellTemplate = column_custom_ref.cellTemplate;
        if (column_custom_ref.format != null)
          element.format = column_custom_ref.format;
        if (column_custom_ref.minWidth != null)
          element.minWidth = column_custom_ref.minWidth;
        if (column_custom_ref.maxWidth != null)
          element.maxWidth = column_custom_ref.maxWidth;
        if (column_custom_ref.caption != null)
          element.caption = column_custom_ref.caption;
      });
      var compId = this.comp.key;
      var request = {
        userId: "0",
        componentKey: compId,
        settingText: JSON.stringify(state.columns)
      };
      var response = await this.$http.post(
        "v1/UserSetting/AddSettingByComponent",
        request
      );
    },

    async gelenData(gelen) {
      this.inputData = "";
      this.inputData = gelen;
    }
  }
};
</script>

<style>
</style>