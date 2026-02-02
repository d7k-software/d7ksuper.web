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
          <button class="btn btn-sm btn-outline-primary" type="button" :disabled="!cell || !cell.data || !cell.data.KOD"
            @click.stop="openDetail(String(cell.data.KOD).trim())">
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
        { dataField: "MODUL", caption: "Modül", dataType: "string", width: 140 },
        { dataField: "LOCAL_EVRAKNO", caption: "Local Evrak No", dataType: "string", width: 170 },
        { dataField: "MUSTERI_EVRAKNO", caption: "Müşteri Evrak No", dataType: "string", width: 170 },
        { dataField: "AMBCODE", caption: "Depo", dataType: "string", width: 80 },

        // LOKAL
        { dataField: "L_GIRIS", caption: "L Giriş", dataType: "number", width: 110, alignment: "right", format: "#,##0.####" },
        { dataField: "L_CIKIS", caption: "L Çıkış", dataType: "number", width: 110, alignment: "right", format: "#,##0.####" },
        { dataField: "L_NET", caption: "L Net", dataType: "number", width: 110, alignment: "right", format: "#,##0.####" },

        // MÜŞTERİ
        { dataField: "M_GIRIS", caption: "M Giriş", dataType: "number", width: 110, alignment: "right", format: "#,##0.####" },
        { dataField: "M_CIKIS", caption: "M Çıkış", dataType: "number", width: 110, alignment: "right", format: "#,##0.####" },
        { dataField: "M_NET", caption: "M Net", dataType: "number", width: 110, alignment: "right", format: "#,##0.####" },

        // FARK (NET üzerinden)
        { dataField: "F_NET", caption: "Fark (Net)", dataType: "number", width: 120, alignment: "right", format: "#,##0.####" },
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

    detailKeyOf: function (localEvrakNo, musteriEvrakNo, amb) {
      // 1) önce LOCAL
      var e = this.keyOf(localEvrakNo);

      // 2) LOCAL boşsa MUSTERI'ye düş
      if (!e) e = this.keyOf(musteriEvrakNo);

      // ikisi de boşsa key üretme
      if (!e) return "";

      var a = this.keyOf(amb);
      if (!a) a = "0";

      return e + "|" + a; // örn: E000417534|70 veya S0000132756|90
    },

    openDetail: function (kod) {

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
      if (df !== "F_NET") return;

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

        var lokalRows = [];
        var mustRows = [];
        try { lokalRows = JSON.parse((lokalResp.data.data.dataJson) || "[]"); } catch (e1) { lokalRows = []; }
        try { mustRows = JSON.parse((mustResp.data.data.dataJson) || "[]"); } catch (e2) { mustRows = []; }

        console.log("lokalRows =", lokalRows);
        console.log("mustRows  =", mustRows);

        // ---------------------------------------------------------
        // helper: NET'ten giriş/çıkış çıkar
        // ---------------------------------------------------------
        var splitNet = (netVal) => {
          var n = this.num(netVal);
          if (n > 0) return { giris: n, cikis: 0, net: n };
          if (n < 0) return { giris: 0, cikis: Math.abs(n), net: n };
          return { giris: 0, cikis: 0, net: 0 };
        };

        // ---------------------------------------------------------
        // 1) INDEXLER: KEY = (LOCAL varsa LOCAL, yoksa MUSTERI) | AMB
        // ---------------------------------------------------------
        var idxL = {};
        var idxM = {};
        var i, r, key;

        // ---- LOKAL ----
        for (i = 0; i < (lokalRows || []).length; i++) {
          r = lokalRows[i] || {};

          // alanlar
          var localEvrak = this.keyOf(r.LOCAL_EVRAKNO);
          var mustEvrak = this.keyOf(r.MUSTERI_EVRAKNO);
          var amb = this.keyOf(r.AMBCODE);
          if (!amb) amb = "0";

          // KEY üretimi (senin detailKeyOf fonksiyonunla uyumlu)
          key = this.detailKeyOf(localEvrak, mustEvrak, amb);
          if (!key) continue;

          if (!idxL[key]) {
            idxL[key] = {
              KEY: key,
              LOCAL_EVRAKNO: localEvrak,
              MUSTERI_EVRAKNO: mustEvrak,
              AMBCODE: this.num(amb),

              L_GIRIS: 0,
              L_CIKIS: 0,
              L_NET: 0,

              _modSet: {},
            };
          }

          // modül set
          var md = this.keyOf(r.MODUL);
          if (md) idxL[key]._modSet[md] = 1;

          // evrak no tamamla
          if (mustEvrak && !idxL[key].MUSTERI_EVRAKNO) idxL[key].MUSTERI_EVRAKNO = mustEvrak;
          if (localEvrak && !idxL[key].LOCAL_EVRAKNO) idxL[key].LOCAL_EVRAKNO = localEvrak;

          // NET -> giriş/çıkış
          var sp = splitNet(r.NET_MIKTAR);
          idxL[key].L_GIRIS += sp.giris;
          idxL[key].L_CIKIS += sp.cikis;
          idxL[key].L_NET += sp.net;
        }

        // ---- MÜŞTERİ ----
        for (i = 0; i < (mustRows || []).length; i++) {
          r = mustRows[i] || {};

          var localEvrak2 = this.keyOf(r.LOCAL_EVRAKNO);
          var mustEvrak2 = this.keyOf(r.MUSTERI_EVRAKNO);
          var amb2 = this.keyOf(r.AMBCODE);
          if (!amb2) amb2 = "0";

          key = this.detailKeyOf(localEvrak2, mustEvrak2, amb2);
          if (!key) continue;

          if (!idxM[key]) {
            idxM[key] = {
              KEY: key,
              LOCAL_EVRAKNO: localEvrak2,
              MUSTERI_EVRAKNO: mustEvrak2,
              AMBCODE: this.num(amb2),

              M_GIRIS: 0,
              M_CIKIS: 0,
              M_NET: 0,

              _modSet: {},
            };
          }

          // modül set
          var md2 = this.keyOf(r.MODUL);
          if (md2) idxM[key]._modSet[md2] = 1;

          // evrak no tamamla
          if (mustEvrak2 && !idxM[key].MUSTERI_EVRAKNO) idxM[key].MUSTERI_EVRAKNO = mustEvrak2;
          if (localEvrak2 && !idxM[key].LOCAL_EVRAKNO) idxM[key].LOCAL_EVRAKNO = localEvrak2;

          var sp2 = splitNet(r.NET_MIKTAR);
          idxM[key].M_GIRIS += sp2.giris;
          idxM[key].M_CIKIS += sp2.cikis;
          idxM[key].M_NET += sp2.net;
        }

        // ---------------------------------------------------------
        // 2) UNION KEY LIST
        // ---------------------------------------------------------
        var keySet = {};
        var keys = [];
        var k;

        for (k in idxL) { if (!keySet[k]) { keySet[k] = 1; keys.push(k); } }
        for (k in idxM) { if (!keySet[k]) { keySet[k] = 1; keys.push(k); } }

        // sırala: evrak desc, depo asc gibi
        keys.sort(function (a, b) { return String(b).localeCompare(String(a)); });

        // ---------------------------------------------------------
        // 3) MERGE + SADECE FARK OLANLAR (NET farkına göre)
        // ---------------------------------------------------------
        var outRows = [];
        var EPS = 0.0001;

        for (i = 0; i < keys.length; i++) {
          k = keys[i];

          var L = idxL[k] || {};
          var M = idxM[k] || {};

          // MODUL: L varsa L, yoksa M
          var modSet =
            (L && L._modSet && Object.keys(L._modSet).length) ? L._modSet :
              (M && M._modSet && Object.keys(M._modSet).length) ? M._modSet :
                null;

          var modText = modSet ? Object.keys(modSet).sort().join(", ") : "";

          var row = {
            MODUL: modText,
            LOCAL_EVRAKNO: this.safeStr(this.firstNonNull(L.LOCAL_EVRAKNO, M.LOCAL_EVRAKNO, "")),
            MUSTERI_EVRAKNO: this.safeStr(this.firstNonNull(L.MUSTERI_EVRAKNO, M.MUSTERI_EVRAKNO, "")),
            AMBCODE: this.num(this.firstNonNull(L.AMBCODE, M.AMBCODE, 0)),

            L_GIRIS: this.num(L.L_GIRIS),
            L_CIKIS: this.num(L.L_CIKIS),
            L_NET: this.num(L.L_NET),

            M_GIRIS: this.num(M.M_GIRIS),
            M_CIKIS: this.num(M.M_CIKIS),
            M_NET: this.num(M.M_NET),
          };

          row.F_NET = row.L_NET - row.M_NET;

          if (Math.abs(row.F_NET) > EPS) outRows.push(row);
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
      if (this.loading) return;
      this.loading = true;
      this.loaded = false;

      try {
        // temizle
        this.rows = [];
        this.columns = this.baseColumns.slice(0);

        // 4 sorgu paralel
        var res = await Promise.all([
          // LOKAL
          this.$http.post("v1/Dynamic/GetQueryReplaceData", { queryKey: "StokRaporuPivotKarsilastirmaLokal" }),
          this.$http.post("v1/Dynamic/GetQueryReplaceData", { queryKey: "DepotListJsonKarsilastirmaLokal" }),

          // MÜŞTERİ
          this.$http.post("v1/Dynamic/GetQueryReplaceData", { queryKey: "StokRaporuPivotKarsilastirmaMusteri" }),
          this.$http.post("v1/Dynamic/GetQueryReplaceData", { queryKey: "DepotListJsonKarsilastirmaMusteri" }),
        ]);

        var pivotRespL = res[0];
        var depoRespL = res[1];
        var pivotRespM = res[2];
        var depoRespM = res[3];

        // pivot json parse
        var lokalRows = [];
        var mustRows = [];
        try { lokalRows = JSON.parse((pivotRespL.data.data.dataJson) || "[]"); } catch (e1) { lokalRows = []; }
        try { mustRows = JSON.parse((pivotRespM.data.data.dataJson) || "[]"); } catch (e2) { mustRows = []; }

        // depo list parse (senin helper ile)
        var lokalDepo = this.parseDepotJson(depoRespL); // [{KOD:'1',AD:'...'}]
        var mustDepo = this.parseDepotJson(depoRespM);

        // depo ad map
        var mapL = {};
        var mapM = {};
        var i;
        for (i = 0; i < lokalDepo.length; i++) mapL[this.keyOf(lokalDepo[i].KOD)] = this.safeStr(lokalDepo[i].AD);
        for (i = 0; i < mustDepo.length; i++)  mapM[this.keyOf(mustDepo[i].KOD)] = this.safeStr(mustDepo[i].AD);

        // pivot boşsa güvenli çalışsın
        var keysL = this.getDepotKeys(lokalRows || []);
        var keysM = this.getDepotKeys(mustRows || []);

        // depo key union (D1, D2...)
        var allDepotKeys = [];
        var set = {};
        var dk;

        for (i = 0; i < keysL.length; i++) {
          dk = keysL[i];
          if (!set[dk]) { set[dk] = 1; allDepotKeys.push(dk); }
        }
        for (i = 0; i < keysM.length; i++) {
          dk = keysM[i];
          if (!set[dk]) { set[dk] = 1; allDepotKeys.push(dk); }
        }

        this.sortDepotKeys(allDepotKeys);

        // index by KOD
        var idxL = {};
        var idxM = {};
        var kod;

        for (i = 0; i < (lokalRows || []).length; i++) {
          kod = this.keyOf(lokalRows[i] && lokalRows[i].KOD);
          if (kod) idxL[kod] = lokalRows[i];
        }
        for (i = 0; i < (mustRows || []).length; i++) {
          kod = this.keyOf(mustRows[i] && mustRows[i].KOD);
          if (kod) idxM[kod] = mustRows[i];
        }

        // union KOD list
        var kodSet = {};
        var allKods = [];
        var k;

        for (k in idxL) { if (!kodSet[k]) { kodSet[k] = 1; allKods.push(k); } }
        for (k in idxM) { if (!kodSet[k]) { kodSet[k] = 1; allKods.push(k); } }

        allKods.sort(function (a, b) { return String(a).localeCompare(String(b)); });

        // merge
        var mergedRows = [];
        var L, M, out, dNo, lKey, mKey, fKey;

        var EPS = 0.0001;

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

          // depo kolonları
          for (var j = 0; j < allDepotKeys.length; j++) {
            dk = allDepotKeys[j];          // 'D1'
            dNo = String(dk).slice(1).trim(); // '1'

            lKey = "L_D" + dNo;
            mKey = "M_D" + dNo;
            fKey = "F_D" + dNo;

            out[lKey] = this.num(L[dk]);
            out[mKey] = this.num(M[dk]);
            out[fKey] = out[lKey] - out[mKey];
          }

          // sadece fark olanlar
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

        // kolonları üret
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
