<template>
  <div style="margin-top: -15px">
    <vs-tabs>
      <vs-tab label="Polonya Stoklar">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-10/12"></div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-button color="success" class="w-full" @click="listeleStoklar()"
              >Listele</vs-button
            >
          </div>
        </div>
        <div class="vx-row mt-3">
          <div class="vx-col w-full">
            <DxDataGrid
              :data-source="dataSource"
              height="83vh"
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
              <DxPaging :page-size="30" />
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
      </vs-tab>
      <vs-tab label="Polonya Satışlar">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-10/12"></div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-button color="success" class="w-full" @click="listeleSatislar()"
              >Listele</vs-button
            >
          </div>
        </div>
        <div class="vx-row mt-3">
          <div class="vx-col w-full">
            <DxDataGrid
              :data-source="dataSource2"
              height="83vh"
              :word-wrap-enabled="false"
              :columns="columns2"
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
                :allowed-page-sizes="40"
                :show-info="true"
              />
              <DxPaging :page-size="30" />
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
      </vs-tab>
    </vs-tabs>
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
import saveAs from "file-saver";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import { Workbook } from "exceljs";
import "flatpickr/dist/flatpickr.css";
import DxDateBox from "devextreme-vue/date-box";
import DatePicker from "vue2-datepicker";
import "vue2-datepicker/index.css";
import DateBox from "devextreme/ui/date_box";
import GrupPopup from "../grupPopup.vue";
import DxList from "devextreme-vue/list";
import Field from "./customSelect/Field";
import Item from "./customSelect/Item";
import DxSelectBox from "devextreme-vue/select-box";
import DxTextArea from "devextreme-vue/text-area";
import DxTextBox from "devextreme-vue/text-box";
import { DxDropDownOptions } from "devextreme-vue/lookup";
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
import ozelLoading from "../../components/ozelLoading";

var convert = require("xml-js");

export default {
  props: ["url", "comp"],
  components: {
    DxList,
    ozelLoading,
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
      tabIndex: 0,
      checkBoxesMode: "always",
      columns: [
        { dataField: "Materialnumber", caption: "Ürün Kodu" },
        { dataField: "MaterialName", caption: "Ürün Adı" },
        { dataField: "BatchNumber", caption: "Batch Number" },
        { dataField: "QuantityCartons", caption: "Quantity Cartons" },
        {
          dataField: "Basicunitofmeasurement",
          caption: "Basic unit of measurement ",
        },
        { dataField: "Lastsalesdate", caption: "Last sales date" },
      ],
      columns2: [
        { dataField: "Materialnumber", caption: "Ürün Kodu" },
        { dataField: "MaterialName", caption: "Ürün Adı" },
        { dataField: "Customernumber", caption: "Firma Kod" },
        { dataField: "CustomerName", caption: "Firma Adı" },
        { dataField: "QuantityCartons", caption: "Quantity Cartons" },
        { dataField: "SalesDate", caption: "Sales Date" },
        {
          dataField: "Salesunitofmeasurenit",
          caption: "Sales unit of measurement",
        },
      ],

      dataSource: null,
      dataSource2: null,
    };
  },
  methods: {
    async listeleStoklar() {
      this.dataSource = null;

      this.$vs.loading();

      this.kriterler1 = {
        queryKey: "UcantayIstirakPolonyaStoklar",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          if (response.status == 200) {
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: "İşlem Başarılı",
            });

            var satirlar = JSON.parse(response.data.data.dataJson);

            this.dataSource = satirlar;

            this.$vs.loading.close();
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    async listeleSatislar() {
      this.dataSource2 = null;

      this.$vs.loading();

      this.kriterler1 = {
        queryKey: "UcantayIstirakPolonyaSatislar",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          if (response.status == 200) {
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: "İşlem Başarılı",
            });

            var satirlar = JSON.parse(response.data.data.dataJson);

            this.dataSource2 = satirlar;

            this.$vs.loading.close();
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
  },
};
</script>
