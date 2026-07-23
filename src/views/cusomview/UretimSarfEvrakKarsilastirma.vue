<template>
  <div class="vx-row usek-page-root">
    <div class="vx-col w-full">
      <div class="usek-page">
        <h2 class="usek-title">Üretim Sarf Evrak Karşılaştırma</h2>

        <!-- ÜST BAR -->
        <div class="usek-toolbar">
          <button
            class="btn btn-primary"
            type="button"
            :disabled="loading"
            @click="loadData"
          >
            {{ loading ? "Yükleniyor..." : "Karşılaştırmayı Getir" }}
          </button>

          <div class="usek-toolbar-filters">
            <label for="usekViewFilter" class="usek-filter-label">Görünüm:</label>
            <select
              id="usekViewFilter"
              v-model="viewFilter"
              class="form-control usek-select"
              :disabled="!loaded"
            >
              <option value="SORUNLU">Sadece Sorunlu</option>
              <option value="ALL">Tümü</option>
              <option value="TAM_ESLESTI">Tam Eşleşen</option>
              <option value="ALAN_FARKI">Alan Farkı</option>
              <option value="SADECE_LOGO">Sadece Logo</option>
              <option value="SADECE_D7K">Sadece D7K</option>
              <option value="ANAHTAR_EKSIK">Anahtarı Eksik</option>
              <option value="TEKRARLI_ANAHTAR">Tekrarlı Anahtar</option>
            </select>

            <label for="usekFisTipiFilter" class="usek-filter-label">Fiş Tipi:</label>
            <select
              id="usekFisTipiFilter"
              v-model="fisTipiFilter"
              class="form-control usek-select"
              :disabled="!loaded"
            >
              <option value="ALL">Tümü</option>
              <option value="Üretim Fişi">Üretim Fişi</option>
              <option value="Sarf Fişi">Sarf Fişi</option>
            </select>
          </div>

          <span v-if="loaded" class="usek-loaded-info">
            Görüntülenen: <b>{{ rows.length }}</b> / {{ allRows.length }}
          </span>
        </div>

        <!-- ÖZET KARTLARI -->
        <div v-if="loaded" class="usek-summary-row">
          <div class="usek-summary-card">
            <div class="usek-summary-value">{{ summaryCounts.total }}</div>
            <div class="usek-summary-label">Toplam Karşılaştırma</div>
          </div>
          <div class="usek-summary-card usek-summary-ok">
            <div class="usek-summary-value">{{ summaryCounts.tamEslesen }}</div>
            <div class="usek-summary-label">Tam Eşleşen</div>
          </div>
          <div class="usek-summary-card usek-summary-warn">
            <div class="usek-summary-value">{{ summaryCounts.alanFarki }}</div>
            <div class="usek-summary-label">Alan Farkı</div>
          </div>
          <div class="usek-summary-card usek-summary-logo">
            <div class="usek-summary-value">{{ summaryCounts.sadeceLogo }}</div>
            <div class="usek-summary-label">Sadece Logo</div>
          </div>
          <div class="usek-summary-card usek-summary-d7k">
            <div class="usek-summary-value">{{ summaryCounts.sadeceD7k }}</div>
            <div class="usek-summary-label">Sadece D7K</div>
          </div>
          <div class="usek-summary-card usek-summary-key">
            <div class="usek-summary-value">{{ summaryCounts.anahtarEksik }}</div>
            <div class="usek-summary-label">Anahtarı Eksik</div>
          </div>
          <div class="usek-summary-card usek-summary-dup">
            <div class="usek-summary-value">{{ summaryCounts.tekrarliAnahtar }}</div>
            <div class="usek-summary-label">Tekrarlı Anahtar</div>
          </div>
        </div>

        <!-- GRID -->
        <DxDataGrid
          ref="grid"
          class="usek-grid"
          key-expr="ROW_ID"
          :data-source="rows"
          :columns="columns"
          :show-borders="true"
          :column-auto-width="false"
          :row-alternation-enabled="false"
          :allow-column-resizing="true"
          :word-wrap-enabled="true"
          :hover-state-enabled="true"
          height="68vh"
          column-resizing-mode="widget"
          :on-cell-prepared="onCellPrepared"
          :on-row-prepared="onRowPrepared"
          @context-menu-preparing="onContextMenuPreparing"
        >
          <DxSelection mode="single" show-check-boxes-mode="none" />

          <DxFilterRow :visible="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterPanel :visible="true" />

          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />

          <DxColumnChooser :enabled="true" :allow-search="true" mode="dragAndDrop" />
          <DxExport :enabled="true" :allow-export-selected-data="false" />

          <DxColumnFixing :enabled="true" />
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
  DxColumnFixing,
  DxSelection,
} from "devextreme-vue/data-grid";

