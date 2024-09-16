<template>
  <div>
    <div class="vx-row" style="margin-top:20px">
      <div class="vx-col w-full lg:w-1/2">
        <vs-button color="dark" @click="listele('TP.OYN.01')" class="w-full mt-6">Duruşları Düzenle</vs-button>
      </div>
      <div class="vx-col w-full lg:w-1/2">
        <vs-button color="danger" @click="iptal()" class="w-full mt-6">İptal</vs-button>
      </div>
    </div>
    <div class="vx-row" style="margin-top:20px">
      <div class="vx-col w-full">
        <durus-duzenle :tezgahKod="tezgahKod" :style="{ display: showDurusDuzenle }"></durus-duzenle>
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
import vSelect from "vue-select";
import DurusDuzenle from "./pageComponent/DuruslariDuzenle.vue";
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
    ArrayStore,
    vSelect,
    DurusDuzenle
  },
  data() {
    return {
      tezgahKod: "",
      showDurusDuzenle: "none"
    };
  },

  methods: {
    async iptal() {
      this.tezgahKod = "";
      this.showDurusDuzenle = "none";
    },
    // Test makrosu
    async listele(tezgah) {
      this.tezgahKod = tezgah;
      this.showDurusDuzenle = "block";
    }
  }
};
</script>

<style>
</style>