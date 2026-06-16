<template>
  <div id="profile-page" style="z-index: 8 !important">
    <!-- COL AREA -->
    <div class="vx-row">
      <div class="vx-col w-full" style="margin-left: 0px">
        <div
          class="vx-row w-full"
          style="width: 100%; margin-left: 0px; margin-top: 0px"
        >
          <div class="vx-col sm:w-1/12 w-full" style="margin-left: 0px">
            <div class="w-full">
              <span class="kriter-label">Stok Kodu</span>
            </div>
            <div class="w-full kriter-input-wrap">
              <vs-input
                v-model="stokkodu"
                label
                class="w-full kriter-input"
                autocomplete="nope"
              />
              <button
                v-if="hasTextKriter(stokkodu)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('stokkodu')"
              >
                ×
              </button>
            </div>
          </div>
          <div class="vx-col sm:w-1/12 w-full" style="margin-left: 0px">
            <div class="w-full">
              <span class="kriter-label">Stok Adı</span>
            </div>
            <div class="w-full kriter-input-wrap">
              <vs-input
                v-model="stokadi"
                label
                class="w-full kriter-input"
                autocomplete="nope"
              />
              <button
                v-if="hasTextKriter(stokadi)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('stokadi')"
              >
                ×
              </button>
            </div>
          </div>
          <div class="vx-col sm:w-2/12 w-full" style="margin-left: 0px">
            <div class="w-full">
              <span class="kriter-label">İş Emri</span>
            </div>
            <div class="w-full kriter-input-wrap">
              <vs-input
                v-model="isemrino"
                label
                class="w-full kriter-input"
                autocomplete="nope"
              />
              <button
                v-if="hasTextKriter(isemrino)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('isemrino')"
              >
                ×
              </button>
            </div>
          </div>
          <div class="vx-col sm:w-1/12 w-full" style="margin-left: 0px">
            <div class="w-full">
              <span class="kriter-label">Lot Numarası</span>
            </div>
            <div class="w-full kriter-input-wrap">
              <vs-input
                v-model="lotnumber"
                label
                class="w-full kriter-input"
                autocomplete="nope"
              />
              <button
                v-if="hasTextKriter(lotnumber)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('lotnumber')"
              >
                ×
              </button>
            </div>
          </div>
          <div class="vx-col sm:w-1/12 w-full" style="margin-left: 0px">
            <div class="w-full">
              <span class="kriter-label">Seri No</span>
            </div>
            <div class="w-full kriter-input-wrap">
              <vs-input
                v-model="serino"
                label
                class="w-full kriter-input"
                autocomplete="nope"
              />
              <button
                v-if="hasTextKriter(serino)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('serino')"
              >
                ×
              </button>
            </div>
          </div>
          <div class="vx-col sm:w-3/12 w-full" style="margin-left: 0px">
            <div class="vx-row">
              <div class="vx-col sm:w-6/12 w-full" style="margin-left: 0px">
                <div class="vx-col w-full">
                  <span
                    class="kriter-label"
                    :class="{ 'kriter-label-error': isKriterLabelError('tarih1') }"
                  >Başlangıç Tarihi</span>
                </div>
                <div class="vx-col w-full">
                  <DxDateBox
                    :value="now"
                    type="date"
                    v-model="tarih1"
                    class="kriter-date-box"
                    style="width: 100% !important"
                    :format="kriterDateFormat"
                    :show-clear-button="true"
                  />
                </div>
              </div>
              <div class="vx-col sm:w-6/12 w-full" style="margin-left: 0px">
                <div class="vx-col w-full">
                  <span
                    class="kriter-label"
                    :class="{ 'kriter-label-error': isKriterLabelError('tarih2') }"
                  >Bitiş Tarihi</span>
                </div>

                <div class="vx-col w-full">
                  <DxDateBox
                    :value="now"
                    type="date"
                    v-model="tarih2"
                    class="kriter-date-box"
                    style="width: 100% !important"
                    :format="kriterDateFormat"
                    :show-clear-button="true"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        class="vx-row w-full"
        style="width: 100%; margin-left: 0px; margin-top: 10px"
      >
        <div class="vx-col w-full" style="margin-left: 0px">
          <div ref="gridWrapper">
          <DxDataGrid
            :data-source="dataSource"
            :height="gridHeight"
            width="100%"
            :word-wrap-enabled="false"
            :columns="columns"
            :show-borders="true"
            :show-row-lines="true"
            :row-alternation-enabled="true"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            :remote-operations="false"
            column-resizing-mode="widget"
            :column-min-width="50"
            @toolbar-preparing="onToolbarPreparing"
          >
            <DxPaging :enabled="true" />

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
            <DxSummary>
              <DxTotalItem
                column="SF_MIKTAR"
                value-format="#,##0.###"
                summary-type="sum"
                display-format="{0}"
                alignment="right"
              />
            </DxSummary>
          </DxDataGrid>
          </div>
        </div>
      </div>
    </div>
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
} from "devextreme-vue/data-grid";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import * as lang from "vuejs-datepicker/src/locale";
import "flatpickr/dist/flatpickr.css";
import DxDateBox from "devextreme-vue/date-box";
import DatePicker from "vue2-datepicker";
import "vue2-datepicker/index.css";
import DateBox from "devextreme/ui/date_box";
import notify from "devextreme/ui/notify";
import moment from "moment";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";