import contextMenu from "../ui-elements/MixingMenu";

var DURUM_ACIKLAMA_MAP = {
  TAM_ESLESTI: "Logo ve D7K kayıtları eşleşiyor",
  ALAN_FARKI: "Eşleşen evrakta alan farklılıkları var",
  SADECE_LOGO: "Kayıt yalnızca Logo ERP'de bulundu",
  SADECE_D7K: "Kayıt yalnızca D7K'da bulundu",
  ANAHTAR_EKSIK: "DOCTRACKINGNR boş olduğu için kayıt eşleştirilemedi",
  TEKRARLI_ANAHTAR:
    "Aynı DOCTRACKINGNR ile birden fazla kayıt bulundu (veri tutarsızlığı)",
};

var DIFF_FIELD_LABELS = {
  FIS_TIPI: "Fiş Tipi",
  URETIM_EMRI_NO: "Üretim Emri No",
  IS_EMRI_NO: "İş Emri No",
  IS_EMRI_REFNO: "İş Emri Ref No",
  URETIM_EMRI_SATIR_REFNO: "Üretim Emri Satır Ref No",
};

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
  },

  data: function () {
    return {
      allRows: [],
      columns: [],
      loading: false,
      loaded: false,
      viewFilter: "SORUNLU",
      fisTipiFilter: "ALL",
      pageSizes: [25, 50, 100],
      rowIdCounter: 0,
    };
  },

  computed: {
    rows: function () {
      var all = this.allRows || [];
      var view = this.viewFilter || "SORUNLU";
      var fis = this.fisTipiFilter || "ALL";
      var out = [];
      var i;
      var r;

      for (i = 0; i < all.length; i++) {
        r = all[i];
        if (!r) continue;

        if (fis !== "ALL") {
          var logoFis = r.LOGO_FIS_TIPI || "";
          var d7kFis = r.D7K_FIS_TIPI || "";
          var filterFis = r.FIS_TIPI || "";
          if (
            logoFis !== fis &&
            d7kFis !== fis &&
            filterFis !== fis
          ) {
            continue;
          }
        }

        if (view === "ALL") {
          out.push(r);
          continue;
        }

        if (view === "SORUNLU") {
          if (
            r.DURUM === "ALAN_FARKI" ||
            r.DURUM === "SADECE_LOGO" ||
            r.DURUM === "SADECE_D7K" ||
            r.DURUM === "ANAHTAR_EKSIK" ||
            r.DURUM === "TEKRARLI_ANAHTAR"
          ) {
            out.push(r);
          }
          continue;
        }

        if (r.DURUM === view) out.push(r);
      }

      return out;
    },

    summaryCounts: function () {
      var all = this.allRows || [];
      var counts = {
        total: all.length,
        tamEslesen: 0,
        alanFarki: 0,
        sadeceLogo: 0,
        sadeceD7k: 0,
        anahtarEksik: 0,
        tekrarliAnahtar: 0,
      };
      var i;

      for (i = 0; i < all.length; i++) {
        if (all[i].DURUM === "TAM_ESLESTI") counts.tamEslesen++;
        else if (all[i].DURUM === "ALAN_FARKI") counts.alanFarki++;
        else if (all[i].DURUM === "SADECE_LOGO") counts.sadeceLogo++;
        else if (all[i].DURUM === "SADECE_D7K") counts.sadeceD7k++;
        else if (all[i].DURUM === "ANAHTAR_EKSIK") counts.anahtarEksik++;
        else if (all[i].DURUM === "TEKRARLI_ANAHTAR") counts.tekrarliAnahtar++;
      }

      return counts;
    },
  },

  created: function () {
    this.columns = this.buildColumns();
  },

  methods: {
    buildColumns: function () {
      var pairCol = function (dataField, caption, pairClass, width, isD7kEnd) {
        return {
          dataField: dataField,
          caption: caption,
          dataType: "string",
          width: width || 160,
          cssClass: isD7kEnd ? pairClass + " usek-pair-end" : pairClass,
        };
      };

      return [
        {
          dataField: "DURUM_ACIKLAMA",
          caption: "Durum",
          dataType: "string",
          width: 280,
          fixed: true,
          fixedPosition: "left",
          cssClass: "usek-status-col",
        },
        {
          dataField: "FARKLI_ALANLAR",
          caption: "Farklı Alanlar",
          dataType: "string",
          minWidth: 180,
          fixed: true,
          fixedPosition: "left",
          cssClass: "usek-status-col",
        },
        pairCol("LOGO_DOCTRACKINGNR", "Logo DOCTRACKINGNR", "usek-pair-tracking", 170, false),
        pairCol("D7K_DOCTRACKINGNR", "D7K DOCTRACKINGNR", "usek-pair-tracking", 170, true),
        pairCol("LOGO_FIS_TIPI", "Logo Fiş Tipi", "usek-pair-fis", 130, false),
        pairCol("D7K_FIS_TIPI", "D7K Fiş Tipi", "usek-pair-fis", 130, true),
        pairCol("LOGO_URETIM_EMRI_NO", "Logo Üretim Emri No", "usek-pair-uretim", 160, false),
        pairCol("D7K_URETIM_EMRI_NO", "D7K Üretim Emri No", "usek-pair-uretim", 160, true),
        pairCol(
          "LOGO_URETIM_EMRI_SATIR_REFNO",
          "Logo Üretim Emri Satır Ref No",
          "usek-pair-satir",
          200,
          false
        ),
        pairCol(
          "D7K_URETIM_EMRI_SATIR_REFNO",
          "D7K Üretim Emri Satır Ref No",
          "usek-pair-satir",
          200,
          true
        ),
        pairCol("LOGO_IS_EMRI_NO", "Logo İş Emri No", "usek-pair-is-emri", 150, false),
        pairCol("D7K_IS_EMRI_NO", "D7K İş Emri No", "usek-pair-is-emri", 150, true),
        pairCol("LOGO_IS_EMRI_REFNO", "Logo İş Emri Ref No", "usek-pair-is-ref", 160, false),
        pairCol("D7K_IS_EMRI_REFNO", "D7K İş Emri Ref No", "usek-pair-is-ref", 160, true),
        {
          dataField: "LOGO_URETIM_EMRI_REFNO",
          caption: "Logo Üretim Emri Ref No",
          dataType: "string",
          width: 180,
          cssClass: "usek-logo-only-col",
        },
        {
          dataField: "LOGO_EVRAK_NO",
          caption: "Logo Evrak No",
          dataType: "string",
          width: 140,
          cssClass: "usek-logo-only-col",
        },
        {
          dataField: "FIS_TIPI",
          caption: "Fiş Tipi (Filtre)",
          dataType: "string",
          visible: false,
        },
        {
          dataField: "DURUM",
          caption: "Durum Kodu",
          dataType: "string",
          visible: false,
        },
      ];
    },

    safeStr: function (v) {
      if (v === null || v === undefined) return "";
      return String(v);
    },

    normText: function (v) {
      return this.safeStr(v).trim();
    },

    normRef: function (v) {
      return this.normText(v);
    },

    normDocTracking: function (v) {
      return this.normText(v).toUpperCase();
    },

    normalizeFisTipi: function (v) {
      var raw = this.normText(v);
      if (!raw) return "";

      var s = raw.toUpperCase();
      s = s
        .replace(/İ/g, "I")
        .replace(/Ş/g, "S")
        .replace(/Ü/g, "U")
        .replace(/Ö/g, "O")
        .replace(/Ç/g, "C")
        .replace(/Ğ/g, "G");

      if (s.indexOf("SARF") >= 0) return "Sarf Fişi";
      if (s.indexOf("URETIM") >= 0 || s.indexOf("ÜRET") >= 0) return "Üretim Fişi";

      return raw;
    },

    parseQueryJson: function (resp) {
      var raw = "[]";
      try {
        raw =
          resp && resp.data && resp.data.data && resp.data.data.dataJson
            ? resp.data.data.dataJson
            : "[]";
      } catch (e1) {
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

      if (!Array.isArray(layer)) return [];
      return layer;
    },

    normalizeLogoRecord: function (raw) {
      var r = raw || {};
      return {
        URETIM_EMRI_NO: this.normRef(r.URETIM_EMRI_NO),
        URETIM_EMRI_REFNO: this.normRef(r.URETIM_EMRI_REFNO),
        URETIM_EMRI_SATIR_REFNO: this.normRef(r.URETIM_EMRI_SATIR_REFNO),
        IS_EMRI_NO: this.normRef(r.IS_EMRI_NO),
        IS_EMRI_REFNO: this.normRef(r.IS_EMRI_REFNO),
        DOCTRACKINGNR: this.normText(r.DOCTRACKINGNR),
        DOCTRACKINGNR_KEY: this.normDocTracking(r.DOCTRACKINGNR),
        EVRAK_NO: this.normText(r.EVRAK_NO),
        FIS_TIPI: this.normalizeFisTipi(r.FIS_TIPI),
      };
    },

    normalizeD7kRecord: function (raw) {
      var r = raw || {};
      return {
        URETIM_EMRI_NO: this.normRef(r.URETIM_EMRI_NO),
        URETIM_EMRI_SATIR_REFNO: this.normRef(r.URETIM_EMRI_SATIR_REFNO),
        IS_EMRI_NO: this.normRef(r.IS_EMRI_NO),
        IS_EMRI_REFNO: this.normRef(r.IS_EMRI_REFNO),
        DOCTRACKINGNR: this.normText(r.DOCTRACKINGNR),
        DOCTRACKINGNR_KEY: this.normDocTracking(r.DOCTRACKINGNR),
        FIS_TIPI: this.normalizeFisTipi(r.FIS_TIPI),
      };
    },

    getDocTrackingKey: function (rec) {
      if (!rec) return "";
      return rec.DOCTRACKINGNR_KEY || "";
    },

    nextRowId: function () {
      this.rowIdCounter += 1;
      return "usek-row-" + this.rowIdCounter;
    },

    compareMatchedRecords: function (logoRec, d7kRec) {
      var diffFisTipi = logoRec.FIS_TIPI !== d7kRec.FIS_TIPI;
      var diffUretim = logoRec.URETIM_EMRI_NO !== d7kRec.URETIM_EMRI_NO;
      var diffIsEmri = logoRec.IS_EMRI_NO !== d7kRec.IS_EMRI_NO;
      var diffIsRef = logoRec.IS_EMRI_REFNO !== d7kRec.IS_EMRI_REFNO;
      var diffSatirRef =
        logoRec.URETIM_EMRI_SATIR_REFNO !== d7kRec.URETIM_EMRI_SATIR_REFNO;

      var hasDiff =
        diffFisTipi || diffUretim || diffIsEmri || diffIsRef || diffSatirRef;

      return {
        hasDiff: hasDiff,
        DIFF_FIS_TIPI: diffFisTipi,
        DIFF_URETIM_EMRI_NO: diffUretim,
        DIFF_IS_EMRI_NO: diffIsEmri,
        DIFF_IS_EMRI_REFNO: diffIsRef,
        DIFF_URETIM_EMRI_SATIR_REFNO: diffSatirRef,
      };
    },

    buildDiffLabels: function (diffFlags) {
      var labels = [];
      if (diffFlags.DIFF_FIS_TIPI) labels.push(DIFF_FIELD_LABELS.FIS_TIPI);
      if (diffFlags.DIFF_URETIM_EMRI_NO) labels.push(DIFF_FIELD_LABELS.URETIM_EMRI_NO);
      if (diffFlags.DIFF_IS_EMRI_NO) labels.push(DIFF_FIELD_LABELS.IS_EMRI_NO);
      if (diffFlags.DIFF_IS_EMRI_REFNO) labels.push(DIFF_FIELD_LABELS.IS_EMRI_REFNO);
      if (diffFlags.DIFF_URETIM_EMRI_SATIR_REFNO) {
        labels.push(DIFF_FIELD_LABELS.URETIM_EMRI_SATIR_REFNO);
      }
      return labels.join(", ");
    },

    resolveFilterFisTipi: function (logoRec, d7kRec) {
      if (logoRec && logoRec.FIS_TIPI) return logoRec.FIS_TIPI;
      if (d7kRec && d7kRec.FIS_TIPI) return d7kRec.FIS_TIPI;
      return "";
    },

    buildResultRow: function (logoRec, d7kRec, durum, diffFlags) {
      var flags = diffFlags || {
        DIFF_FIS_TIPI: false,
        DIFF_URETIM_EMRI_NO: false,
        DIFF_IS_EMRI_NO: false,
        DIFF_IS_EMRI_REFNO: false,
        DIFF_URETIM_EMRI_SATIR_REFNO: false,
      };

      var farkliAlanlar = "";
      if (durum === "ALAN_FARKI") {
        farkliAlanlar = this.buildDiffLabels(flags);
      } else if (durum === "TEKRARLI_ANAHTAR") {
        farkliAlanlar = "Tekrarlı DOCTRACKINGNR";
      }

      return {
        ROW_ID: this.nextRowId(),
        DURUM: durum,
        DURUM_ACIKLAMA: DURUM_ACIKLAMA_MAP[durum] || durum,
        FIS_TIPI: this.resolveFilterFisTipi(logoRec, d7kRec),
        LOGO_FIS_TIPI: logoRec ? logoRec.FIS_TIPI : "",
        D7K_FIS_TIPI: d7kRec ? d7kRec.FIS_TIPI : "",
        FARKLI_ALANLAR: farkliAlanlar,
        LOGO_DOCTRACKINGNR: logoRec ? logoRec.DOCTRACKINGNR : "",
        D7K_DOCTRACKINGNR: d7kRec ? d7kRec.DOCTRACKINGNR : "",
        LOGO_EVRAK_NO: logoRec ? logoRec.EVRAK_NO : "",
        LOGO_URETIM_EMRI_NO: logoRec ? logoRec.URETIM_EMRI_NO : "",
        LOGO_URETIM_EMRI_REFNO: logoRec ? logoRec.URETIM_EMRI_REFNO : "",
        LOGO_URETIM_EMRI_SATIR_REFNO: logoRec ? logoRec.URETIM_EMRI_SATIR_REFNO : "",
        LOGO_IS_EMRI_NO: logoRec ? logoRec.IS_EMRI_NO : "",
        LOGO_IS_EMRI_REFNO: logoRec ? logoRec.IS_EMRI_REFNO : "",
        D7K_URETIM_EMRI_NO: d7kRec ? d7kRec.URETIM_EMRI_NO : "",
        D7K_URETIM_EMRI_SATIR_REFNO: d7kRec ? d7kRec.URETIM_EMRI_SATIR_REFNO : "",
        D7K_IS_EMRI_NO: d7kRec ? d7kRec.IS_EMRI_NO : "",
        D7K_IS_EMRI_REFNO: d7kRec ? d7kRec.IS_EMRI_REFNO : "",
        DIFF_FIS_TIPI: flags.DIFF_FIS_TIPI,
        DIFF_URETIM_EMRI_NO: flags.DIFF_URETIM_EMRI_NO,
        DIFF_IS_EMRI_NO: flags.DIFF_IS_EMRI_NO,
        DIFF_IS_EMRI_REFNO: flags.DIFF_IS_EMRI_REFNO,
        DIFF_URETIM_EMRI_SATIR_REFNO: flags.DIFF_URETIM_EMRI_SATIR_REFNO,
      };
    },

    buildMatchedRow: function (logoRec, d7kRec) {
      var cmp = this.compareMatchedRecords(logoRec, d7kRec);
      var durum = cmp.hasDiff ? "ALAN_FARKI" : "TAM_ESLESTI";
      return this.buildResultRow(logoRec, d7kRec, durum, cmp);
    },

    pushToGroupMap: function (map, key, rec) {
      if (!key) return;
      if (!map[key]) map[key] = [];
      map[key].push(rec);
    },

    appendDuplicateKeyRows: function (rows, logoGroup, d7kGroup) {
      var i;

      for (i = 0; i < (logoGroup || []).length; i++) {
        rows.push(this.buildResultRow(logoGroup[i], null, "TEKRARLI_ANAHTAR"));
      }
      for (i = 0; i < (d7kGroup || []).length; i++) {
        rows.push(this.buildResultRow(null, d7kGroup[i], "TEKRARLI_ANAHTAR"));
      }
    },

    buildComparisonRows: function (logoRawRows, d7kRawRows) {
      var finalRows = [];
      var logoKeyed = [];
      var d7kKeyed = [];
      var logoEmpty = [];
      var d7kEmpty = [];
      var i;
      var r;
      var key;

      for (i = 0; i < (logoRawRows || []).length; i++) {
        r = this.normalizeLogoRecord(logoRawRows[i]);
        if (!r.DOCTRACKINGNR_KEY) logoEmpty.push(r);
        else logoKeyed.push(r);
      }

      for (i = 0; i < (d7kRawRows || []).length; i++) {
        r = this.normalizeD7kRecord(d7kRawRows[i]);
        if (!r.DOCTRACKINGNR_KEY) d7kEmpty.push(r);
        else d7kKeyed.push(r);
      }

      for (i = 0; i < logoEmpty.length; i++) {
        finalRows.push(this.buildResultRow(logoEmpty[i], null, "ANAHTAR_EKSIK"));
      }
      for (i = 0; i < d7kEmpty.length; i++) {
        finalRows.push(this.buildResultRow(null, d7kEmpty[i], "ANAHTAR_EKSIK"));
      }

      var logoGroups = {};
      var d7kGroups = {};
      var allKeys = {};
      var keys = [];

      for (i = 0; i < logoKeyed.length; i++) {
        key = this.getDocTrackingKey(logoKeyed[i]);
        this.pushToGroupMap(logoGroups, key, logoKeyed[i]);
      }
      for (i = 0; i < d7kKeyed.length; i++) {
        key = this.getDocTrackingKey(d7kKeyed[i]);
        this.pushToGroupMap(d7kGroups, key, d7kKeyed[i]);
      }

      for (key in logoGroups) {
        if (!allKeys[key]) {
          allKeys[key] = 1;
          keys.push(key);
        }
      }
      for (key in d7kGroups) {
        if (!allKeys[key]) {
          allKeys[key] = 1;
          keys.push(key);
        }
      }

      keys.sort(function (a, b) {
        return String(a).localeCompare(String(b));
      });

      for (i = 0; i < keys.length; i++) {
        key = keys[i];
        var logoGroup = logoGroups[key] || [];
        var d7kGroup = d7kGroups[key] || [];
        var logoCount = logoGroup.length;
        var d7kCount = d7kGroup.length;

        if (logoCount > 1 || d7kCount > 1) {
          this.appendDuplicateKeyRows(finalRows, logoGroup, d7kGroup);
          continue;
        }

        if (logoCount === 1 && d7kCount === 1) {
          finalRows.push(this.buildMatchedRow(logoGroup[0], d7kGroup[0]));
        } else if (logoCount === 1 && d7kCount === 0) {
          finalRows.push(this.buildResultRow(logoGroup[0], null, "SADECE_LOGO"));
        } else if (logoCount === 0 && d7kCount === 1) {
          finalRows.push(this.buildResultRow(null, d7kGroup[0], "SADECE_D7K"));
        }
      }

      return finalRows;
    },

    loadData: async function () {
      if (this.loading) return;

      this.loading = true;
      this.loaded = false;
      this.allRows = [];
      this.rowIdCounter = 0;

      try {
        var res = await Promise.all([
          this.$http.post("v1/Dynamic/GetQueryReplaceData", {
            queryKey: "UretimSarfEvrakKarsilastirmasi_LOGO",
          }),
          this.$http.post("v1/Dynamic/GetQueryReplaceData", {
            queryKey: "UretimSarfEvrakKarsilastirmasi_D7K",
          }),
        ]);

        var logoRows = this.parseQueryJson(res[0]);
        var d7kRows = this.parseQueryJson(res[1]);

        this.allRows = this.buildComparisonRows(logoRows, d7kRows);
        this.loaded = true;
        this.viewFilter = "SORUNLU";
      } catch (err) {
        console.error("UretimSarfEvrakKarsilastirma loadData hatası:", err);
        this.allRows = [];
        this.loaded = false;
        if (this.$notify && this.$notify.error) {
          this.$notify.error(
            "Üretim/sarf fişi karşılaştırma verileri alınırken hata oluştu."
          );
        }
      } finally {
        this.loading = false;
      }
    },

    onRowPrepared: function (e) {
      if (!e || e.rowType !== "data" || !e.rowElement || !e.data) return;

      var durum = e.data.DURUM;
      var cls = "";

      if (durum === "TAM_ESLESTI") cls = "usek-row-tam-eslesti";
      else if (durum === "ALAN_FARKI") cls = "usek-row-alan-farki";
      else if (durum === "SADECE_LOGO") cls = "usek-row-sadece-logo";
      else if (durum === "SADECE_D7K") cls = "usek-row-sadece-d7k";
      else if (durum === "ANAHTAR_EKSIK") cls = "usek-row-anahtar-eksik";
      else if (durum === "TEKRARLI_ANAHTAR") cls = "usek-row-tekrarli-anahtar";

      if (cls) e.rowElement.classList.add(cls);
    },

    onCellPrepared: function (e) {
      if (!e || e.rowType !== "data" || !e.cellElement || !e.data) return;

      var df = e.column && e.column.dataField ? e.column.dataField : null;
      if (!df) return;

      var data = e.data;
      var diffMap = {
        LOGO_FIS_TIPI: "DIFF_FIS_TIPI",
        D7K_FIS_TIPI: "DIFF_FIS_TIPI",
        LOGO_URETIM_EMRI_NO: "DIFF_URETIM_EMRI_NO",
        D7K_URETIM_EMRI_NO: "DIFF_URETIM_EMRI_NO",
        LOGO_IS_EMRI_NO: "DIFF_IS_EMRI_NO",
        D7K_IS_EMRI_NO: "DIFF_IS_EMRI_NO",
        LOGO_IS_EMRI_REFNO: "DIFF_IS_EMRI_REFNO",
        D7K_IS_EMRI_REFNO: "DIFF_IS_EMRI_REFNO",
        LOGO_URETIM_EMRI_SATIR_REFNO: "DIFF_URETIM_EMRI_SATIR_REFNO",
        D7K_URETIM_EMRI_SATIR_REFNO: "DIFF_URETIM_EMRI_SATIR_REFNO",
      };

      if (diffMap[df] && data[diffMap[df]]) {
        e.cellElement.classList.add("usek-cell-diff");
      }

      if (df === "DURUM_ACIKLAMA") {
        var durumCls = "";
        if (data.DURUM === "TAM_ESLESTI") durumCls = "usek-status-tam-eslesti";
        else if (data.DURUM === "ALAN_FARKI") durumCls = "usek-status-alan-farki";
        else if (data.DURUM === "SADECE_LOGO") durumCls = "usek-status-sadece-logo";
        else if (data.DURUM === "SADECE_D7K") durumCls = "usek-status-sadece-d7k";
        else if (data.DURUM === "ANAHTAR_EKSIK") durumCls = "usek-status-anahtar-eksik";
        else if (data.DURUM === "TEKRARLI_ANAHTAR") durumCls = "usek-status-tekrarli-anahtar";

        if (durumCls) e.cellElement.classList.add(durumCls);
      }
    },

    onContextMenuPreparing: function (e) {
      if (!e || !e.row || e.row.rowType !== "data" || !e.column) return;

      var df = e.column.dataField;
      if (
        df !== "LOGO_DOCTRACKINGNR" &&
        df !== "D7K_DOCTRACKINGNR" &&
        df !== "LOGO_EVRAK_NO"
      ) {
        return;
      }

      var val = e.row.data ? e.row.data[df] : "";
      if (!val) return;

      var self = this;
      e.items = [
        {
          text: "Kopyala",
          onItemClick: function () {
            if (self.kopyala) {
              self.kopyala({ KOD: String(val).trim() });
            }
          },
        },
      ];
    },
  },
};
</script>

