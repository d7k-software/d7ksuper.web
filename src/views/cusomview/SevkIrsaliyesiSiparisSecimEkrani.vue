<template>
  <div id="sevk-irsaliyesi-siparis-secim-page">
    <div class="vx-row w-full mb-0" style="width: 100%; margin: 0">
      <div class="vx-col w-full">
        <div ref="gridWrapper" class="w-full">
          <DxDataGrid
            :data-source="dataSource"
            :height="gridHeight"
            width="100%"
            :word-wrap-enabled="false"
            :columns="columns"
            :remote-operations="false"
            column-resizing-mode="widget"
            :column-min-width="50"
            :selected-row-keys="selectedRowKeys"
            :show-borders="true"
            :show-row-lines="true"
            :row-alternation-enabled="true"
            @selection-changed="onSelectionChanged"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            @exporting="onExporting"
            @toolbar-preparing="onToolbarPreparing"
          >
            <DxSelection
              :select-all-mode="allMode"
              :show-check-boxes-mode="checkBoxesMode"
              mode="multiple"
            />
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
              storage-key="sevk-irsaliyesi-siparis-secim-grid"
              :customSave="saveLayout"
            />
            <DxColumnChooser :enabled="true" />
            <DxGroupPanel :visible="true" />
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxGrouping :auto-expand-all="true" />
            <DxExport :enabled="true" :allow-export-selected-data="true" />

            <template #sevkSiparisToolbarRadios>
              <div class="sevk-siparis-toolbar-radios" @click.stop>
                <vs-radio
                  color="success"
                  v-model="acikkapali"
                  vs-value="A"
                  >Açık</vs-radio
                >
                <vs-radio
                  color="danger"
                  v-model="acikkapali"
                  vs-value="K"
                  >Kapalı</vs-radio
                >
                <vs-radio
                  color="dark"
                  v-model="acikkapali"
                  vs-value="T"
                  >Tümü</vs-radio
                >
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
      checkBoxesMode: "always",
      allMode: "page",
      columns: null,
      dataSource: new DataSource({
        store: new ArrayStore({
          data: [],
          key: "ID",
        }),
      }),
      acikkapali: "A",
      gridHeight: 400,
      pageSizes: [50, 100, 200, 500],
      kriterler1: {},
      selectedRowKeys: [],
      secilililer: [],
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

      const listeleItem = {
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
      };

      const radiosItem = {
        location: "after",
        locateInMenu: "never",
        sortIndex: 26,
        name: "acikKapaliRadios",
        template: "sevkSiparisToolbarRadios",
      };

      const sevkSecItem = {
        location: "after",
        locateInMenu: "never",
        sortIndex: 27,
        widget: "dxButton",
        name: "sevkSecButton",
        options: {
          text: "SEVK İÇİN SEÇ",
          hint: "SEVK İÇİN SEÇ",
          icon: "check",
          stylingMode: "contained",
          type: "default",
          elementAttr: {
            class: "sevk-siparis-secim-action-button",
          },
          onClick: () => this.AtamakIcinSecim(),
        },
      };

      e.toolbarOptions.items.splice(
        insertIndex,
        0,
        sevkSecItem,
        radiosItem,
        listeleItem
      );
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
    onSelectionChanged({ selectedRowKeys, selectedRowsData }) {
      this.secilililer = selectedRowsData;
    },
    async AtamakIcinSecim() {
      var satirdata = this.secilililer;
      emitter.emit("EvragaEkleSTOK60", satirdata);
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
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: [],
          key: "ID",
        }),
      });

      this.$vs.loading();
      try {
        var orgu = "";
        if (this.acikkapali == "A") {
          orgu = orgu + " and STOK40T.ACIKKAPALI <> 'K' ";
        }

        if (this.acikkapali == "K") {
          orgu = orgu + " and STOK40T.ACIKKAPALI = 'K' ";
        }
        this.kriterler1 = {
          metin1: orgu,
          queryKey: "SevkIrsaliyesiStok40eSiparisBilgileriniGetirListele",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        const rows = JSON.parse(response.data.data.dataJson) || [];

        for (const row of rows) {
          await this.dataSource.store().insert(row);
        }
        await this.dataSource.reload();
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
#sevk-irsaliyesi-siparis-secim-page .sevk-siparis-toolbar-radios {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  height: 36px;
  margin: 0 8px;
  padding: 0 4px;
  white-space: nowrap;
}

#sevk-irsaliyesi-siparis-secim-page .sevk-siparis-toolbar-radios .vs-radio {
  margin: 0;
}

#sevk-irsaliyesi-siparis-secim-page .dinamic-table-listele-button.dx-button-mode-contained {
  background-color: #7367f0;
  border-color: #7367f0;
}

#sevk-irsaliyesi-siparis-secim-page
  .dinamic-table-listele-button.dx-button-mode-contained
  .dx-button-text,
#sevk-irsaliyesi-siparis-secim-page
  .dinamic-table-listele-button.dx-button-mode-contained
  .dx-icon {
  color: #fff;
}

#sevk-irsaliyesi-siparis-secim-page
  .dinamic-table-listele-button.dx-button-mode-contained.dx-state-hover {
  background-color: #6258cc;
  border-color: #6258cc;
}

#sevk-irsaliyesi-siparis-secim-page
  .sevk-siparis-secim-action-button.dx-button-mode-contained {
  background-color: #ff9f43;
  border-color: #ff9f43;
}

#sevk-irsaliyesi-siparis-secim-page
  .sevk-siparis-secim-action-button.dx-button-mode-contained
  .dx-button-text,
#sevk-irsaliyesi-siparis-secim-page
  .sevk-siparis-secim-action-button.dx-button-mode-contained
  .dx-icon {
  color: #fff;
}

#sevk-irsaliyesi-siparis-secim-page
  .sevk-siparis-secim-action-button.dx-button-mode-contained.dx-state-hover {
  background-color: #e68f3c;
  border-color: #e68f3c;
}
</style>
