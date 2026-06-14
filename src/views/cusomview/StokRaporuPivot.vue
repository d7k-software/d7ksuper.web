<template>
  <div class="vx-row">
    <div class="vx-col w-full">
      <div ref="gridWrapper">
      <DxDataGrid ref="grid" :data-source="rows" :columns="columns" :show-borders="true" :column-auto-width="false"
        :row-alternation-enabled="true" :allow-column-resizing="true" :word-wrap-enabled="true" :height="gridHeight"
        column-resizing-mode="widget" :on-cell-prepared="onCellPrepared"
        @context-menu-preparing="onContextMenuPreparing"
        @toolbar-preparing="onToolbarPreparing">
        <DxFilterRow :visible="true" />
        <DxHeaderFilter :visible="true" />
        <!-- başlıkta liste filtre -->
        <DxFilterPanel :visible="true" />
        <DxPager :show-page-size-selector="true" :show-info="true" />
        <!-- ✦✦ KOLON SEÇİCİ (drag-and-drop + arama) -->
        <DxColumnChooser :enabled="true" :allow-search="true" mode="dragAndDrop" />

        <!-- ✦✦ EXCEL’E AKTAR -->
        <DxExport :enabled="true" :allow-export-selected-data="false" />

        <DxStateStoring :enabled="false" />
      </DxDataGrid>
      </div>
    </div>
  </div>
</template>