<style scoped>
.usek-page-root {
  margin-top: 4px;
}

.usek-page {
  padding: 16px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  background: #fff;
}

.usek-title {
  margin: 0 0 12px 0;
  font-size: 1.25rem;
  font-weight: 600;
}

.usek-toolbar {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}

.usek-toolbar-filters {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.usek-filter-label {
  margin: 0;
  font-weight: 600;
  white-space: nowrap;
}

.usek-select {
  width: 190px;
  height: 34px;
}

.usek-loaded-info {
  margin-left: auto;
  opacity: 0.85;
  white-space: nowrap;
}

.usek-summary-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 12px;
}

.usek-summary-card {
  min-width: 130px;
  padding: 10px 14px;
  border: 1px solid #dde3ea;
  border-radius: 8px;
  background: #f8fafc;
}

.usek-summary-value {
  font-size: 1.35rem;
  font-weight: 700;
  line-height: 1.2;
}

.usek-summary-label {
  margin-top: 4px;
  font-size: 0.82rem;
  color: #5a6570;
}

.usek-summary-ok {
  background: #eefbf1;
  border-color: #b9e6c3;
}

.usek-summary-warn {
  background: #fff8e8;
  border-color: #f0d59a;
}

.usek-summary-logo {
  background: #fff0f0;
  border-color: #f0bcbc;
}

