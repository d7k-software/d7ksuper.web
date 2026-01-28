<template>
  <div class="vx-row">
    <div class="vx-col w-full">

      <!-- ÜST BAR -->
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
        <button class="btn btn-primary" type="button" :disabled="loading" @click="loadData">
          {{ loading ? "Yükleniyor..." : "Karşılaştırmayı Getir" }}
        </button>

        <span v-if="loaded" style="opacity:.8;">
          Kayıt: <b>{{ rows.length }}</b>
        </span>
      </div>

      <DxDataGrid ref="grid" :data-source="rows" :columns="columns" :show-borders="true" :column-auto-width="false"
        :row-alternation-enabled="true" :allow-column-resizing="true" :word-wrap-enabled="true" height="65vh"
        column-resizing-mode="widget" :on-cell-prepared="onCellPrepared"
        
        @context-menu-preparing="onContextMenuPreparing">
        <DxFilterRow :visible="true" />
        <DxHeaderFilter :visible="true" />
        <DxFilterPanel :visible="true" />

        <DxPager :show-page-size-selector="true" :show-info="true" />

        <DxColumnChooser :enabled="true" :allow-search="true" mode="dragAndDrop" />
        <DxExport :enabled="true" :allow-export-selected-data="false" />

        <DxColumnFixing :enabled="true" />
        <DxStateStoring :enabled="false" />

<template #detailCell="{ data: cell }">
  <button
    class="btn btn-sm btn-outline-primary"
    type="button"
    :disabled="!cell || !cell.data || !cell.data.KOD"
    @click.stop="openDetail(String(cell.data.KOD).trim())"
  >
    Detay
  </button>
</template>

      </DxDataGrid>

      <!-- DETAY POPUP -->
      <DxPopup :visible="detailVisible" :show-title="true" :title="'Evrak Detay Karşılaştırma - ' + detailKod"
        :width="1100" :height="650" :drag-enabled="true" :hide-on-outside-click="true" @hiding="closeDetail">
        <div style="padding:10px;">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
            <div style="font-weight:bold;">Stok:</div>
            <div>{{ detailKod }}</div>

            <div style="margin-left:auto;">
              <button class="btn btn-sm btn-primary" type="button" :disabled="detailLoading" @click="reloadDetail">
                {{ detailLoading ? "Yükleniyor..." : "Yenile" }}
              </button>
            </div>
          </div>

          <DxDataGrid :data-source="detailRows" :columns="detailColumns" :show-borders="true"
            :row-alternation-enabled="true" :allow-column-resizing="true" :word-wrap-enabled="true" height="520"
            column-resizing-mode="widget" :on-cell-prepared="onDetailCellPrepared">
            <DxFilterRow :visible="true" />
            <DxHeaderFilter :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxPager :show-page-size-selector="true" :show-info="true" />
            <DxExport :enabled="true" :allow-export-selected-data="false" />
          </DxDataGrid>
        </div>
      </DxPopup>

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
  DxColumnFixing,
} from "devextreme-vue/data-grid";

