<template>
  <div id="sayim-ozet-listesi-page">
    <div class="vx-row w-full mb-0 sayim-list-kriter-row">
      <div class="vx-col w-full sayim-list-kriter-col">
        <div class="sayim-list-kriter-grid">
          <div class="sayim-list-kriter-field">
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
          <div class="sayim-list-kriter-field">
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
        <div ref="gridWrapper" class="w-full">
          <DxDataGrid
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

            <DxColumn data-field="DEPO" caption="Depo" :allow-editing="false" />
            <DxColumn data-field="KOD" caption="Stok Kod" :allow-editing="false" />
            <DxColumn data-field="AD" caption="Stok Ad" :allow-editing="false" />
            <DxColumn
              data-field="STOK_MIKTAR"
              caption="Stok Miktar"
              format="#,##0.###"
              data-type="number"
            />
            <DxColumn
              data-field="SAYIM_MIKTAR"
              caption="Sayım Miktar"
              format="#,##0.###"
              data-type="number"
            />
            <DxColumn
              data-field="FARK"
              caption="Fark Miktar"
              format="#,##0.###"
              data-type="number"
            />
            <DxColumn data-field="SF_UNIT" caption="Birim" :allow-editing="false" />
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
          data: null,
          key: "ID",
        }),
      }),
      sayimlar: [],
      gridHeight: 400,
      kriterShowErrors: false,
      kriterInvalidFields: [],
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
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
    },
    updateGridHeight() {
      updateContentHeight(this, "gridWrapper", "gridHeight");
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
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.kriterler1 = {
        metin1: this.selectedSayim,
        metin3: moment(this.workDate).format("YYYY/MM/DD"),
        metin4: this.depoKapsam,
        queryKey: "Saym11OzetSonucRaporu",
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
            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach((or) => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });
            this.$nextTick(() => this.updateGridHeight());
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
#sayim-ozet-listesi-page {
  --kriter-field-height: 36px;
}

#sayim-ozet-listesi-page .sayim-list-kriter-col {
  min-width: 0;
}

#sayim-ozet-listesi-page .sayim-list-kriter-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
  gap: 12px;
  max-width: 720px;
}

#sayim-ozet-listesi-page .sayim-list-kriter-field {
  min-width: 0;
}

#sayim-ozet-listesi-page .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  padding: 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

#sayim-ozet-listesi-page .kriter-label-error {
  color: #ea5455 !important;
}

#sayim-ozet-listesi-page .kriter-input-wrap {
  position: relative;
  min-height: var(--kriter-field-height);
}

#sayim-ozet-listesi-page .kriter-date-box.dx-datebox.dx-texteditor {
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
}

#sayim-ozet-listesi-page .kriter-select-wrap .con-select {
  width: 100%;
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
  margin-bottom: 0 !important;
}

#sayim-ozet-listesi-page .kriter-select-wrap .vs-select--input,
#sayim-ozet-listesi-page .kriter-select-wrap input.vs-select--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-right: 52px !important;
  font-size: 14px !important;
  box-sizing: border-box;
}

#sayim-ozet-listesi-page .kriter-input-wrap.kriter-select-wrap .kriter-clear-btn {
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

#sayim-ozet-listesi-page .kriter-input-wrap .kriter-clear-btn:hover {
  color: #ea5455;
}

.dinamic-table-listele-button.dx-button-mode-contained {
  background-color: rgba(var(--vs-primary), 1) !important;
  border-color: rgba(var(--vs-primary), 1) !important;
}

.dinamic-table-listele-button.dx-button-mode-contained .dx-button-text,
.dinamic-table-listele-button.dx-button-mode-contained .dx-icon {
  color: #fff !important;
}
</style>