const QR_GENERATOR_API = "https://qrgenerator.d7ksuper.com/api/qr";

const EXCEL_COLUMN_ORDER = [
  "AMBCODE",
  "MODULNAME",
  "EVRAKTIPI",
  "TARIH",
  "SAAT",
  "EVRAKNO",
  "KOD",
  "AD",
  "LOTNO",
  "SERINO",
  "SF_MIKTAR",
  "SF_UNIT",
  "OR_TUTAR",
  "PUNIT",
  "TL_FIYAT",
  "TL_TUTAR",
  "TL_NONMIKTARTUTAR",
  "Durum",
];

const EXCEL_CAPTIONS = {
  AMBCODE: "Depo",
  MODULNAME: "Modül",
  EVRAKTIPI: "Evrak Tipi",
  TARIH: "Tarih",
  SAAT: "Saat",
  EVRAKNO: "EvrakNo",
  KOD: "Stok Kodu",
  __QR__: "Stok Kodu QR",
  AD: "Stok Adı",
  LOTNO: "Lot No",
  SERINO: "Seri No",
  SF_MIKTAR: "Miktar",
  SF_UNIT: "Birim",
  OR_TUTAR: "Tutar",
  PUNIT: "Para Birimi",
  TL_FIYAT: "Birim Maliyet",
  TL_TUTAR: "Maliyet",
  TL_NONMIKTARTUTAR: "Gider",
  Durum: "Durum",
};

