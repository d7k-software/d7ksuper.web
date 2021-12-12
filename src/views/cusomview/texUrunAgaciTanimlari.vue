<template >
  <div>
    <div class="vx-row options w-full" style="width: 100%; margin-top: 10px">
      <!--Ürün Kodu -->
      <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
        <div class="w-full">
          <span>Ürün Kodu</span>
        </div>
        <vs-input
          v-model="requestData.aD"
          label=""
          :disabled="true"
          icon-no-border
          class="w-full"
          icon="icon-bookmark"
          icon-pack="feather"
          autocomplete="nope"
        />
        <div
          class="
            con-text-validation
            span-text-validation-danger
            vs-input--text-validation-span
          "
        >
          <span class="span-text-validation"> . </span>
        </div>
      </div>
      <!--Ürün Tanımı -->
      <div class="vx-col sm:w-2/5 w-full" style="margin-left: 0px">
        <div class="w-full">
          <span>Ürün Tanımı</span>
        </div>
        <vs-input
          v-model="requestData.tEXT_TECH_1"
          label=""
          :disabled="true"
          class="w-full"
          autocomplete="nope"
        />

        <div
          class="
            con-text-validation
            span-text-validation-danger
            vs-input--text-validation-span
          "
        >
          <span class="span-text-validation"> . </span>
        </div>
      </div>
    </div>
    <!-- {{this.comp.key}} -->
    <!-- {{this.stokKodu}} -->
    <div v-if="comp.key == 'TexStokKartTanimlariEkstraforUBOM'">
      mecit
      {{ this.comp.key }}
    </div>
    <div v-if="comp.key == 'TexStokKartTanimlariEkstraforPBOM'">
      yasin
      {{ this.comp.key }}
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
  DxPaging,
} from "devextreme-vue/data-grid";
import { exportDataGrid } from "devextreme/excel_exporter";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
import DxButton from "devextreme-vue/button";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import services from "../../adminServices";

import DxCheckBox from "devextreme-vue/check-box";
import notify from "devextreme/ui/notify";
var emitter = require("tiny-emitter/instance");

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
export default {
  props: ["comp"],
  components: {
    DxCheckBox,
    DxPopup,
    DxScrollView,
    DxButton,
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
    DxPaging,
  },
  data() {
    return {
      columns: null,
      dataSource: null,
      pageSizes: 10,
      requestData: {
        evrakno: "",
        kOD: "",
        aD: "",
        tEXT_TECH_1: "",
        aCIKLAMA: "",
        mAMULMIKTAR: 1,
        aktif_pasif: "",
      },
    };
  },
  methods: {},
  created() {
    var self = this;

    emitter.on("UrunAgaciniYukle", function (data) {
      notify(data.KOD, "success", 1000);
      self.requestData.kOD = data.KOD;
      self.requestData.aD = data.AD;
      self.requestData.tEXT_TECH_1 = data.TEXT_TECH_1;
    });
  },
};
</script>

<style scoped>
.options {
  padding: 20px;
  margin-top: 20px;
  background-color: rgba(191, 191, 191, 0.15);
}

.caption {
  font-size: 18px;
  font-weight: 500;
}

.option {
  width: 33%;
  display: inline-block;
  margin-top: 10px;
}
</style>