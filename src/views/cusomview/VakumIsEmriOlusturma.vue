<template>
  <div class="vx-row">
    <div class="vx-col w-full">
      <div class="vx-row">
        <div class="vx-col w-full lg:w-7/12 border border-gray-300">
          <div class="vx-row mt-2">
            <div class="vx-col w-full lg:w-2/12">
              <label style="color: red" class="mt-2"> Vakum Kod </label>
            </div>
            <div class="vx-col w-full lg:w-10/12"></div>
          </div>
          <div class="vx-row mt-2">
            <div class="vx-col w-full lg:w-2/12">
              <label style="color: red" class="mt-2"> Miktar </label>
            </div>
            <div class="vx-col w-full lg:w-4/12">
              <vs-input class="w-full" v-model="miktar" />
            </div>
            <div class="vx-col w-full lg:w-6/12"></div>
          </div>
        </div>
        <div class="vx-col w-full lg:w-5/12 border border-gray-300">
          <div class="vx-row mt-2">
            <div class="vx-col w-full lg:w-2/12">
              <label style="color: red" class="mt-2"> Vakum Kod </label>
            </div>
            <div class="vx-col w-full lg:w-10/12"></div>
          </div>
          <div class="vx-row mt-2">
            <div class="vx-col w-full lg:w-2/12">
              <label style="color: red" class="mt-2"> Miktar </label>
            </div>
            <div class="vx-col w-full lg:w-4/12">
              <vs-input class="w-full" v-model="miktar" />
            </div>
            <div class="vx-col w-full lg:w-6/12"></div>
          </div>
        </div>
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
      miktar: 0,
    };
  },
  created() {},
  methods: {},
};
</script>

<style></style>
