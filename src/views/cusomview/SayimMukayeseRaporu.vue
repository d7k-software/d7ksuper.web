<template>
  <div id="sayim-mukayese-raporu-page">
    <div class="vx-row w-full mb-0 sayim-mukayese-kriter-row">
      <div class="vx-col w-full sayim-mukayese-kriter-col">
        <div class="sayim-mukayese-kriter-grid">
          <div class="sayim-mukayese-kriter-field">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('workDate') }"
              >Karşılaştırma Tarihi</label
            >
            <DxDateBox
              class="kriter-date-box"
              v-model="workDate"
              type="date"
              display-format="yyyy/MM/dd"
              :show-clear-button="true"
            />
          </div>
          <div class="sayim-mukayese-kriter-field">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('selectedSayim') }"
              >Sayım</label
            >
            <div class="kriter-input-wrap kriter-select-wrap">
              <vs-select
                autocomplete
                class="w-full kriter-select"
                v-model="selectedSayim"
                width="100%"
              >
                <vs-select-item
                  :key="index"
                  :value="item.ID"
                  :text="item.ID.trim() + ' - ' + item.AD.trim()"
                  v-for="(item, index) in sayimlar"
                />
              </vs-select>
              <button
                v-if="hasDepoKriter(selectedSayim)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('selectedSayim')"
              >
                ×
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="vx-row w-full mb-0">
      <div class="vx-col w-full">
        <div ref="gridWrapper" class="w-full sayim-mukayese-grid-wrap">
          <DxDataGrid
            ref="dataGrid"
            :data-source="dataSource"
            width="100%"
            :height="gridHeight"
            :word-wrap-enabled="true"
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
            @content-ready="onGridContentReady"
            @option-changed="onGridOptionChanged"
          >
            <DxPaging :enabled="true" />
            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />
            <DxColumnFixing :enabled="true" />
            <DxColumnChooser :enabled="true" />
            <DxGroupPanel :visible="true" />
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxGrouping :auto-expand-all="true" />
            <DxExport :enabled="true" :allow-export-selected-data="true" />
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              :allow-deleting="false"
            />

            <DxColumn data-field="AMBCODE" caption="Depo Kod" :allow-editing="false" />
            <DxColumn data-field="AD" caption="Stok Ad" :allow-editing="false" />
            <DxColumn data-field="KOD" caption="Stok Kod" :allow-editing="false" />
            <DxColumn
              data-field="STOK_MIKTAR"
              caption="Stok Miktar"
              format="#,##0.000"
              data-type="number"
            />
            <DxColumn
              data-field="SAYIM_MIKTAR"
              caption="Sayım Miktar"
              format="#,##0.000"
              data-type="number"
            />
            <DxColumn data-field="FARK" caption="Fark" format="#,##0.000" data-type="number" />
            <DxColumn data-field="GIRIS" caption="Giriş" format="#,##0.000" data-type="number" />
            <DxColumn data-field="CIKIS" caption="Çıkış" format="#,##0.000" data-type="number" />
            <DxColumn data-field="BIRIM" caption="Birim" :allow-editing="false" />
            <DxColumn
              data-field="BIRIM_FIYAT"
              caption="Birim Fİyat"
              format="#,##0.000"
              data-type="number"
            />
            <DxColumn
              data-field="TOPLAM_TUTAR"
              caption="Toplam Tutar"
              format="#,##0.000"
              data-type="number"
            />
            <DxColumn data-field="AKSIYON" caption="Aksiyon" :allow-editing="false" />
          </DxDataGrid>
          <div class="sayim-mukayese-summary-bar">
            <div class="sayim-mukayese-summary-item fazla">
              <label>Fazla Tutar</label>
              <input type="text" readonly v-model="fazlaTutarText" />
            </div>
            <div class="sayim-mukayese-summary-item eksik">
              <label>Eksik Tutar</label>
              <input type="text" readonly v-model="eksikTutarText" />
            </div>
            <div class="sayim-mukayese-summary-item">
              <label>Fark Tutar</label>
              <input type="text" readonly v-model="farkTutarText" />
            </div>
          </div>
        </div>
      </div>
    </div>
    <vs-popup class="holamundo" title="Uyarı" height="auto" :active.sync="popupUpdate">
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Tarih Güncelleme Yapmak İstediğinize Emin Misiniz?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button color="success" type="border" class="w-full">Evet</vs-button>
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button class="w-full" color="danger" type="border" @click="closePopup()"
            >Hayır</vs-button
          >
        </div>
      </div>
    </vs-popup>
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
  DxEditing,
  DxPaging,
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import DxDateBox from "devextreme-vue/date-box";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";

