<template>
  <div>
    <div class="vx-row" style="margin-top:20px">
      <div class="vx-col w-full lg:w-1/2">
        <vs-button color="dark" @click="listele()" class="w-full mt-6">Duruşları Düzenle</vs-button>
      </div>
      <div class="vx-col w-full lg:w-1/2">
        <vs-button color="danger" @click="iptal()" class="w-full mt-6">İptal</vs-button>
      </div>
    </div>
    <div class="vx-row" style="margin-top:20px">
      <div class="vx-col w-full">
        <uretim-hareketleri :tezgahObject="tezgahObject" :style="{ display: showDurusDuzenle }"></uretim-hareketleri>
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
import UretimHareketleri from "./pageComponent/UretimHareketleri.vue";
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
    UretimHareketleri
  },
  data() {
    return {
      tezgahObject: null,
      showDurusDuzenle: "none"
    };
  },

  methods: {
    async iptal() {
      this.tezgahObject = null;
      this.showDurusDuzenle = "none";
    },
    // Test makrosu
    async listele() {
      this.tezgahObject = {
        TezgahKod: "TP.OYN.01",
        Mps: "U.40414.145 - 0001"
      };
      this.showDurusDuzenle = "block";
    }
  }
};
</script>

<style>
</style>