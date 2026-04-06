<template>
  <div id="profile-page">
    <div class="vx-row">
      <div class="vx-col w-full">
        <vs-button
          style="float: right; margin-top: -12px !important"
          width="100%"
          @click="ListeleClick()"
          >YENİLE</vs-button
        >
      </div>
    </div>
    <div class="vx-row" style="margin-top: 15px">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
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
          @exporting="onExporting"
          height="650px"
          :word-wrap-enabled="true"
          @editorPreparing="onEditorPreparing"
          @context-menu-preparing="onContextMenuPreparing"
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
      kriterler1: {},
    };
  },

  mounted() {},

  methods: {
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

    async ListeleClick() {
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

        this.dataSource = new DataSource({
          store: new ArrayStore({
            data: rows,
            key: "EVRAKNO",
          }),
        });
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