export default {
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
    DxEditing,
    DxPaging,
    DxDateBox,
  },
  computed: {
    workDate: {
      get() {
        return this.$store.getters["sayimShared/workDate"];
      },
      set(value) {
        this.$store.commit("sayimShared/setWorkDate", value);
      },
    },
    selectedSayim: {
      get() {
        return this.$store.getters["sayimShared/selectedSayim"];
      },
      set(value) {
        this.$store.commit("sayimShared/setSelectedSayim", value);
      },
    },
    depoKapsam: {
      get() {
        return this.$store.getters["sayimShared/depoKapsam"];
      },
      set(value) {
        this.$store.commit("sayimShared/setDepoKapsam", value);
      },
    },
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],
      dataSource: new DataSource({
        store: new ArrayStore({
          key: "__RID",
          data: [],
        }),
      }),
      sayimlar: [],
      popupUpdate: false,
      gridHeight: 400,
      kriterShowErrors: false,
      kriterInvalidFields: [],
      farkTutarText: "0,000",
      fazlaTutarText: "0,000",
      eksikTutarText: "0,000",
      gridRows: [],
    };
  },
  watch: {
    workDate(newVal, oldVal) {
      this.onSharedWorkDateChanged(newVal, oldVal);
    },
    depoKapsam(val) {
      if (this._depoKapsamSelectBox) {
        const current = this._depoKapsamSelectBox.option("value");
        if (current !== val) {
          this._depoKapsamSelectBox.option("value", val);
        }
      }
    },
  },
  mounted() {
    this.sayimlariGetir();
    setupContentAreaHeight(this, "gridWrapper", "gridHeight");
    this.$nextTick(() => this.updateGridHeight());
  },
  beforeDestroy() {
    clearTimeout(this._summaryTimer);
    teardownContentAreaHeight(this);
  },
  methods: {
    dateKey(value) {
      if (!value) return null;
      const date = value instanceof Date ? value : new Date(value);
      if (Number.isNaN(date.getTime())) return null;
      return date.toISOString().slice(0, 10);
    },
    onSharedWorkDateChanged(newVal, oldVal) {
      if (this.dateKey(newVal) === this.dateKey(oldVal)) {
        return;
      }
      this.clearGridData();
    },
    clearGridData() {
      this.gridRows = [];
      this.resetFilteredSummaries();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          key: "__RID",
          data: [],
        }),
      });
    },
    updateGridHeight() {
      updateContentHeight(this, "gridWrapper", "gridHeight");
    },
    formatTutar(value) {
      const num = Number(value) || 0;
      return num.toLocaleString("tr-TR", {
        minimumFractionDigits: 3,
        maximumFractionDigits: 3,
      });
    },
    parseNumber(value) {
      if (value == null || value === "") {
        return 0;
      }
      if (typeof value === "number") {
        return Number.isFinite(value) ? value : 0;
      }
      const raw = String(value).trim().replace(/\s/g, "");
      if (!raw) {
        return 0;
      }
      let normalized = raw;
      if (raw.indexOf(",") >= 0 && raw.indexOf(".") >= 0) {
        normalized = raw.replace(/\./g, "").replace(",", ".");
      } else if (raw.indexOf(",") >= 0) {
        normalized = raw.replace(",", ".");
      }
      const num = Number(normalized);
      return Number.isFinite(num) ? num : 0;
    },
    resolveSignedTutar(row) {
      if (!row || typeof row !== "object") {
        return 0;
      }
      const fark = this.parseNumber(row.FARK);
      let tutar = this.parseNumber(row.TOPLAM_TUTAR);
      if (!tutar) {
        tutar = fark * this.parseNumber(row.BIRIM_FIYAT);
      }
      if (!tutar && fark) {
        tutar = fark;
      }
      if (tutar && fark !== 0) {
        return Math.sign(fark) * Math.abs(tutar);
      }
      return tutar;
    },
    resetFilteredSummaries() {
      this.farkTutarText = this.formatTutar(0);
      this.fazlaTutarText = this.formatTutar(0);
      this.eksikTutarText = this.formatTutar(0);
    },
    applySummaryRows(rows) {
      let fazla = 0;
      let eksik = 0;
      let fark = 0;

      (rows || []).forEach((row) => {
        if (!row) return;
        const signed = this.resolveSignedTutar(row);
        fark += signed;
        if (signed > 0) fazla += signed;
        else if (signed < 0) eksik += Math.abs(signed);
      });

      this.farkTutarText = this.formatTutar(fark);
      this.fazlaTutarText = this.formatTutar(fazla);
      this.eksikTutarText = this.formatTutar(eksik);
    },
    syncSummariesFromGrid(grid) {
      if (!grid) return;

      const visibleRows = (grid.getVisibleRows() || [])
        .filter((r) => r.rowType === "data" && r.data)
        .map((r) => r.data);

      if (Array.isArray(this.gridRows) && this.gridRows.length) {
        const filter =
          typeof grid.getCombinedFilter === "function"
            ? grid.getCombinedFilter(true)
            : null;

        const tempDs = new DataSource({
          store: new ArrayStore({
            key: "__RID",
            data: this.gridRows,
          }),
          filter: filter || null,
          paginate: false,
        });

        const result = tempDs.load();
        const handle = (data) => {
          const rows = Array.isArray(data) ? data : data && data.data ? data.data : [];
          this.applySummaryRows(rows.length ? rows : visibleRows);
        };

        if (result && typeof result.then === "function") {
          result.then(handle).catch(() => this.applySummaryRows(visibleRows));
          return;
        }
        if (result && typeof result.done === "function") {
          result.done(handle).fail(() => this.applySummaryRows(visibleRows));
          return;
        }
        handle(result);
        return;
      }

      this.applySummaryRows(visibleRows);
    },
    onGridContentReady(e) {
      clearTimeout(this._summaryTimer);
      this._summaryTimer = setTimeout(() => {
        this.syncSummariesFromGrid(e.component);
      }, 50);
    },
    onGridOptionChanged(e) {
      const name = e.fullName || e.name || "";
      if (
        name.indexOf("filterValue") >= 0 ||
        name.indexOf("filterValues") >= 0 ||
        name.indexOf("selectedFilterOperation") >= 0 ||
        name === "filterValue" ||
        name === "searchPanel.text"
      ) {
        clearTimeout(this._summaryTimer);
        this._summaryTimer = setTimeout(() => {
          this.syncSummariesFromGrid(e.component);
        }, 80);
      }
    },
    onToolbarPreparing(e) {
      if (
        e.toolbarOptions.items.some(
          (item) =>
            item.name === "listeleButton" || item.name === "depoKapsamSelect"
        )
      ) {
        return;
      }
      const exportIndex = e.toolbarOptions.items.findIndex(
        (item) => item.name === "exportButton"
      );
      const insertIndex =
        exportIndex >= 0 ? exportIndex : e.toolbarOptions.items.length;

      const depoKapsamItem = {
        location: "after",
        locateInMenu: "never",
        widget: "dxSelectBox",
        name: "depoKapsamSelect",
        options: {
          width: 220,
          items: [
            { value: "SAYIMDEPO", text: "Sayımda Sayılan Depolar" },
            { value: "TUMU", text: "Tümü" },
          ],
          displayExpr: "text",
          valueExpr: "value",
          value: this.depoKapsam,
          onInitialized: (e) => {
            this._depoKapsamSelectBox = e.component;
          },
          onValueChanged: (args) => {
            if (args.value === this.depoKapsam) {
              return;
            }
            this.depoKapsam = args.value;
          },
        },
      };

      const listeleItem = {
        location: "after",
        locateInMenu: "never",
        widget: "dxButton",
        name: "listeleButton",
        options: {
          text: "Listele",
          hint: "Listele",
          icon: "bulletlist",
          stylingMode: "contained",
          elementAttr: { class: "dinamic-table-listele-button" },
          onClick: () => this.listele(),
        },
      };

      e.toolbarOptions.items.splice(insertIndex, 0, depoKapsamItem, listeleItem);
    },
    hasDepoKriter(value) {
      return value != null && value !== "";
    },
    hasDateKriter(value) {
      return value != null && value !== "";
    },
    clearKriter(field) {
      if (field === "selectedSayim") {
        this.selectedSayim = "";
      } else if (field === "workDate") {
        this.workDate = null;
      }
    },
    isKriterEmpty(field) {
      if (field === "workDate") {
        return !this.hasDateKriter(this.workDate);
      }
      if (field === "selectedSayim") {
        return !this.hasDepoKriter(this.selectedSayim);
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
      return ["workDate", "selectedSayim"];
    },
    validateListeleKriterler() {
      this.kriterShowErrors = true;
      this.kriterInvalidFields = this.getListeleRequiredKriterler().filter(
        (field) => this.isKriterEmpty(field)
      );
      return this.kriterInvalidFields.length === 0;
    },
    async listele(isAuto = false) {
      if (!this.validateListeleKriterler()) {
        if (!isAuto) {
          if (this.isKriterEmpty("workDate")) {
            notify(
              "Hangi Tarihteki Stokla Karşılaştırma yapmak istiyorsanız Seçiniz !",
              "error",
              2000
            );
          } else if (this.isKriterEmpty("selectedSayim")) {
            notify("Sayım Boş Olamaz", "error", 2000);
          }
        }
        return;
      }
      this.$vs.loading();
      this.resetFilteredSummaries();
      this.gridRows = [];

      this.kriterler1 = {
        metin1: this.selectedSayim,
        metin2: moment(this.workDate).format("YYYY/MM/DD"),
        metin4: this.depoKapsam,
        queryKey: "SayimListesiMukayeseRaporu",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            if (!isAuto) {
              this.$vs.notify({
                title: "Başarılı",
                text: "İşlem Başarılı.",
                color: "success",
                position: "top-center",
              });
            }
            var satirlar = JSON.parse(response.data.data.dataJson) || [];
            this.gridRows = satirlar.map((row, index) =>
              Object.assign({}, row, {
                __RID:
                  row.ID != null && row.ID !== ""
                    ? row.ID
                    : [row.AMBCODE, row.KOD, index].join("_"),
              })
            );
            this.dataSource = new DataSource({
              store: new ArrayStore({
                key: "__RID",
                data: this.gridRows,
              }),
            });
            this.$nextTick(() => {
              this.updateGridHeight();
              const grid =
                this.$refs.dataGrid &&
                (this.$refs.dataGrid.instance || this.$refs.dataGrid);
              if (grid) {
                this.syncSummariesFromGrid(grid);
              } else {
                this.applySummaryRows(this.gridRows);
              }
            });
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    async sayimlariGetir() {
      this.kriterler1 = {
        queryKey: "Saym11SayimListesi",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.sayimlar = JSON.parse(response.data.data.dataJson);
    },
    closePopup() {
      this.popupUpdate = false;
    },
  },
};
</script>
<style type="text/css">
.ColumnsAutomatic {
  background-color: #b9ceff;
}
.ColumnsColor {
  background-color: #f8f8ff;
}
</style>
<style>
#sayim-mukayese-raporu-page {
  --kriter-field-height: 36px;
}

#sayim-mukayese-raporu-page .sayim-mukayese-kriter-col {
  min-width: 0;
}