export default {
  props: ["comp"],
  components: {
    DxCheckBox,
    DxPopup,
    DxScrollView,
    DxButton,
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
  },
  data() {
    return {
      url: "",
      now: null,
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
      columns: null,
      dataSource: [],
      gridHeight: 400,
      selected: "",
      taskEndPopup: false,
      selectedEndTask: [],
      openPopup: false,
      isShowType: false,
      isNavOpen: false,
      newsData: [],
      details: [],
      wasSidebarOpen: null,
      pageSizes: [20, 50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 500 },
      },
      stokkodu: "",
      lotnumber: "",
      serino: "",
      isemrino: "",
      stokadi: "",
      tarih1: null,
      tarih2: null,
      popupActivo: false,
      popupAdd: false,
      languages: lang,
      kriterShowErrors: false,
      kriterInvalidFields: [],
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
      const exportItem = e.toolbarOptions.items.find(
        (item) => item.name === "exportButton"
      );

      if (
        exportItem &&
        exportItem.options &&
        Array.isArray(exportItem.options.items)
      ) {
        exportItem.options.items.push({
          text: "Qr Excel",
          icon: "xlsxfile",
          onClick: () => this.excelAktar(),
        });
      }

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
    listele() {
      this.ListeleClick2();
    },
    formatDate(newDate) {
      return moment(newDate).format("YYYY-MM-DD");
    },
    hasTextKriter(value) {
      return value != null && String(value).trim() !== "";
    },
    hasDateKriter(value) {
      return value != null && value !== "";
    },
    isKriterEmpty(field) {
      if (field === "tarih1" || field === "tarih2") {
        return !this.hasDateKriter(this[field]);
      }
      return false;
    },
    isKriterLabelError(field) {
      if (!this.kriterShowErrors || !this.kriterInvalidFields.includes(field)) {
        return false;
      }
      return this.isKriterEmpty(field);
    },
    getListeleRequiredKriterler() {
      return ["tarih1", "tarih2"];
    },
    validateListeleKriterler() {
      this.kriterShowErrors = true;
      const required = this.getListeleRequiredKriterler();
      this.kriterInvalidFields = required.filter((field) => this.isKriterEmpty(field));
      return this.kriterInvalidFields.length === 0;
    },
    clearKriter(field) {
      const emptyValues = {
        stokkodu: "",
        stokadi: "",
        isemrino: "",
        lotnumber: "",
        serino: "",
        tarih1: null,
        tarih2: null,
      };

      if (Object.prototype.hasOwnProperty.call(emptyValues, field)) {
        this[field] = emptyValues[field];
      }
    },
    async ListeleClick2() {
      if (!this.validateListeleKriterler()) {
        notify("Tarih Boş Olamaz !", "error", 2000);
        return;
      }

      this.dataSource = [];
      var orgu = "1 = 1 ";
      if (this.stokkodu != "") {
        orgu =
          orgu +
          " and (CASE WHEN STOK00.TEXT_TECH_1 <> '' THEN STOK00.AD ELSE STOK00.KOD END) like '%" +
          this.stokkodu.trim() +
          "%' ";
      }
      if (this.stokadi != "") {
        orgu =
          orgu +
          " and (CASE WHEN STOK00.TEXT_TECH_1 <> '' THEN STOK00.TEXT_TECH_1 ELSE STOK00.AD END) like '%" +
          this.stokadi.trim() +
          "%' ";
      }
      if (this.lotnumber != "") {
        orgu =
          orgu +
          " and (CASE WHEN STOK00.TEXT_TECH_1 <> '' THEN STOK00.TEXT_TECH_1 ELSE STOK10A.LOTNUMBER END) like '%" +
          this.lotnumber.trim() +
          "%' ";
      }
      if (this.serino != "") {
        orgu =
          orgu +
          " and (CASE WHEN STOK00.TEXT_TECH_1 <> '' THEN STOK00.TEXT_TECH_1 ELSE STOK10A.SERINO END) like '%" +
          this.serino.trim() +
          "%' ";
      }
      if (this.isemrino != "") {
        orgu =
          orgu +
          " and (CASE WHEN STOK00.TEXT_TECH_1 <> '' THEN STOK00.TEXT_TECH_1 ELSE STOK20E.REFTEXT02 END) like '%" +
          this.isemrino.trim() +
          "%' ";
      }
      if (this.tarih1 != "" && this.tarih1 != null) {
        orgu =
          orgu + " and STOK10A.TARIH >= '" + dateConvert(this.tarih1) + "' ";
      }
      if (this.tarih2 != "" && this.tarih2 != null) {
        orgu =
          orgu + " and STOK10A.TARIH <= '" + dateConvert(this.tarih2) + "' ";
      }
      this.$vs.loading();
      this.kriterler1 = {
        metin1: orgu,
        queryKey: "StokHareketleriRaporuListele",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.dataSource = JSON.parse(response.data.data.dataJson);
      this.$vs.loading.close();
      this.updateGridHeight();
    },
    buildExcelColumnKeys(sampleRow) {
      const keys = Object.keys(sampleRow || {});
      const ordered = [];
      for (const k of EXCEL_COLUMN_ORDER) {
        if (keys.includes(k)) ordered.push(k);
      }
      for (const k of keys) {
        if (!ordered.includes(k)) ordered.push(k);
      }
      const withQr = [];
      for (const k of ordered) {
        withQr.push(k);
        if (k === "KOD") withQr.push("__QR__");
      }
      return withQr;
    },
    formatExcelDate(val) {
      if (val === null || val === undefined || val === "") return "";
      const m = moment(val);
      return m.isValid() ? m.format("DD.MM.YYYY") : String(val);
    },
    formatExcelCell(field, val) {
      if (field === "TARIH") return this.formatExcelDate(val);
      if (field !== "__QR__" && /MIKTAR/i.test(field)) {
        const n = Number(val);
        if (Number.isNaN(n)) return val;
        return Math.abs(n);
      }
      return val;
    },
    async fetchQrImageBuffer(stokKodu) {
      const text = String(stokKodu || "").trim();
      if (!text) return null;
      const genRes = await fetch(QR_GENERATOR_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ width: 320, height: 320, text }),
      });
      if (!genRes.ok) throw new Error("QR oluşturulamadı");
      const genJson = await genRes.json();
      if (!genJson || !genJson.imageUrl) throw new Error("QR yanıtı geçersiz");
      const imgRes = await fetch(genJson.imageUrl);
      if (!imgRes.ok) throw new Error("QR görseli indirilemedi");
      return imgRes.arrayBuffer();
    },
    async excelAktar() {
      const rows = this.dataSource;
      if (!rows || !Array.isArray(rows) || rows.length === 0) {
        notify("Önce listeleme yapın.", "warning", 2500);
        return;
      }
      this.$vs.loading();
      try {
        const colKeys = this.buildExcelColumnKeys(rows[0]);
        const qrColIndex = colKeys.indexOf("__QR__");
        const qrCache = new Map();

        const uniqueKodlar = [
          ...new Set(
            rows
              .map((r) => String(r.KOD || "").trim())
              .filter((k) => k.length > 0)
          ),
        ];
        for (const kod of uniqueKodlar) {
          if (qrCache.has(kod)) continue;
          try {
            const buf = await this.fetchQrImageBuffer(kod);
            qrCache.set(kod, buf);
          } catch (e) {
            qrCache.set(kod, null);
          }
        }

        const wb = new ExcelJS.Workbook();
        const ws = wb.addWorksheet("Stok Hareket", {
          views: [{ state: "frozen", ySplit: 1 }],
        });

        const headerRow = ws.addRow(colKeys.map((k) => EXCEL_CAPTIONS[k] || k));
        headerRow.font = { bold: true };

        const imageOpts = { width: 70, height: 70 };
        rows.forEach((row, idx) => {
          const excelRowIndex = idx + 2;
          const line = colKeys.map((field) => {
            if (field === "__QR__") return "";
            return this.formatExcelCell(field, row[field]);
          });
          const r = ws.addRow(line);
          r.height = 48;
          if (qrColIndex >= 0) {
            const kod = String(row.KOD || "").trim();
            const buf = kod ? qrCache.get(kod) : null;
            if (buf && buf.byteLength) {
              const imageId = wb.addImage({
                buffer: buf,
                extension: "png",
              });
              ws.addImage(imageId, {
                tl: { col: qrColIndex, row: excelRowIndex - 1 },
                ext: imageOpts,
              });
            }
          }
        });

        ws.columns = colKeys.map((k) => ({
          width: k === "__QR__" ? 12 : 14,
        }));

        const buf = await wb.xlsx.writeBuffer();
        const fname = `StokHareket_${moment().format("YYYYMMDD_HHmm")}.xlsx`;
        saveAs(
          new Blob([buf], {
            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          }),
          fname
        );
        notify("Excel indirildi.", "success", 2000);
      } catch (e) {
        notify("Excel oluşturulurken hata: " + (e.message || e), "error", 4000);
      } finally {
        this.$vs.loading.close();
      }
    },
  },
  created() {},
};