import DxPopup from "devextreme-vue/popup";
import contextMenu from "../ui-elements/MixingMenu";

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
    DxColumnFixing,
    DxPopup,
  },

  data: function () {
    return {
      rows: [],
      columns: [],

      loading: false, // <-- eklendi
      loaded: false,  // <-- eklendi

      detailVisible: false,
      detailLoading: false,
      detailKod: "",
      detailRows: [],
      detailColumns: [
        { dataField: "MODUL", caption: "Modül", dataType: "string", width: 120 },
        { dataField: "LOCAL_EVRAKNO", caption: "Local Evrak No", dataType: "string", width: 170 },
        { dataField: "MUSTERI_EVRAKNO", caption: "Müşteri Evrak No", dataType: "string", width: 170 },
        { dataField: "L_MIKTAR", caption: "Lokal Miktar", dataType: "number", width: 120, alignment: "right", format: "#,##0.####" },
        { dataField: "M_MIKTAR", caption: "Müşteri Miktar", dataType: "number", width: 120, alignment: "right", format: "#,##0.####" },
        { dataField: "F_MIKTAR", caption: "Fark", dataType: "number", width: 120, alignment: "right", format: "#,##0.####" },
      ],
    };
  },

  computed: {
    baseColumns: function () {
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
          dataField: "IUNIT",
          caption: "Birim",
          dataType: "string",
          width: 70,
          fixed: true,
          fixedPosition: "left",
        },

        // Toplamlar
        {
          dataField: "L_TOPLAM",
          caption: "Toplam (Lokal)",
          dataType: "number",
          width: 120,
          format: "#,##0.####",
          alignment: "right",
        },
        {
          dataField: "M_TOPLAM",
          caption: "Toplam (Müşteri)",
          dataType: "number",
          width: 120,
          format: "#,##0.####",
          alignment: "right",
        },
        {
          dataField: "F_TOPLAM",
          caption: "Fark (L-M)",
          dataType: "number",
          width: 120,
          format: "#,##0.####",
          alignment: "right",
        },
      ];
    },
  },

  // mounted: function () {
  //   this.loadData();
  // },

  methods: {

    openDetail: function (kod) {
      alert("Detay KOD: " + kod); // TEST
      this.detailKod = kod;
      this.detailVisible = true;
      this.reloadDetail();
    },
    closeDetail: function () {
      this.detailVisible = false;
      this.detailKod = "";
      this.detailRows = [];
      this.detailLoading = false;
    },
    onDetailCellPrepared: function (e) {
      if (!e || e.rowType !== "data") return;

      var df = (e.column && e.column.dataField) ? e.column.dataField : null;
      if (df !== "F_MIKTAR") return;

      var v = (typeof e.value === "number") ? e.value : Number(e.value || 0);
      if (!isFinite(v)) v = 0;
      if (v === 0) return;

      if (e.cellElement && e.cellElement.style) {
        e.cellElement.style.fontWeight = "bold";
        e.cellElement.style.backgroundColor = (v > 0) ? "#e6ffed" : "#ffecec";
      }
    },

    reloadDetail: async function () {
      if (this.detailLoading) return;
      var kod = this.detailKod;
      if (!kod) return;

      this.detailLoading = true;
      this.detailRows = [];

      try {
        // iki sorgu paralel
        var res = await Promise.all([
          this.$http.post("v1/Dynamic/GetQueryReplaceData", {
            metin1: kod,
            queryKey: "StokRaporuPivotKarsilastirmaLokalDetay",
          }),
          this.$http.post("v1/Dynamic/GetQueryReplaceData", {
            metin1: kod,
            queryKey: "StokRaporuPivotKarsilastirmaMusteriDetay",
          }),
        ]);

        var lokalResp = res[0];
        var mustResp = res[1];

        var lokalRows = JSON.parse((lokalResp.data.data.dataJson) || "[]");
        var mustRows = JSON.parse((mustResp.data.data.dataJson) || "[]");

        // LOCAL_EVRAKNO bazında topla
        var idxL = {};
        var idxM = {};
        var i, r, key;

        for (i = 0; i < lokalRows.length; i++) {
          r = lokalRows[i] || {};
          key = this.keyOf(r.LOCAL_EVRAKNO);
          if (!key) continue;

          if (!idxL[key]) {
            idxL[key] = {
              MODUL: this.safeStr(r.MODUL),
              LOCAL_EVRAKNO: key,
              MUSTERI_EVRAKNO: this.safeStr(r.MUSTERI_EVRAKNO),
              L_MIKTAR: 0,
            };
          }

          idxL[key].L_MIKTAR += this.num(r.MIKTAR);

          if (r.MODUL) idxL[key].MODUL = this.safeStr(r.MODUL);
          if (r.MUSTERI_EVRAKNO) idxL[key].MUSTERI_EVRAKNO = this.safeStr(r.MUSTERI_EVRAKNO);
        }

        for (i = 0; i < mustRows.length; i++) {
          r = mustRows[i] || {};
          key = this.keyOf(r.LOCAL_EVRAKNO);
          if (!key) continue;

          if (!idxM[key]) {
            idxM[key] = {
              LOCAL_EVRAKNO: key,
              MUSTERI_EVRAKNO: this.safeStr(r.MUSTERI_EVRAKNO),
              M_MIKTAR: 0,
            };
          }

          idxM[key].M_MIKTAR += this.num(r.MIKTAR);
          if (r.MUSTERI_EVRAKNO) idxM[key].MUSTERI_EVRAKNO = this.safeStr(r.MUSTERI_EVRAKNO);
        }

        // union keys
        var keySet = {};
        var keys = [];
        var k;

        for (k in idxL) { if (!keySet[k]) { keySet[k] = 1; keys.push(k); } }
        for (k in idxM) { if (!keySet[k]) { keySet[k] = 1; keys.push(k); } }

        // desc sırala
        keys.sort(function (a, b) { return String(b).localeCompare(String(a)); });

        // merge + sadece fark olanlar
        var outRows = [];
        var EPS = 0.0001;

        for (i = 0; i < keys.length; i++) {
          k = keys[i];

          var L = idxL[k] || {};
          var M = idxM[k] || {};

          var row = {
            MODUL: this.safeStr(this.firstNonNull(L.MODUL, "")),
            LOCAL_EVRAKNO: k,
            MUSTERI_EVRAKNO: this.safeStr(this.firstNonNull(L.MUSTERI_EVRAKNO, M.MUSTERI_EVRAKNO, "")),
            L_MIKTAR: this.num(L.L_MIKTAR),
            M_MIKTAR: this.num(M.M_MIKTAR),
          };

          row.F_MIKTAR = row.L_MIKTAR - row.M_MIKTAR;

          if (Math.abs(row.F_MIKTAR) > EPS) outRows.push(row);
        }

        this.detailRows = outRows;
      } catch (err) {
        console.error("reloadDetail hatası:", err);
        if (this.$notify && this.$notify.error) {
          this.$notify.error("Detay verileri alınırken hata oluştu.");
        }
      } finally {
        this.detailLoading = false;
      }
    },

    // -------- helpers (eski JS uyumlu) --------
    safeStr: function (v) {
      if (v === null || v === undefined) return "";
      return String(v);
    },
    firstNonNull: function () {
      var i;
      for (i = 0; i < arguments.length; i++) {
        if (arguments[i] !== null && arguments[i] !== undefined) return arguments[i];
      }
      return null;
    },
    num: function (v) {
      if (typeof v === "number") return v;
      if (v === null || v === undefined || v === "") return 0;
      var n = Number(v);
      return isFinite(n) ? n : 0;
    },
    keyOf: function (v) {
      return this.safeStr(v).trim();
    },

    // -------- UI: fark kolonlarını vurgula --------
    onCellPrepared: function (e) {
      if (!e || e.rowType !== "data") return;

      var df = (e.column && e.column.dataField) ? e.column.dataField : null;
      if (!df || typeof df !== "string") return;

      var v = (typeof e.value === "number") ? e.value : Number(e.value || 0);
      if (!isFinite(v)) v = 0;

      // F_ kolonları
      if (df.indexOf("F_") === 0) {
        if (v === 0) return;
        if (e.cellElement && e.cellElement.style) {
          e.cellElement.style.fontWeight = "bold";
          e.cellElement.style.backgroundColor = (v > 0) ? "#e6ffed" : "#ffecec";
        }
        return;
      }

      // opsiyonel: L_/M_ pozitifse bold
      if ((df.indexOf("L_") === 0 || df.indexOf("M_") === 0) && v > 0) {
        if (e.cellElement && e.cellElement.style) {
          e.cellElement.style.fontWeight = "bold";
        }
      }
    },

    // -------- depo json parse --------
    parseDepotJson: function (resp) {
      var raw = "[]";
      try {
        raw = (resp && resp.data && resp.data.data && resp.data.data.dataJson) ? resp.data.data.dataJson : "[]";
      } catch (e) {
        raw = "[]";
      }

      var layer;
      try {
        layer = JSON.parse(raw || "[]");
      } catch (e2) {
        layer = [];
      }

      if (Array.isArray(layer) && layer.length && layer[0] && layer[0].dataJson) {
        try {
          layer = JSON.parse(layer[0].dataJson);
        } catch (e3) {
          layer = [];
        }
      }

      var out = [];
      var i, d, kod, ad;
      for (i = 0; i < (layer || []).length; i++) {
        d = layer[i];
        if (!d) continue;
        kod = (typeof d.KOD === "string") ? d.KOD.trim() : "";
        if (!kod) continue;
        ad = (d.AD !== null && d.AD !== undefined) ? String(d.AD).trim() : "";
        out.push({ KOD: kod, AD: ad });
      }
      return out;
    },

    // -------- depo kolon anahtarları --------
    getDepotKeys: function (rows) {
      if (!rows || !rows.length) return [];
      var keys = Object.keys(rows[0]);
      var out = [];
      var i, k;
      for (i = 0; i < keys.length; i++) {
        k = keys[i];
        if (k && k.indexOf("D") === 0) out.push(k);
      }
      return out;
    },

    sortDepotKeys: function (arr) {
      return arr.sort(function (a, b) {
        var na = Number(a.slice(1));
        var nb = Number(b.slice(1));
        var aNaN = isNaN(na);
        var bNaN = isNaN(nb);
        if (aNaN || bNaN) return String(a).localeCompare(String(b));
        return na - nb;
      });
    },

    // -------- grid kolonları --------
    buildDepotCompareCols: function (allDepotKeys, mapL, mapM) {
      var cols = [];
      var i, dk, kod, captionBase;

      var makeCol = function (dataField, prefix, capBase) {
        var cap = prefix + " " + capBase;
        var dynWidth = Math.max(cap.length * 8 + 24, 110);
        return {
          dataField: dataField,
          caption: cap,
          dataType: "number",
          minWidth: 90,
          width: dynWidth,
          format: { type: "fixedPoint", precision: 0 },
          alignment: "right",
          headerCellTemplate: function (container) {
            container.innerHTML = '<div style="text-align:center;font-weight:bold">' + cap + "</div>";
          },
        };
      };

      for (i = 0; i < allDepotKeys.length; i++) {
        dk = allDepotKeys[i];
        kod = String(dk).slice(1).trim(); // D1 -> 1
        captionBase = (mapL && mapL[kod]) ? mapL[kod] : ((mapM && mapM[kod]) ? mapM[kod] : kod);

        cols.push(makeCol("L_D" + kod, "L", captionBase));
        cols.push(makeCol("M_D" + kod, "M", captionBase));
        cols.push(makeCol("F_D" + kod, "F", captionBase));
      }

      return cols;
    },

    // -------- main load --------
    loadData: async function () {
      if (this.loading) return; // çift tık engeli
      this.loading = true;
      this.loaded = false;

      try {
        // İstersen butona basınca eski veriyi temizleyelim:
        this.rows = [];
        this.columns = this.baseColumns.slice(0);

        var res = await Promise.all([
          // LOKAL
          this.$http.post("v1/Dynamic/GetQueryReplaceData", { queryKey: "StokRaporuPivotKarsilastirmaLokal" }),
          this.$http.post("v1/Dynamic/GetQueryReplaceData", { queryKey: "DepotListJsonKarsilastirmaLokal" }),

          // MÜŞTERİ
          this.$http.post("v1/Dynamic/GetQueryReplaceData", { queryKey: "StokRaporuPivotKarsilastirmaMusteri" }),
          this.$http.post("v1/Dynamic/GetQueryReplaceData", { queryKey: "DepotListJsonKarsilastirmaMusteri" }),
        ]);

        var pivotResp1 = res[0];
        var depoResp1 = res[1];
        var pivotResp2 = res[2];
        var depoResp2 = res[3];

        var lokalRows = JSON.parse((pivotResp1.data.data.dataJson) || "[]");
        var mustRows = JSON.parse((pivotResp2.data.data.dataJson) || "[]");

        var lokalDepo = this.parseDepotJson(depoResp1);
        var mustDepo = this.parseDepotJson(depoResp2);

        var mapL = {};
        var mapM = {};
        var i;

        for (i = 0; i < lokalDepo.length; i++) mapL[lokalDepo[i].KOD] = lokalDepo[i].AD;
        for (i = 0; i < mustDepo.length; i++)  mapM[mustDepo[i].KOD] = mustDepo[i].AD;

        // Depo key union
        var allDepotKeys = [];
        var set = {};
        var dk;

        var keysL = this.getDepotKeys(lokalRows);
        var keysM = this.getDepotKeys(mustRows);

        for (i = 0; i < keysL.length; i++) { dk = keysL[i]; if (!set[dk]) { set[dk] = 1; allDepotKeys.push(dk); } }
        for (i = 0; i < keysM.length; i++) { dk = keysM[i]; if (!set[dk]) { set[dk] = 1; allDepotKeys.push(dk); } }

        this.sortDepotKeys(allDepotKeys);

        // Index by KOD
        var idxL = {};
        var idxM = {};
        var kod;

        for (i = 0; i < lokalRows.length; i++) { kod = this.keyOf(lokalRows[i].KOD); if (kod) idxL[kod] = lokalRows[i]; }
        for (i = 0; i < mustRows.length; i++) { kod = this.keyOf(mustRows[i].KOD); if (kod) idxM[kod] = mustRows[i]; }

        // union kod list
        var kodSet = {};
        var allKods = [];
        var k;

        for (k in idxL) { if (!kodSet[k]) { kodSet[k] = 1; allKods.push(k); } }
        for (k in idxM) { if (!kodSet[k]) { kodSet[k] = 1; allKods.push(k); } }

        allKods.sort(function (a, b) { return String(a).localeCompare(String(b)); });

        // merge + fark
        var mergedRows = [];
        var L, M, out, dNo, lKey, mKey, fKey;

        for (i = 0; i < allKods.length; i++) {
          kod = allKods[i];
          L = idxL[kod] || {};
          M = idxM[kod] || {};

          var AD = this.safeStr(this.firstNonNull(L.AD, M.AD, ""));
          var IUNIT = this.safeStr(this.firstNonNull(L.IUNIT, M.SF_UNIT, M.IUNIT, ""));

          out = {
            KOD: kod,
            AD: AD,
            IUNIT: IUNIT,
            L_TOPLAM: this.num(L.TOPLAM_STOK),
            M_TOPLAM: this.num(M.TOPLAM_STOK),
          };
          out.F_TOPLAM = out.L_TOPLAM - out.M_TOPLAM;

          for (var j = 0; j < allDepotKeys.length; j++) {
            dk = allDepotKeys[j];
            dNo = String(dk).slice(1).trim();

            lKey = "L_D" + dNo;
            mKey = "M_D" + dNo;
            fKey = "F_D" + dNo;

            out[lKey] = this.num(L[dk]);
            out[mKey] = this.num(M[dk]);
            out[fKey] = out[lKey] - out[mKey];
          }

          // sadece fark olanlar
          var EPS = 0.0001;
          var hasDiff = (Math.abs(out.F_TOPLAM) > EPS);

          if (!hasDiff) {
            for (var j2 = 0; j2 < allDepotKeys.length; j2++) {
              var dk2 = allDepotKeys[j2];
              var dNo2 = String(dk2).slice(1).trim();
              var fKey2 = "F_D" + dNo2;
              if (Math.abs(out[fKey2] || 0) > EPS) { hasDiff = true; break; }
            }
          }

          if (hasDiff) mergedRows.push(out);
        }

        var depotCompareCols = this.buildDepotCompareCols(allDepotKeys, mapL, mapM);

        var actionCol = {
          caption: "Detay",
          width: 90,
          fixed: true,
          fixedPosition: "right",
          alignment: "center",
          allowFiltering: false,
          allowSorting: false,
          cellTemplate: "detailCell",
        };

        this.columns = this.baseColumns.concat(depotCompareCols).concat([actionCol]);
        this.rows = mergedRows;

        this.loaded = true;
      } catch (err) {
        console.error("loadData hatası:", err);
        if (this.$notify && this.$notify.error) {
          this.$notify.error("Veriler alınırken hata oluştu, lütfen tekrar deneyin.");
        }
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style>
.dx-datagrid-headers .dx-datagrid-text-content {
  white-space: normal;
  line-height: 1.15;
}
</style>