#sayim-mukayese-raporu-page .sayim-mukayese-kriter-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
  gap: 12px;
  max-width: 720px;
}

#sayim-mukayese-raporu-page .sayim-mukayese-kriter-field {
  min-width: 0;
}

#sayim-mukayese-raporu-page .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  padding: 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

#sayim-mukayese-raporu-page .kriter-label-error {
  color: #ea5455 !important;
}

#sayim-mukayese-raporu-page .kriter-input-wrap {
  position: relative;
  min-height: var(--kriter-field-height);
}

#sayim-mukayese-raporu-page .kriter-date-box.dx-datebox.dx-texteditor {
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
}

#sayim-mukayese-raporu-page .kriter-select-wrap .con-select {
  width: 100%;
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
  margin-bottom: 0 !important;
}

#sayim-mukayese-raporu-page .kriter-select-wrap .vs-select--input,
#sayim-mukayese-raporu-page .kriter-select-wrap input.vs-select--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-right: 52px !important;
  font-size: 14px !important;
  box-sizing: border-box;
}

#sayim-mukayese-raporu-page .kriter-input-wrap.kriter-select-wrap .kriter-clear-btn {
  position: absolute;
  right: 28px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: transparent;
  color: #b0b0b0;
  font-size: 12px;
  cursor: pointer;
  z-index: 2;
}

