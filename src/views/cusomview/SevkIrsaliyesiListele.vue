<template>
  <div id="sevk-irsaliyesi-listele-page">
    <div class="vx-row w-full mb-0" style="width: 100%; margin: 0">
      <div class="vx-col w-full">
        <div ref="gridWrapper" class="w-full">
          <DxDataGrid
            :data-source="dataSource"
            :height="gridHeight"
            width="100%"
            :remote-operations="false"
            column-resizing-mode="widget"
            :column-min-width="50"
            :word-wrap-enabled="false"
            :columns="columns"
            :selected-row-keys="selectedRowKeys"
            :show-borders="true"
            :show-row-lines="true"
            :row-alternation-enabled="true"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            @exporting="onExporting"
            @toolbar-preparing="onToolbarPreparing"
          >
            <DxPaging :page-size="10" />
            <DxScrolling column-rendering-mode="virtual" />
            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />
            <DxColumnFixing :enabled="true" />
            <DxStateStoring
              :enabled="true"
              type="custom"
              storage-key="sevk-irsaliyesi-listele-grid"
              :customSave="saveLayout"
            />
            <DxColumnChooser :enabled="true" />
            <DxGroupPanel :visible="true" />
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxGrouping :auto-expand-all="true" />
            <DxExport :enabled="true" :allow-export-selected-data="true" />

            <template #cariKartTemplate="{ data }">
              <div class="flex flex-wrap">
                <vs-button
                  color="warning"
                  style="
                    padding: 0.15rem 2rem !important;
                    padding-left: 0px !important;
                    width: 40px;
                  "
                >
                  <vs-avatar
                    style="height: 100%"
                    icon-pack="feather"
                    icon="icon-edit"
                    @click="EvragiYukle(data)"
                  />
                </vs-button>
              </div>
            </template>
          </DxDataGrid>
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
  DxPaging,
  DxScrolling,
} from "devextreme-vue/data-grid";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import { exportDataGrid } from "devextreme/excel_exporter";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import { VueContext } from "vue-context";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import GrupPopup from "../grupPopup.vue";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";
var emitter = require("tiny-emitter/instance");

function normalizeSevkListeleRows(rows) {
  const seen = new Set();

  return (rows || []).map((row, index) => {
    const normalized = { ...row };
    let id = normalized.ID != null ? String(normalized.ID).trim() : "";

    if (!id || seen.has(id)) {
      id = [
        "sevk-list",
        index,
        normalized.EVRAKNO || "",
        normalized.ARTNO || "",
        normalized.KOD2 || "",
        normalized.SIPNO || "",
      ].join("|");
    }

    seen.add(id);
    normalized.ID = id;
    return normalized;
  });
}

function createSevkListeleDataSource(rows = []) {
  return new DataSource({
    store: new ArrayStore({
      data: normalizeSevkListeleRows(rows),
      key: "ID",
    }),
  });
}

