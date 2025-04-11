<template>
  <div class="w-full">
    <div class="vx-row mt-3">
      <div class="vx-col w-full md:w-2/12"></div>
      <div class="vx-col w-full lg:w-8/12">
        <div class="vx-row mt-3">
          <div class="vx-col w-full md:w-6/12">
            <div class="vx-row mt-3">
              <div class="vx-col w-full md:w-9/12">
                <label for="">Barkod</label>
                <vs-input placeholder="" class="w-full" />
              </div>
              <div class="vx-col w-full md:w-6/12"></div>
            </div>
          </div>
          <div class="vx-col w-full md:w-6/12"></div>
        </div>
      </div>
      <div class="vx-col w-full md:w-2/12"></div>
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

export default {
  props: {
    evrak: {
      type: Object,
      required: true,
    },
    mps1: {
      type: Object,
      required: true,
    },
    mps2: {
      type: Object,
      required: true,
    },
  },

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
      pageSizes: [50, 100, 200, 500],
    };
  },

  created() {
    console.log("this.malEvrak", this.evrak);
    console.log("this.malMps1", this.mps1);
    console.log("this.malMps2", this.mps2);
  },
  methods: {},
};
</script>

<style></style>