#sayim-mukayese-raporu-page .kriter-input-wrap .kriter-clear-btn:hover {
  color: #ea5455;
}

#sayim-mukayese-raporu-page .sayim-mukayese-grid-wrap {
  position: relative;
}

#sayim-mukayese-raporu-page .sayim-mukayese-summary-bar {
  position: absolute;
  left: 50%;
  bottom: 10px;
  transform: translateX(-50%);
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: nowrap;
  gap: 8px;
  pointer-events: none;
}

#sayim-mukayese-raporu-page .sayim-mukayese-summary-item {
  display: flex;
  align-items: center;
  gap: 6px;
  background: #fff;
  border: 1px solid #d0d4dc;
  border-radius: 4px;
  padding: 2px 8px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
  pointer-events: auto;
}

#sayim-mukayese-raporu-page .sayim-mukayese-summary-item label {
  margin: 0;
  white-space: nowrap;
  font-size: 12px;
  font-weight: 600;
  color: #5a5a5a;
}

#sayim-mukayese-raporu-page .sayim-mukayese-summary-item input {
  width: 180px;
  height: 28px;
  border: 1px solid #c9ced6;
  border-radius: 3px;
  padding: 0 8px;
  text-align: right;
  font-size: 13px;
  font-weight: 600;
  background: #f7f8fa;
  color: #2f2f2f;
}

#sayim-mukayese-raporu-page .sayim-mukayese-summary-item.fazla input {
  color: #28c76f;
}

#sayim-mukayese-raporu-page .sayim-mukayese-summary-item.eksik input {
  color: #ea5455;
}

/* Pager ortasındaki info ile çakışmayı azalt */
#sayim-mukayese-raporu-page .dx-datagrid-pager .dx-info {
  visibility: hidden;
}
</style>