.usek-summary-d7k {
  background: #eef5ff;
  border-color: #b8cff5;
}

.usek-summary-key {
  background: #f3f0f7;
  border-color: #d5c8e6;
}

.usek-summary-dup {
  background: #fff3e8;
  border-color: #f0c9a8;
}
</style>

<style>
.usek-page-root .usek-grid .dx-datagrid-headers .dx-datagrid-text-content {
  white-space: normal;
  line-height: 1.15;
}

.usek-page-root .usek-grid td.usek-pair-tracking,
.usek-page-root .usek-grid .dx-header-row td.usek-pair-tracking,
.usek-page-root .usek-grid .dx-datagrid-filter-row td.usek-pair-tracking {
  background-color: #eaf4ff;
}

.usek-page-root .usek-grid td.usek-pair-fis,
.usek-page-root .usek-grid .dx-header-row td.usek-pair-fis,
.usek-page-root .usek-grid .dx-datagrid-filter-row td.usek-pair-fis {
  background-color: #f3edff;
}

.usek-page-root .usek-grid td.usek-pair-uretim,
.usek-page-root .usek-grid .dx-header-row td.usek-pair-uretim,
.usek-page-root .usek-grid .dx-datagrid-filter-row td.usek-pair-uretim {
  background-color: #eaf8ee;
}