export default {
  props: ["url", "comp"],
  components: {
    VueContext,
    DxCheckBox,
    GrupPopup,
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
    DxScrolling,
  },
  data() {
    return {
      columns: [
        {
          visibleIndex: 0,
          caption: "ID",
          dataField: "ID",
          dataType: "string",
          visible: false,
          width: "100px",
        },
        {
          visibleIndex: 1,
          caption: "Evrak No",
          dataField: "EVRAKNO",
          dataType: "string",
          visible: true,
          width: "100px",
        },
        {
          visibleIndex: 2,
          caption: "Sipariş No",
          dataField: "SIPNO",
          dataType: "string",
          visible: true,
          width: "100px",
        },
        {
          visibleIndex: 3,
          caption: "ArtNo",
          dataField: "ARTNO",
          dataType: "string",
          visible: false,
          width: "100px",
        },
        {
          visibleIndex: 4,
          caption: "Müşteri Adı",
          dataField: "CH_KODU_AD",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 5,
          caption: "Stok Kodu",
          dataField: "KOD",
          dataType: "string",
          visible: false,
          width: "100px",
        },
        {
          visibleIndex: 6,
          caption: "Stok Kodu",
          dataField: "KOD2",
          dataType: "string",
          visible: true,
          width: "100px",
        },
        {
          visibleIndex: 7,
          caption: "Stok Adı",
          dataField: "AD",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 8,
          caption: "Miktar",
          dataField: "SF_MIKTAR",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
          width: "80px",
        },
        {
          visibleIndex: 9,
          caption: "Birim",
          dataField: "SF_SF_UNIT",
          dataType: "string",
          visible: true,
          width: "60px",
        },
        {
          visibleIndex: 10,
          dataField: "ACTION_CARIKART",
          caption: "İşlem",
          dataType: "string",
          width: "60px",
          visible: true,
          fixed: true,
          fixedPosition: "right",
          cellTemplate: "cariKartTemplate",
        },
      ],
      dataSource: createSevkListeleDataSource(),
      gridHeight: 400,
      pageSizes: [50, 100, 200, 500],
      kriterler1: {},
      selectedRowKeys: [],
    };
  },

  mounted() {
    setupContentAreaHeight(this, "gridWrapper", "gridHeight");
    this.$nextTick(() => this.updateGridHeight());
  },

  beforeDestroy() {
    teardownContentAreaHeight(this);
  },

  methods: {
    updateGridHeight() {
      updateContentHeight(this, "gridWrapper", "gridHeight");
    },
    onToolbarPreparing(e) {
      if (e.toolbarOptions.items.some((item) => item.name === "listeleButton")) {
        return;
      }

      const exportIndex = e.toolbarOptions.items.findIndex(
        (item) => item.name === "exportButton"
      );
      const insertIndex =
        exportIndex >= 0 ? exportIndex : e.toolbarOptions.items.length;

      e.toolbarOptions.items.splice(insertIndex, 0, {
        location: "after",
        locateInMenu: "never",
        sortIndex: 25,
        widget: "dxButton",
        name: "listeleButton",
        options: {
          text: "Listele",
          hint: "Listele",
          icon: "bulletlist",
          stylingMode: "contained",
          type: "normal",
          elementAttr: {
            class: "dinamic-table-listele-button",
          },
          onClick: () => this.listele(),
        },
      });
    },
    onExporting(e) {
      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet("Data");
      exportDataGrid({
        component: e.component,
        worksheet: worksheet,
        autoFilterEnabled: true,
      }).then(function () {
        workbook.xlsx.writeBuffer().then(function (buffer) {
          saveAs(
            new Blob([buffer], {
              type: "application/octet-stream",
            }),
            "DataGrid.xlsx"
          );
        });
      });
      e.cancel = true;
    },
    async EvragiYukle(data) {
      var evrakno = data.data.EVRAKNO;
      emitter.emit("EvragiYukleSTOK60", evrakno);
      emitter.emit("SayfaDegis", 0);
    },
    async saveLayout(state) {
      state.columns.forEach((element) => {
        var column_custom_ref = this.columns.filter(
          (x) => x.dataField == element.dataField
        )[0];
        if (column_custom_ref.cellTemplate != null)
          element.cellTemplate = column_custom_ref.cellTemplate;
        if (column_custom_ref.format != null)
          element.format = column_custom_ref.format;
        if (column_custom_ref.minWidth != null)
          element.minWidth = column_custom_ref.minWidth;
        if (column_custom_ref.maxWidth != null)
          element.maxWidth = column_custom_ref.maxWidth;
        if (column_custom_ref.caption != null)
          element.caption = column_custom_ref.caption;
      });
      var compId = this.comp.key;
      var request = {
        userId: "0",
        componentKey: compId,
        settingText: JSON.stringify(state.columns),
      };
      await this.$http.post(
        "v1/UserSetting/AddSettingByComponent",
        request
      );
    },
    async listele() {
      this.$vs.loading();

      try {
        this.kriterler1 = {
          queryKey: "SevkIrsaliyesiListele",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        const rows = JSON.parse(response.data.data.dataJson) || [];

        this.selectedRowKeys = [];
        this.dataSource = createSevkListeleDataSource(rows);
        this.$nextTick(() => this.updateGridHeight());
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text:
            (error.response &&
              error.response.data &&
              error.response.data.Message) ||
            error.message ||
            "Liste alınamadı",
          color: "red",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close();
      }
    },
    async initTable() {
      var settings = await this.$http.get(
        "v1/UserSetting/GetSettingByComponentKey?componentKey=" + this.comp.key
      );
      var columsData = settings.data.data.settingText;
      if (columsData != "") {
        this.columns = eval(columsData);
      }
    },
  },
  created() {
    this.initTable();
  },
};
</script>

<style>
#sevk-irsaliyesi-listele-page .dinamic-table-listele-button.dx-button-mode-contained {
  background-color: #7367f0;
  border-color: #7367f0;
}

#sevk-irsaliyesi-listele-page
  .dinamic-table-listele-button.dx-button-mode-contained
  .dx-button-text,
#sevk-irsaliyesi-listele-page
  .dinamic-table-listele-button.dx-button-mode-contained
  .dx-icon {
  color: #fff;
}

#sevk-irsaliyesi-listele-page
  .dinamic-table-listele-button.dx-button-mode-contained.dx-state-hover {
  background-color: #6258cc;
  border-color: #6258cc;
}
</style>
