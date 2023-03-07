<template>
  <div>
    <div class="vx-row w-full">
      <div class="vx-col w-full lg:w-2/12" style="float: right">
        <vs-input label="Gelen" v-model="inputData"></vs-input>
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
      inputData: ""
    };
  },
  created() {
    var self = this;
    emitter.on("test", function(gelen) {
      self.gelenData(gelen);
    });
  },
  methods: {
    async gelenData(gelen) {
      this.inputData = "";
      this.inputData = gelen;
    }
  }
};
</script>

<style>
</style>