.usek-page-root .usek-grid td.usek-pair-satir,
.usek-page-root .usek-grid .dx-header-row td.usek-pair-satir,
.usek-page-root .usek-grid .dx-datagrid-filter-row td.usek-pair-satir {
  background-color: #fff8d9;
}

.usek-page-root .usek-grid td.usek-pair-is-emri,
.usek-page-root .usek-grid .dx-header-row td.usek-pair-is-emri,
.usek-page-root .usek-grid .dx-datagrid-filter-row td.usek-pair-is-emri {
  background-color: #fff0df;
}

.usek-page-root .usek-grid td.usek-pair-is-ref,
.usek-page-root .usek-grid .dx-header-row td.usek-pair-is-ref,
.usek-page-root .usek-grid .dx-datagrid-filter-row td.usek-pair-is-ref {
  background-color: #ffedf3;
}

.usek-page-root .usek-grid td.usek-pair-end,
.usek-page-root .usek-grid .dx-header-row td.usek-pair-end,
.usek-page-root .usek-grid .dx-datagrid-filter-row td.usek-pair-end {
  border-right: 2px solid #7f8c98;
}

.usek-page-root .usek-grid td.usek-logo-only-col,
.usek-page-root .usek-grid .dx-header-row td.usek-logo-only-col,
.usek-page-root .usek-grid .dx-datagrid-filter-row td.usek-logo-only-col {
  background-color: #f8fafc;
}

