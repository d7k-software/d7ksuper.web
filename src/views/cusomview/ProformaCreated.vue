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
          @click="listele"
        >
          Proformaları Listele</vs-button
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
          <div class="row">
            <vs-button
              style="
                padding: 0.15rem 2rem !important;
                padding-left: 0px !important;
                background-color: #6c7b8b !important;
                width: 40px;
              "
              @click="editProforma(data)"
            >
              <vx-tooltip
                text="Düzenle"
                style="text-align: center; margin: auto"
              >
                <vs-avatar
                  style="height: 100%"
                  icon-pack="feather"
                  icon="icon-edit"
                />
              </vx-tooltip>
            </vs-button>
          </div>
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
        { dataField: "REFTEXT06", caption: "Proforma Kodu", sortOrder: "desc" },
        { dataField: "KOD", caption: "Siparis Kod" },
        { dataField: "MusteriAD", caption: "Müşteri Adı" },
        { dataField: "NET_TUTAR", caption: "Tutar", format: "#,##0.###" },
        { dataField: "PRICEUNIT", caption: "Para Birimi" },
        { dataField: "OLUSTURAN", caption: "Siparişi Oluşturan" },
        {
          dataField: "REFTEXT05",
          caption: "Oluşturma Tarihi",
          dataType: "date",
          format: "dd/MM/yyyy",
        },
        {
          dataField: "REFTEXT04",
          caption: "Teslim Tarihi",
          dataType: "date",
          format: "dd/MM/yyyy",
        },
        { dataField: "ULKE", caption: "Ülke" },
        { dataField: "VADE", caption: "Vade" },
        {
          visibleIndex: 15,
          dataField: "button",
          caption: "",
          dataType: "string",
          width: 80,
          visible: true,
          fixed: true,
          fixedPosition: "right",
          cellTemplate: "writerowcell",
        },
      ],

      bugun: {
        year: new Date().getFullYear(),
        month: new Date().getMonth(),
        day: new Date().getDay(),
      },
      proformalar: [],
      dataSource: null,

      options: [],
      languages: lang,
      secilenMusteri: null,
      secilenUrun: null,
      secilenSipiAlan: null,
      selectedItemKeys: [],
      selectedRowKeys: [],
      deleteRecords: () => {
        this.selectedItemKeys.forEach((key) => {
          this.dataSource.store().remove(key);
        });
        this.selectedItemKeys = [];
        this.dataSource.reload();
      },
    };
  },

  methods: {
    async listele() {
      this.$vs.loading();
      var response = await this.$http.get("v2/Proforma/ProformalariGetir");
      this.dataSource = JSON.parse(response.data.data.dataJson);
      //console.log(this.dataSource);
      this.$vs.loading.close();
    },

    async getParaBirimleri() {
      if (this.parabirimleri == null) {
        this.kriterler1 = {
          queryKey: "ParaBirimleriGetirKlasik",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response !== null) {
          this.parabirimleri = JSON.parse(response.data.data.dataJson);
        }
        //console.log(JSON.parse(response.data.data.dataJson));
      }
    },

    editProforma(data) {
      emitter.emit("SayfaDegis", 1);
      // console.log(data.data.SubItems);
      data.data.SubItems.forEach(async (or) => {
        or.PICTURE =
          "https://document.d7ksuper.com/Dokuman/linkal/ucantay/" +
          or.KOD +
          ".png";
      });

      emitter.emit("GecmisProformalar", data.data.SubItems);
    },
  },
  async created() {
    this.getParaBirimleri();
  },
};
</script>
<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>