function dateConvert(deger) {
  deger = String(deger);
  var ayc = "";

  if (deger.substr(4, 3) == "Jan") {
    ayc = "01";
  }
  if (deger.substr(4, 3) == "Feb") {
    ayc = "02";
  }
  if (deger.substr(4, 3) == "Mar") {
    ayc = "03";
  }
  if (deger.substr(4, 3) == "Apr") {
    ayc = "04";
  }
  if (deger.substr(4, 3) == "May") {
    ayc = "05";
  }
  if (deger.substr(4, 3) == "Jun") {
    ayc = "06";
  }
  if (deger.substr(4, 3) == "Jul") {
    ayc = "07";
  }
  if (deger.substr(4, 3) == "Aug") {
    ayc = "08";
  }
  if (deger.substr(4, 3) == "Sep") {
    ayc = "09";
  }
  if (deger.substr(4, 3) == "Oct") {
    ayc = "10";
  }
  if (deger.substr(4, 3) == "Nov") {
    ayc = "11";
  }
  if (deger.substr(4, 3) == "Dec") {
    ayc = "12";
  }
  var ay = ayc;
  var gun = deger.substr(8, 2);
  var yil = deger.substr(11, 4);
  return yil + "/" + ay + "/" + gun;
}
</script>

<style>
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

.kriter-input-wrap {
  position: relative;
}

#profile-page {
  --kriter-field-height: 36px;
}

#profile-page .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  padding: 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

#profile-page .kriter-input-wrap .vs-con-input,
#profile-page .kriter-input-wrap .vs-con-input-label {
  width: 100%;
}

#profile-page .kriter-input-wrap .kriter-input .vs-input--input {
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  padding-left: 9px !important;
  padding-right: 28px !important;
  line-height: var(--kriter-field-height);
  font-size: 14px;
  border-radius: 4px;
  box-sizing: border-box;
}

#profile-page .kriter-date-box.dx-datebox.dx-texteditor {
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
}

.kriter-input-wrap .kriter-clear-btn {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: transparent;
  color: #b0b0b0;
  font-size: 18px;
  line-height: 1;
  padding: 0 4px;
  cursor: pointer;
  z-index: 2;
}

.kriter-input-wrap .kriter-clear-btn:hover {
  color: #ea5455;
}

.kriter-label-error {
  color: #ea5455 !important;
}
</style>