.usek-page-root .usek-grid td.usek-cell-diff {
  background-color: #ffd36a !important;
  color: #6b3d00;
  font-weight: 700;
}

/* Durum satır renkleri: sabit kolonlar + yalnız Logo kolonları */
.usek-page-root .usek-grid .usek-row-tam-eslesti > td.usek-status-col,
.usek-page-root .usek-grid .usek-row-tam-eslesti > td.usek-logo-only-col {
  background-color: #e8f8ec;
}

.usek-page-root .usek-grid .usek-row-alan-farki > td.usek-status-col,
.usek-page-root .usek-grid .usek-row-alan-farki > td.usek-logo-only-col {
  background-color: #fff4df;
}

.usek-page-root .usek-grid .usek-row-sadece-logo > td.usek-status-col,
.usek-page-root .usek-grid .usek-row-sadece-logo > td.usek-logo-only-col {
  background-color: #ffecec;
}

.usek-page-root .usek-grid .usek-row-sadece-d7k > td.usek-status-col,
.usek-page-root .usek-grid .usek-row-sadece-d7k > td.usek-logo-only-col {
  background-color: #e8f1ff;
}

.usek-page-root .usek-grid .usek-row-anahtar-eksik > td.usek-status-col,
.usek-page-root .usek-grid .usek-row-anahtar-eksik > td.usek-logo-only-col {
  background-color: #f0edf5;
}

