<template>
  <div class="vx-row">
    <div class="vx-col w-full">

      <!-- ÜST BAR -->
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
        <button
          class="btn btn-primary"
          type="button"
          :disabled="loading"
          @click="loadData"
        >
          {{ loading ? "Yükleniyor..." : "Karşılaştırmayı Getir" }}
        </button>

        <span v-if="loaded" style="opacity:.8;">
          Kayıt: <b>{{ rows.length }}</b>
        </span>

        <div style="margin-left:auto;display:flex;align-items:center;gap:8px;">
          <label for="depotView" style="margin:0;font-weight:600;">
            Depo Gösterimi:
          </label>

          <select
            id="depotView"
            v-model="depotView"
            class="form-control"
            style="width:230px;height:34px;"
            :disabled="!loaded"
            @change="applyDepotView"
          >
            <option value="ALL">Tümü</option>
            <option value="M">Müşteri Depoları</option>
            <option value="L">D7K Lokal Depoları</option>
            <option value="F">Stok Farkı Olan Depolar</option>
          </select>
        </div>
      </div>

      <DxDataGrid
        ref="grid"
        key-expr="KOD"
        :data-source="rows"
        :columns="columns"
        :show-borders="true"
        :column-auto-width="false"
        :row-alternation-enabled="true"
        :allow-column-resizing="true"
        :word-wrap-enabled="true"
        :hover-state-enabled="true"
        height="65vh"
        column-resizing-mode="widget"
        :on-cell-prepared="onCellPrepared"
        @context-menu-preparing="onContextMenuPreparing"
      >
        <DxSelection
          mode="single"
          show-check-boxes-mode="none"
        />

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
            @click.stop="selectAndOpenDetail(String(cell.data.KOD).trim())"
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
  DxSelection,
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
    DxSelection,
    DxPopup,
  },

  data: function () {
    return {
      rows: [],
      columns: [],

      loading: false, // <-- eklendi
      loaded: false,  // <-- eklendi

      depotView: "ALL",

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

    selectAndOpenDetail: function (kod) {
      var grid =
        this.$refs.grid && this.$refs.grid.instance
          ? this.$refs.grid.instance
          : null;

      if (grid && kod) {
        grid.selectRows([kod], false);
      }

      this.openDetail(kod);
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

      var makeCol = function (
        dataField,
        prefix,
        capBase,
        bandClass,
        borderClass
      ) {
        var cap = prefix + " " + capBase;
        var dynWidth = Math.max(cap.length * 8 + 24, 110);

        return {
          dataField: dataField,
          caption: cap,
          dataType: "number",
          minWidth: 90,
          width: dynWidth,
          format: {
            type: "fixedPoint",
            precision: 0,
          },
          alignment: "right",

          // Depo blok rengini ve sınırını kolona uygula
          cssClass:
            bandClass +
            (borderClass ? " " + borderClass : ""),

          headerCellTemplate: function (container) {
            container.innerHTML =
              '<div class="depot-header-content">' +
              cap +
              "</div>";
          },
        };
      };

      for (i = 0; i < allDepotKeys.length; i++) {
        dk = allDepotKeys[i];
        kod = String(dk).slice(1).trim();

        captionBase =
          mapL && mapL[kod]
            ? mapL[kod]
            : mapM && mapM[kod]
              ? mapM[kod]
              : kod;

        // Depolar sırayla X-Y-X-Y rengini alır.
        var bandClass =
          i % 2 === 0
            ? "depot-band-x"
            : "depot-band-y";

        // Aynı deponun L-M-F kolonları aynı renkte
        cols.push(
          makeCol(
            "L_D" + kod,
            "L",
            captionBase,
            bandClass,
            "depot-band-start"
          )
        );

        cols.push(
          makeCol(
            "M_D" + kod,
            "M",
            captionBase,
            bandClass,
            ""
          )
        );

        cols.push(
          makeCol(
            "F_D" + kod,
            "F",
            captionBase,
            bandClass,
            "depot-band-end"
          )
        );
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

        this.columns = this.baseColumns
          .concat(depotCompareCols)
          .concat([actionCol]);

        this.rows = mergedRows;
        this.loaded = true;

        this.$nextTick(function () {
          this.applyDepotView();
        });
      } catch (err) {
        console.error("loadData hatası:", err);
        if (this.$notify && this.$notify.error) {
          this.$notify.error("Veriler alınırken hata oluştu, lütfen tekrar deneyin.");
        }
      } finally {
        this.loading = false;
      }
    },

    applyDepotView: async function () {
      var grid =
        this.$refs.grid && this.$refs.grid.instance
          ? this.$refs.grid.instance
          : null;

      if (!grid) return;

      var selectedView = this.depotView || "ALL";
      var filteredRows = this.rows || [];
      var visibleDepotSet = {};
      var EPS = 0.0001;
      var i;

      // -------------------------------------------------------
      // M, L veya F görünümünde gridde uygulanmış kriterlere
      // uyan bütün satırları al.
      // -------------------------------------------------------
      if (
        selectedView === "M" ||
        selectedView === "L" ||
        selectedView === "F"
      ) {
        try {
          var combinedFilter = grid.getCombinedFilter(true);
          var store = grid.getDataSource().store();

          if (combinedFilter && store && store.load) {
            var loadResult = await store.load({
              filter: combinedFilter,
            });

            if (Array.isArray(loadResult)) {
              filteredRows = loadResult;
            } else if (
              loadResult &&
              Array.isArray(loadResult.data)
            ) {
              filteredRows = loadResult.data;
            }
          }
        } catch (filterErr) {
          console.warn(
            "Grid filtresi okunamadı, tüm satırlar dikkate alınacak:",
            filterErr
          );

          filteredRows = this.rows || [];
        }

        // Hangi alanlara bakılacağını belirle.
        var searchPrefix = "";

        if (selectedView === "M") {
          searchPrefix = "M_D";
        } else if (selectedView === "L") {
          searchPrefix = "L_D";
        } else if (selectedView === "F") {
          searchPrefix = "F_D";
        }

        // -------------------------------------------------------
        // Filtrelenmiş satırlar içerisinde stok veya fark bulunan
        // depoları belirle.
        //
        // M seçiliyse: M_D...
        // L seçiliyse: L_D...
        // F seçiliyse: F_D...
        // -------------------------------------------------------
        for (i = 0; i < filteredRows.length; i++) {
          var row = filteredRows[i] || {};
          var field;

          for (field in row) {
            if (
              !Object.prototype.hasOwnProperty.call(row, field)
            ) {
              continue;
            }

            if (field.indexOf(searchPrefix) !== 0) {
              continue;
            }

            var stockValue = this.num(row[field]);

            // Pozitif veya negatif sıfırdan farklı değerler
            // stok bulunan depo olarak kabul edilir.
            if (Math.abs(stockValue) > EPS) {
              var depotNo = field.slice(searchPrefix.length);
              visibleDepotSet[depotNo] = 1;
            }
          }
        }
      }

      var columnCount = grid.columnCount();

      grid.beginUpdate();

      try {
        for (i = 0; i < columnCount; i++) {
          var column = grid.columnOption(i);
          if (!column) continue;

          var dataField = column.dataField;

          // Stok Kodu, Stok Adı, Birim ve Detay kolonlarına dokunma.
          if (!dataField) continue;

          var isLocalTotal = dataField === "L_TOPLAM";
          var isCustomerTotal = dataField === "M_TOPLAM";
          var isDifferenceTotal = dataField === "F_TOPLAM";

          var isTotalColumn =
            isLocalTotal ||
            isCustomerTotal ||
            isDifferenceTotal;

          // Örnek sonuç:
          // L_D100 => ["L_D100", "L", "100"]
          // M_D100 => ["M_D100", "M", "100"]
          // F_D100 => ["F_D100", "F", "100"]
          var depotMatch = /^([LMF])_D(.+)$/.exec(dataField);
          var isDepotColumn = !!depotMatch;

          if (!isTotalColumn && !isDepotColumn) {
            continue;
          }

          var visible = false;

          // -----------------------------------------------------
          // TÜMÜ
          // Bütün L, M ve F depo kolonları gösterilir.
          // -----------------------------------------------------
          if (selectedView === "ALL") {
            visible = true;
          }

          // -----------------------------------------------------
          // D7K LOKAL DEPOLARI
          // Yalnızca filtrelenmiş kayıtlarda L stoku olan depolar.
          // -----------------------------------------------------
          else if (selectedView === "L") {
            if (isLocalTotal) {
              visible = true;
            } else if (
              isDepotColumn &&
              depotMatch[1] === "L"
            ) {
              visible =
                visibleDepotSet[depotMatch[2]] === 1;
            }
          }

          // -----------------------------------------------------
          // MÜŞTERİ DEPOLARI
          // Yalnızca filtrelenmiş kayıtlarda M stoku olan depolar.
          // -----------------------------------------------------
          else if (selectedView === "M") {
            if (isCustomerTotal) {
              visible = true;
            } else if (
              isDepotColumn &&
              depotMatch[1] === "M"
            ) {
              visible =
                visibleDepotSet[depotMatch[2]] === 1;
            }
          }

          // -----------------------------------------------------
          // STOK FARKI OLAN DEPOLAR
          // Fark bulunan deponun L, M ve F kolonları birlikte gelir.
          // -----------------------------------------------------
          else if (selectedView === "F") {
            if (isTotalColumn) {
              visible = true;
            } else if (isDepotColumn) {
              visible =
                visibleDepotSet[depotMatch[2]] === 1;
            }
          }

          grid.columnOption(
            dataField,
            "visible",
            visible
          );
        }
      } finally {
        grid.endUpdate();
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

/* Depo başlık içeriği */
.depot-header-content {
  text-align: center;
  font-weight: bold;
  white-space: normal;
  line-height: 1.15;
}

/* -------------------------------------------------- */
/* X depo grubu: açık mavi                            */
/* Başlık, filtre satırı ve veri satırlarına uygulanır */
/* -------------------------------------------------- */

.dx-datagrid .dx-row > td.depot-band-x {
  background-color: #eef7ff;
}

/* -------------------------------------------------- */
/* Y depo grubu: açık sarı                            */
/* -------------------------------------------------- */

.dx-datagrid .dx-row > td.depot-band-y {
  background-color: #fff8e6;
}

/* Depo grubunun başladığı L kolonuna sol sınır */
.dx-datagrid .dx-row > td.depot-band-start {
  border-left: 2px solid #9aa7b2;
}

/* Depo grubunun bittiği F kolonuna sağ sınır */
.dx-datagrid .dx-row > td.depot-band-end {
  border-right: 2px solid #9aa7b2;
}

/* Başlık kısmında sınırlar daha belirgin olsun */
.dx-datagrid-headers .dx-row > td.depot-band-start {
  border-left: 2px solid #7f8c98;
}

.dx-datagrid-headers .dx-row > td.depot-band-end {
  border-right: 2px solid #7f8c98;
}

/* Mouse üzerine gelindiğinde depo rengi tamamen kaybolmasın */
.dx-datagrid-rowsview
  .dx-row.dx-state-hover
  > td.depot-band-x {
  background-color: #deefff;
}

.dx-datagrid-rowsview
  .dx-row.dx-state-hover
  > td.depot-band-y {
  background-color: #fff0c7;
}

/* Seçilen stok satırının üst ve alt çizgisi */
.dx-datagrid-rowsview
.dx-row.dx-selection
> td {
  box-shadow:
    inset 0 3px 0 #ff8a00,
    inset 0 -3px 0 #ff8a00;
}

/* Satırın başlangıç ve bitiş kenarları */
.dx-datagrid-rowsview
.dx-row.dx-selection
> td:first-child {
  border-left: 3px solid #ff8a00;
}

.dx-datagrid-rowsview
.dx-row.dx-selection
> td:last-child {
  border-right: 3px solid #ff8a00;
}

/* Seçilen satırdaki yazılar biraz daha belirgin */
.dx-datagrid-rowsview
.dx-row.dx-selection
> td {
  font-weight: 600;
}
</style>