<script>
import DxDataGrid, {
  DxFilterRow,
  DxPager,
  DxHeaderFilter,
  DxFilterPanel,
  DxColumnChooser,
  DxExport,
  DxStateStoring,
} from "devextreme-vue/data-grid";
import contextMenu from "../ui-elements/MixingMenu";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";
export default {
  mixins: [contextMenu],
  components: {
    DxDataGrid,
    DxFilterRow,
    DxPager,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxExport,
    DxStateStoring,
  },

  data() {
    return { rows: [], columns: [], gridHeight: 400 };
  },

  computed: {
    baseColumns() {
      return [
        {
          dataField: "KOD",
          caption: "Stok Kodu",
          dataType: "string",
          width: 150,
          visibleIndex: 0,
          fixed: true,
          fixedPosition: "left",
        },
        {
          dataField: "AD",
          caption: "Stok Adı",
          dataType: "string",
          visibleIndex: 1,
          minWidth: 250,
          fixed: true,
          fixedPosition: "left",
          allowHiding: false,
          visible: true,
        },
        {
          dataField: "TOPLAM_STOK",
          caption: "Toplam",
          dataType: "number",
          width: 100,
          format: "#,##0.####",
          alignment: "right",
        },
        {
          dataField: "IUNIT",
          caption: "Birim",
          dataType: "string",
          width: 70,
        },
      ];
    },
  },

  mounted() {
    this.columns = [...this.baseColumns];
    setupContentAreaHeight(this, "gridWrapper", "gridHeight");
    this.$nextTick(() => this.updateGridHeight());
  },
  beforeDestroy() {
    teardownContentAreaHeight(this);
  },

  /* --------------------------- METHODS --------------------------- */
  methods: {
    updateGridHeight() {
      updateContentHeight(this, "gridWrapper", "gridHeight");
    },
    onToolbarPreparing(e) {
      const exportIndex = e.toolbarOptions.items.findIndex(
        (item) => item.name === "exportButton"
      );
      const listeleItem = {
        location: "after",
        widget: "dxButton",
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

      if (exportIndex >= 0) {
        e.toolbarOptions.items.splice(exportIndex, 0, listeleItem);
      } else {
        e.toolbarOptions.items.push(listeleItem);
      }
    },
    async listele() {
      await this.loadData();
    },
    onCellPrepared(e) {
      if (e.rowType !== "data") return; // sadece veri satırı
      if (typeof e.value !== "number") return; // sayısal değilse geç

      /* Stok > 0 ise kalın yaz */
      if (e.value > 0) {
        e.cellElement.style.fontWeight = "bold";
      }
    },
    async loadData() {
      this.$vs.loading();
      try {
        /* 1) Sorguları paralel çek */
        const [pivotResp, depoResp] = await Promise.all([
          this.$http.post("v1/Dynamic/GetQueryReplaceData", {
            queryKey: "StokRaporuPivot",
          }),
          this.$http.post("v1/Dynamic/GetQueryReplaceData", {
            queryKey: "DepotListJson",
          }),
        ]);

        /* ---------- PIVOT ---------- */
        const pivotRows = JSON.parse(pivotResp.data.data.dataJson || "[]");

        /* ---------- DEPO ---------- */
        /* 1. katman: string → obje veya dizi */
        let depoLayer = JSON.parse(depoResp.data.data.dataJson || "[]");

        /* Backend bazen [{ dataJson:"[...]"}] diye tek elemanlı dizi döndürüyor */
        if (
          Array.isArray(depoLayer) &&
          depoLayer.length &&
          depoLayer[0].dataJson
        ) {
          depoLayer = JSON.parse(depoLayer[0].dataJson); // gerçek depo dizisi
        }

        /* Artık depoLayer kesin dizi */
        const depoList = depoLayer
          .filter((d) => d && typeof d.KOD === "string" && d.KOD.trim() !== "")
          .map((d) => ({ KOD: d.KOD.trim(), AD: (d.AD || "").trim() }));

        /* ---------- Harita & Grid ---------- */
        const nameMap = Object.fromEntries(depoList.map((d) => [d.KOD, d.AD]));

        this.columns = [
          ...this.baseColumns,
          ...this.buildDepotColumns(pivotRows, nameMap),
        ];
        this.rows = pivotRows;
      } catch (err) {
        console.error("loadData hatası:", err);
        if (this.$notify && this.$notify.error) {
          this.$notify.error(
            "Veriler alınırken hata oluştu, lütfen tekrar deneyin."
          );
        }
      } finally {
        this.$vs.loading.close();
        this.updateGridHeight();
      }
    },
    /* Depo kolonları (başlık = depo adı) */
    buildDepotColumns(rows, nameMap = {}) {
      if (!rows.length) return [];

      const keys = Object.keys(rows[0])
        .filter((k) => k.startsWith("D"))
        .sort((a, b) => {
          const na = +a.slice(1),
            nb = +b.slice(1);
          return isNaN(na) || isNaN(nb) ? a.localeCompare(b) : na - nb;
        });

      return keys.map((k) => {
        const kod = k.slice(1).trim();
        const ad = nameMap[kod] || kod; // adı yoksa kodu göster
        const dynWidth = Math.max(ad.length * 8 + 24, 80);
        return {
          dataField: k,
          caption: ad,
          dataType: "number",
          minWidth: 80, // daraltma sınırı
          width: dynWidth, // ilk yüklemede genişlik
          format: { type: "fixedPoint", precision: 0 },
          headerCellTemplate(container) {
            container.innerHTML = `<div style="text-align:center;font-weight:bold">${ad}</div>`;
          },
        };
      });
    },
  } /* ←—————— DİKKAT: Burada methods kapanır, fazladan } yok */,
};
</script>

<style>
.dx-datagrid-headers .dx-datagrid-text-content {
  white-space: normal;
  line-height: 1.15;
}
.dinamic-table-listele-button.dx-button-mode-contained {
  background-color: rgba(var(--vs-primary), 1) !important;
  border-color: rgba(var(--vs-primary), 1) !important;
}
.dinamic-table-listele-button.dx-button-mode-contained .dx-button-text,
.dinamic-table-listele-button.dx-button-mode-contained .dx-icon {
  color: #fff !important;
}
.dinamic-table-listele-button.dx-button-mode-contained.dx-state-hover {
  background-color: rgba(var(--vs-primary), 0.85) !important;
  border-color: rgba(var(--vs-primary), 0.85) !important;
}
</style>
