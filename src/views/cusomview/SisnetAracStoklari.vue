<template>
  <div class="">
    <!-- butonlar grup -->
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
          @click="OracleIstek"
        >
          Listele</vs-button
        >
      </div>
    </div>

    <!-- <vs-divider /> -->
    <div
      class="vx-row w-full"
      style="width: 100%; margin: 0px; padding-bottom: 10px; padding-top: 10px"
    >
      <DxDataGrid
        :data-source="dataSource"
        width="100%"
        :word-wrap-enabled="false"
        :columns="columns"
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
      >
        >
        <DxPager
          :show-page-size-selector="true"
          allowed-page-sizes="0"
          :show-info="true"
        />
        <DxSummary>
          <DxTotalItem
            column="createDate"
            summary-type="sum"
            value-format="#00.00.00"
          />
        </DxSummary>
        <DxColumnFixing :enabled="true" />
        <DxColumnChooser :enabled="true" />
        <DxGroupPanel :visible="true" />
        <DxHeaderFilter :visible="true" />
        <DxFilterRow :visible="true" />
        <DxFilterPanel :visible="true" />
        <DxGrouping :auto-expand-all="true" />
        <DxExport :enabled="true" :allow-export-selected-data="true" />
        <template #writerowcell="{ data }">
          <div>{{ data.KOD }}</div>
        </template>
      </DxDataGrid>
    </div>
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
  DxPaging,
  DxScrolling,
  DxEditing,
  DxFormat,
  DxLookup,
  DxToolbar,
  DxItem,
} from "devextreme-vue/data-grid";
import { FormWizard, TabContent } from "vue-form-wizard";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import { exportDataGrid } from "devextreme/excel_exporter";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import * as lang from "vuejs-datepicker/src/locale";
import "flatpickr/dist/flatpickr.css";
import DxDateBox from "devextreme-vue/date-box";
import DatePicker from "vue2-datepicker";
import "vue2-datepicker/index.css";
import DateBox from "devextreme/ui/date_box";
import notify from "devextreme/ui/notify";
import moment from "moment";
import GrupPopup from "../grupPopup.vue";
import DxList from "devextreme-vue/list";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import Field from "./customSelect/Field";
import Item from "./customSelect/Item";

import DxSelectBox from "devextreme-vue/select-box";
import DxTextArea from "devextreme-vue/text-area";
import DxTextBox from "devextreme-vue/text-box";
import { DxDropDownOptions } from "devextreme-vue/lookup";
var convert = require("xml-js");

var emitter = require("tiny-emitter/instance");
import {
  DxValidator,
  DxRequiredRule,
  DxCompareRule,
  DxEmailRule,
  DxPatternRule,
  DxStringLengthRule,
  DxRangeRule,
  DxAsyncRule,
} from "devextreme-vue/validator";
import vSelect from "vue-select";
import axios from "axios";

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default {
  props: ["url", "comp"],
  components: {
    DxList,
    DxCheckBox,
    DxPopup,
    GrupPopup,
    DxScrollView,
    DxDropDownOptions,
    vSelect,
    Field,
    Item,
    DxSelectBox,
    DxTextArea,
    DxTextBox,
    DxButton,
    FormWizard,
    TabContent,
    DxDataGrid,
    DxDateBox,
    DateBox,
    DxColumn,
    DxSummary,
    DxTotalItem,
    DxExport,
    DxSelection,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxFormat,
    DxLoadPanel,
    DxMasterDetail,
    DxColumnFixing,
    DxStateStoring,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxPaging,
    DatePicker,
    DxScrolling,
    DxEditing,
    DxLookup,
    DxToolbar,
    DxItem,
    DxValidator,
    DxRequiredRule,
    DxCompareRule,
    DxEmailRule,
    DxPatternRule,
    DxStringLengthRule,
    DxRangeRule,
    DxAsyncRule,
  },
  data() {
    return {
      checkBoxesMode: "always",
      columns: [
        { dataField: "MAMUL_NO", caption: "Mamul No" },
        { dataField: "ID_MAMUL_BARKOD", caption: "Mamul Barkod" },
        { dataField: "DS_MAMUL", caption: "Mamul" },
        { dataField: "ID_BAYI", caption: "Bayi ID" },
        { dataField: "ID_SIRKET", caption: "Şirket ID" },
        { dataField: "DS_BAYI", caption: "Bayi" },

        { dataField: "ID_DEPO_TIP", caption: "Depo Tip" },
        { dataField: "DS_DEPO", caption: "Araç Bilgisi" },
        { dataField: "DS_GEOCODE", caption: "Geo Kod" },
        { dataField: "FL_DURUM", caption: "Durum" },
        { dataField: "MT_MIKTAR", caption: "Miktar" },
        { dataField: "PAKET", caption: "Paket" },
        { dataField: "KOLI", caption: "Koli" },
      ],

      dataSource: null,
    };
  },

  methods: {
    calcRowKod(row) {
      return row.KOD1 + row.KOD2 + row.KOD3;
    },

    async OracleIstek() {
      this.$vs.loading();

      var responseParam2 = await this.$http.get(
        "GenelAmacli/GetByRef01_0205060708In?ref01=UcantaySisnetSistemStokDevirRaporu"
      );



      var uzakKaynakCalistirmaIstegi = {
        ApiRequestType: 1, //0 POST //1 GET
        ResourceKey: "CozbiOracle", //Talep Gönderen Firmanın Hangi Kaynağı
        DataList: [], //Burada talep için gerekli parametreleri veriyoruz.
      };
      uzakKaynakCalistirmaIstegi.DataList.push({
        Key: "QueryKey",
        Value: "UcantaySisnetSistem36",
      });

      uzakKaynakCalistirmaIstegi.DataList.push({
        Key: "@KRITER1",
        Value: responseParam2.data,
      });

      var sqlResult = await this.$http.post(
        "Resource/Rc",
        uzakKaynakCalistirmaIstegi
      );
      this.dataSource = sqlResult.data;
      console.log(sqlResult.data);
      this.$vs.loading.close();
      //direk sonuç dönüyor.
    },
  },
  async created() {
    //this.OracleIstek();
  },
};
</script>
<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