.usek-page-root .usek-grid .usek-row-tekrarli-anahtar > td.usek-status-col,
.usek-page-root .usek-grid .usek-row-tekrarli-anahtar > td.usek-logo-only-col {
  background-color: #fff0e6;
}

.usek-page-root
  .usek-grid
  .dx-datagrid-rowsview
  .dx-row.dx-state-hover.usek-row-tam-eslesti
  > td.usek-status-col,
.usek-page-root
  .usek-grid
  .dx-datagrid-rowsview
  .dx-row.dx-state-hover.usek-row-tam-eslesti
  > td.usek-logo-only-col {
  background-color: #d8f2de;
}

.usek-page-root
  .usek-grid
  .dx-datagrid-rowsview
  .dx-row.dx-state-hover.usek-row-alan-farki
  > td.usek-status-col,
.usek-page-root
  .usek-grid
  .dx-datagrid-rowsview
  .dx-row.dx-state-hover.usek-row-alan-farki
  > td.usek-logo-only-col {
  background-color: #ffe9c2;
}

.usek-page-root
  .usek-grid
  .dx-datagrid-rowsview
  .dx-row.dx-state-hover.usek-row-sadece-logo
  > td.usek-status-col,
.usek-page-root
  .usek-grid
  .dx-datagrid-rowsview
  .dx-row.dx-state-hover.usek-row-sadece-logo
  > td.usek-logo-only-col {
  background-color: #ffd9d9;
}

