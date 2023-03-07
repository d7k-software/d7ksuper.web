<template>
  <div>
    <div class="vx-row w-full">
      <div class="vx-col w-full lg:w-2/12" style="float: right">
        <vs-input label="Data" v-model="inputModel"></vs-input>
      </div>
      <div class="vx-col w-full lg:w-2/12" style="float: right">
        <vs-button
          color="danger"
          class="lg:w-full"
          style="height: 83px !important; padding: 0"
          @click="sayfaDegis()"
        >
          <feather-icon icon="SendIcon"></feather-icon>
          <br />Gönder
        </vs-button>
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
      inputModel: ""
    };
  },
  methods: {
    async sayfaDegis() {
      emitter.emit("test", this.inputModel);
      emitter.emit("SayfaDegis", 0);
    }
  }
};
</script>

<style>
</style>