<template>
  <div id="mps-is-emri-listesi-page">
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
            :show-borders="true"
            :show-row-lines="true"
            :row-alternation-enabled="true"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            :word-wrap-enabled="true"
            @exporting="onExporting"
            @editorPreparing="onEditorPreparing"
            @context-menu-preparing="onContextMenuPreparing"
            @toolbar-preparing="onToolbarPreparing"
          >
            <DxPaging :page-size="50" />

            <DxPager
              :visible="true"
              :allowed-page-sizes="pageSizes"
              display-mode="full"
              :show-page-size-selector="true"
              :show-info="true"
              :show-navigation-buttons="true"
            />
            <DxColumnFixing :enabled="true" />

            <DxColumnChooser :enabled="true" />
            <DxGroupPanel :visible="true" />
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxGrouping :auto-expand-all="true" />
            <DxExport :enabled="true" :allow-export-selected-data="true" />

            <DxColumn
              data-field="EVRAKNO"
              caption="Evrak No"
              data-type="string"
            />
            <DxColumn
              data-field="KAYNAKMPS"
              caption="Kaynak MPS"
              data-type="string"
            />
            <DxColumn
              data-field="MAMULSTOKKODU"
              caption="Mamul Stok Kodu"
              data-type="string"
              :calculate-cell-value="mamulStokKoduGoster"
            />
            <DxColumn data-field="AD" caption="Ürün Adı" data-type="string" />
            <DxColumn
              data-field="URETIMDENTESTARIH"
              caption="Üretimden Teslim Tarihi"
              data-type="string"
            />
            <DxColumn data-field="ACIK_KAPALI" caption="Açık / Kapalı" />
            <DxColumn
              data-field="MIKTAR"
              caption="Miktar"
              data-type="number"
              format="#,##0.###"
            />
            <DxColumn data-field="IUNIT" caption="Birim" data-type="string" />
            <DxColumn data-field="NOTLAR_1" caption="Notlar" data-type="string" />
            <DxColumn
              data-field="ACTION_MPS_OPEN"
              caption="İşlem"
              data-type="string"
              :width="90"
              :fixed="true"
              fixed-position="right"
              cell-template="mpsOpenTemplate"
              :allow-filtering="false"
              :allow-sorting="false"
            />

            <template #mpsOpenTemplate="{ data }">
              <div class="flex flex-wrap">
                <vs-button
                  color="warning"
                  @click="mpsEvrakiniAc(data)"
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
  DxGroupPanel,
  DxGrouping,
  DxFilterRow,
  DxColumnFixing,
  DxHeaderFilter,
  DxFilterPanel,
  DxColumnChooser,
  DxPager,
  DxPaging,
} from "devextreme-vue/data-grid";
import notify from "devextreme/ui/notify";
import { exportDataGrid } from "devextreme/excel_exporter";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";
var emitter = require("tiny-emitter/instance");

export default {
  props: ["url", "comp"],
  components: {
    DxDataGrid,
    DxColumn,
    DxExport,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxColumnFixing,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxPaging,
  },
  data() {
    return {
      dataSource: new DataSource({
        store: new ArrayStore({
          data: [],
          key: "EVRAKNO",
        }),
      }),
      pageSizes: [50, 100, 200, 500],
      gridHeight: 400,
      kriterler1: {},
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
    mamulStokKoduGoster(rowData) {
      if (rowData.MAMULSTOKKODU == null || rowData.MAMULSTOKKODU === "")
        return "";
      return String(rowData.MAMULSTOKKODU).trim();
    },

    onEditorPreparing() {},

    onContextMenuPreparing() {},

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

    async mpsTabIndexBul() {
      const candidates = ["MPSİşEmri", "MPSIsEmri"];
      for (const title of candidates) {
        const idx = await this.$store.dispatch(
          "platformSettingsStore/tabFind",
          title
        );
        if (idx >= 0) return idx;
      }
      const tabs = this.$store.getters["platformSettingsStore/getTabs"];
      const idx = tabs.findIndex((s) => {
        const id = (s.tabId || "").slice(0, -1);
        return id.includes("MPS") && id.toLowerCase().includes("emri");
      });
      return idx;
    },

    async mpsEvrakiniAc(data) {
      const row = data.data || {};
      const evrakno = row.EVRAKNO;
      if (!evrakno) {
        notify("Evrak numarası bulunamadı.", "warning", 2500);
        return;
      }

      const tabIndex = await this.mpsTabIndexBul();
      if (tabIndex < 0) {
        this.$vs.notify({
          title: "Uyarı",
          text: "MPS İş Emri sekmesi bulunamadı. Menü başlığının MPSİşEmri veya MPSIsEmri olması gerekir.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      emitter.emit("EvragiYukleMMPS10E", evrakno);
      emitter.emit("SayfaDegis", tabIndex);
    },

    async listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: [],
          key: "EVRAKNO",
        }),
      });

      this.$vs.loading();

      this.kriterler1 = {
        queryKey: "GetEvraklarMMPS10E",
      };

      try {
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
  },
};
</script>
<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
<style>
#mps-is-emri-listesi-page .dinamic-table-listele-button.dx-button-mode-contained {
  background-color: #7367f0;
  border-color: #7367f0;
}

#mps-is-emri-listesi-page
  .dinamic-table-listele-button.dx-button-mode-contained
  .dx-button-text,
#mps-is-emri-listesi-page
  .dinamic-table-listele-button.dx-button-mode-contained
  .dx-icon {
  color: #fff;
}

#mps-is-emri-listesi-page
  .dinamic-table-listele-button.dx-button-mode-contained.dx-state-hover {
  background-color: #6258cc;
  border-color: #6258cc;
}
</style>