.usek-page-root
  .usek-grid
  .dx-datagrid-rowsview
  .dx-row.dx-state-hover.usek-row-sadece-d7k
  > td.usek-status-col,
.usek-page-root
  .usek-grid
  .dx-datagrid-rowsview
  .dx-row.dx-state-hover.usek-row-sadece-d7k
  > td.usek-logo-only-col {
  background-color: #d6e6ff;
}

.usek-page-root
  .usek-grid
  .dx-datagrid-rowsview
  .dx-row.dx-state-hover.usek-row-anahtar-eksik
  > td.usek-status-col,
.usek-page-root
  .usek-grid
  .dx-datagrid-rowsview
  .dx-row.dx-state-hover.usek-row-anahtar-eksik
  > td.usek-logo-only-col {
  background-color: #e4deec;
}

.usek-page-root
  .usek-grid
  .dx-datagrid-rowsview
  .dx-row.dx-state-hover.usek-row-tekrarli-anahtar
  > td.usek-status-col,
.usek-page-root
  .usek-grid
  .dx-datagrid-rowsview
  .dx-row.dx-state-hover.usek-row-tekrarli-anahtar
  > td.usek-logo-only-col {
  background-color: #ffe3cf;
}

.usek-page-root .usek-grid .usek-status-tam-eslesti {
  font-weight: 600;
}

.usek-page-root .usek-grid .usek-status-alan-farki {
  font-weight: 600;
}

.usek-page-root .usek-grid .usek-status-sadece-logo {
  font-weight: 600;
}

.usek-page-root .usek-grid .usek-status-sadece-d7k {
  font-weight: 600;
}

.usek-page-root .usek-grid .usek-status-anahtar-eksik {
  font-weight: 600;
}

.usek-page-root .usek-grid .usek-status-tekrarli-anahtar {
  font-weight: 600;
}
</style>
