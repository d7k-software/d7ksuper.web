<template>
  <div id="operator-tanimlari-page">
    <div class="vx-row w-full mb-0" style="width: 100%; margin: 0">
      <div class="vx-col w-full">
        <div ref="gridWrapper" class="w-full">
          <DxDataGrid
            :data-source="dataSource"
            :height="gridHeight"
            :show-row-lines="true"
            :show-borders="true"
            :column-auto-width="true"
            :word-wrap-enabled="false"
            :row-alternation-enabled="true"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :remote-operations="false"
            @toolbar-preparing="onToolbarPreparing"
          >
            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />
            <DxExport :enabled="true" :allow-export-selected-data="true" />
            <DxPaging :enabled="true" />
            <DxColumnFixing :enabled="true" />
            <DxColumnChooser :enabled="true" />
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              mode="cell"
              :allow-deleting="false"
              :use-icons="true"
            />
            <DxGroupPanel :visible="true" />
            <DxGrouping :auto-expand-all="false" />
            <DxColumn
              data-field="KOD"
              caption="Operator No"
              alignment="left"
              :allow-editing="false"
            />
            <DxColumn
              data-field="AD"
              caption="Operator Adı"
              alignment="left"
              :allow-editing="false"
            />

            <DxColumn
              width="auto"
              :min-width="108"
              caption="işlemler"
              alignment="center"
              cssClass="operator-actions-column"
              :allow-resizing="false"
              :allow-editing="false"
              cell-template="istem"
            />

            <template #istem="{ data }">
              <div class="operator-tanimlari-grid-actions">
                <vs-button
                  radius
                  size="small"
                  color="primary"
                  title="Yazdır"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-printer"
                  @click="yazdirSatir(data.data)"
                />
                <vs-button
                  radius
                  size="small"
                  color="warning"
                  title="Düzenle"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-edit"
                  @click="openDuzenlePopup(data.data)"
                />
                <vs-button
                  radius
                  size="small"
                  color="danger"
                  title="Sil"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-trash-2"
                  @click="openSilPopup(data.data)"
                />
              </div>
            </template>
          </DxDataGrid>
        </div>
      </div>
    </div>

    <vs-popup
      class="operator-detay-popup"
      :title="operatorPopupMode === 'add' ? 'Yeni Operator' : 'Operator Düzenle'"
      height="auto"
      :active.sync="operatorPopup"
    >
      <div class="vx-row operator-detay-form">
        <div class="vx-col w-full sm:w-4/12">
          <label
            class="kriter-label"
            :class="{ 'kriter-label-error': isKriterLabelError('KOD') }"
            >Operator No</label
          >
          <div class="kriter-input-wrap">
            <vs-input
              v-model="IMLT01.KOD"
              label
              class="w-full kriter-input"
              :disabled="operatorPopupMode === 'edit'"
            />
            <button
              v-if="operatorPopupMode === 'add' && hasTextKriter(IMLT01.KOD)"
              type="button"
              class="kriter-clear-btn"
              title="Temizle"
              @click="clearKriter('KOD')"
            >
              ×
            </button>
          </div>
        </div>
        <div class="vx-col w-full sm:w-8/12">
          <label
            class="kriter-label"
            :class="{ 'kriter-label-error': isKriterLabelError('AD') }"
            >Operator Adı</label
          >
          <div class="kriter-input-wrap">
            <vs-input
              v-model="IMLT01.AD"
              label
              class="w-full kriter-input"
              autocomplete="nope"
            />
            <button
              v-if="hasTextKriter(IMLT01.AD)"
              type="button"
              class="kriter-clear-btn"
              title="Temizle"
              @click="clearKriter('AD')"
            >
              ×
            </button>
          </div>
        </div>
      </div>

      <div class="vx-row operator-detay-footer mt-4">
        <div class="vx-col w-full sm:w-1/2">
          <vs-button class="w-full" type="border" @click="closeOperatorPopup">
            İptal
          </vs-button>
        </div>
        <div class="vx-col w-full sm:w-1/2">
          <vs-button color="success" class="w-full" @click="kaydet">
            Kaydet
          </vs-button>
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
  DxPaging,
  DxEditing,
} from "devextreme-vue/data-grid";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";
import yaziciServisi from "../../yaziciServisi";

function createOperatorDataSource(data = null) {
  return new DataSource({
    store: new ArrayStore({
      data,
      key: "KOD",
    }),
  });
}

function normalizeOperatorRow(row, kod, ad) {
  return {
    ...row,
    KOD: String(row.KOD || kod || "").trim(),
    AD: String(row.AD != null ? row.AD : ad || "").trim(),
  };
}

export default {
  props: ["comp"],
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
    DxEditing,
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],
      dataSource: createOperatorDataSource(),
      IMLT01: {
        KOD: "",
        AD: "",
      },
      operatorPopup: false,
      operatorPopupMode: "add",
      gridHeight: 400,
      kriterShowErrors: false,
      kriterInvalidFields: [],
    };
  },

  methods: {
    updateGridHeight() {
      updateContentHeight(this, "gridWrapper", "gridHeight");
    },
    onToolbarPreparing(e) {
      const hasCustom = (name) =>
        e.toolbarOptions.items.some((item) => item.name === name);

      if (!hasCustom("yeniOperatorButton")) {
        const exportIndex = e.toolbarOptions.items.findIndex(
          (item) => item.name === "exportButton"
        );
        const insertIndex =
          exportIndex >= 0 ? exportIndex : e.toolbarOptions.items.length;

        e.toolbarOptions.items.splice(insertIndex, 0, {
          location: "after",
          locateInMenu: "never",
          sortIndex: 20,
          widget: "dxButton",
          name: "yeniOperatorButton",
          options: {
            text: "Yeni",
            hint: "Yeni Operator",
            icon: "add",
            stylingMode: "contained",
            type: "default",
            elementAttr: {
              class: "operator-tanimlari-yeni-button",
            },
            onClick: () => this.openYeniPopup(),
          },
        });
      }

      if (!hasCustom("listeleButton")) {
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
      }
    },
    resetForm() {
      this.kriterShowErrors = false;
      this.kriterInvalidFields = [];
      this.IMLT01.KOD = "";
      this.IMLT01.AD = "";
    },
    openYeniPopup() {
      this.resetForm();
      this.operatorPopupMode = "add";
      this.operatorPopup = true;
    },
    async openDuzenlePopup(row) {
      if (!row || !row.KOD) {
        return;
      }

      this.resetForm();
      this.operatorPopupMode = "edit";
      this.IMLT01.KOD = row.KOD;

      this.$vs.loading();
      try {
        const response = await this.$http.post("v1/Dynamic/GetQueryReplaceData", {
          metin1: row.KOD,
          queryKey: "OperatorBilgileriGetir",
        });

        if (response.status === 200) {
          const evrak = JSON.parse(response.data.data.dataJson);
          if (evrak.length > 0) {
            this.IMLT01.AD = evrak[0].AD;
          } else {
            this.IMLT01.AD = row.AD || "";
          }
          this.operatorPopup = true;
        }
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: error.response.data.Message,
          color: "red",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close();
      }
    },
    closeOperatorPopup() {
      this.operatorPopup = false;
      this.resetForm();
    },
    openSilPopup(row) {
      if (!row || !row.KOD) {
        notify("Silmek istediğiniz operatoru seçiniz", "error", 2000);
        return;
      }

      const kod = row.KOD;
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: "Silme Onayı",
        text: `${kod} numaralı operatoru silmek istediğinize emin misiniz?`,
        acceptText: "Evet, Sil",
        cancelText: "Hayır",
        accept: () => this.operatorSil(kod),
      });
    },
    yazdirSatir(row) {
      const evrakNo = row && (row.EVRAKNO || row.KOD);
      if (!evrakNo) {
        notify("Yazdırılacak operatoru seçiniz", "error", 2000);
        return;
      }
      yaziciServisi.evrakSec(evrakNo, this.comp.key, this.$http);
    },
    hasTextKriter(value) {
      return value != null && String(value).trim() !== "";
    },
    clearKriter(field) {
      if (field === "KOD") {
        this.IMLT01.KOD = "";
        return;
      }
      if (field === "AD") {
        this.IMLT01.AD = "";
      }
    },
    isKriterEmpty(field) {
      if (field === "KOD") {
        return !this.hasTextKriter(this.IMLT01.KOD);
      }
      if (field === "AD") {
        return !this.hasTextKriter(this.IMLT01.AD);
      }
      return false;
    },
    isKriterLabelError(field) {
      if (!this.kriterShowErrors || !this.kriterInvalidFields.includes(field)) {
        return false;
      }
      return this.isKriterEmpty(field);
    },
    getKaydetRequiredKriterler() {
      return ["KOD", "AD"];
    },
    validateKaydetKriterler() {
      this.kriterShowErrors = true;
      this.kriterInvalidFields = this.getKaydetRequiredKriterler().filter(
        (field) => this.isKriterEmpty(field)
      );
      return this.kriterInvalidFields.length === 0;
    },
    getKaydetValidationMessage() {
      if (this.isKriterEmpty("KOD")) {
        return "Operator No boş olamaz!";
      }
      if (this.isKriterEmpty("AD")) {
        return "Operator Adı boş olamaz!";
      }
      return "";
    },
    async listele() {
      this.dataSource = createOperatorDataSource();

      this.$vs.loading();

      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          { queryKey: "OperatorBilgileriListele" }
        );

        if (response.status === 200) {
          const satirlar = JSON.parse(response.data.data.dataJson);
          for (const or of satirlar) {
            await this.dataSource
              .store()
              .insert(normalizeOperatorRow(or, or.KOD, or.AD));
          }
          await this.dataSource.reload();

          this.$vs.notify({
            color: "success",
            title: "Başarılı",
            text: "İşlem Başarılı",
          });
          this.$nextTick(() => this.updateGridHeight());
        }
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: error.response.data.Message,
          color: "red",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close();
      }
    },
    async removeOperatorFromGrid(kod) {
      const store = this.dataSource.store();
      const items = (await store.load()) || [];
      const item = items.find((row) => row.KOD === kod);

      if (!item) {
        return;
      }

      await store.remove(item.KOD);
      await this.dataSource.reload();
      this.$nextTick(() => this.updateGridHeight());
    },
    async operatorSil(kod) {
      if (!kod) {
        notify("Silmek istediğiniz operatoru seçiniz", "error", 2000);
        return;
      }

      const request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: JSON.stringify({
          ModulName: "PERS00",
          DocNo: kod,
        }),
        MacroKey: "EvrakSil",
      };

      this.$vs.loading();
      try {
        const response0 = await this.$http.post("Com/RunMacroWithAuth", request);
        const response = JSON.parse(response0.data.data);

        if (response.result === false) {
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: response.message,
            acceptText: "Kapat",
            accept: null,
          });
          return;
        }

        if (this.operatorPopup && this.IMLT01.KOD === kod) {
          this.closeOperatorPopup();
        }
        await this.removeOperatorFromGrid(kod);

        this.$vs.dialog({
          color: "success",
          title: "Başarılı",
          text: "Operator başarıyla silindi",
          acceptText: "Kapat",
          accept: null,
        });
      } finally {
        this.$vs.loading.close();
      }
    },
    async kaydet() {
      if (!this.validateKaydetKriterler()) {
        const message = this.getKaydetValidationMessage();
        if (message) {
          notify(message, "error", 2222);
        }
        return;
      }

      const request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: JSON.stringify({
          KOD: this.IMLT01.KOD,
          AD: this.IMLT01.AD,
        }),
        MacroKey: "PERS00Olustur",
      };

      this.$vs.loading();
      try {
        const response0 = await this.$http.post("Com/RunMacroWithAuth", request);
        const response = JSON.parse(response0.data.data);

        if (response == null) {
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: "Operator işlenirken hata oluştu.",
            acceptText: "Kapat",
            accept: null,
          });
          return;
        }

        if (response.result === false) {
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: response.message,
            acceptText: "Kapat",
            accept: null,
          });
          return;
        }

        const savedKod = String(this.IMLT01.KOD || "").trim();
        const savedAd = String(this.IMLT01.AD || "").trim();
        const saveMode = this.operatorPopupMode;

        this.$vs.dialog({
          color: "success",
          title: "Başarılı",
          text: "İşlem başarılı bir şekilde gerçekleştirildi",
          acceptText: "Kapat",
          accept: null,
        });

        this.closeOperatorPopup();
        await this.upsertOperatorInGrid(savedKod, savedAd, saveMode);
      } finally {
        this.$vs.loading.close();
      }
    },
    async fetchOperatorRow(kod, fallbackAd) {
      const response = await this.$http.post("v1/Dynamic/GetQueryReplaceData", {
        metin1: kod,
        queryKey: "OperatorBilgileriGetir",
      });

      if (response.status !== 200) {
        return normalizeOperatorRow({}, kod, fallbackAd);
      }

      const evrak = JSON.parse(response.data.data.dataJson);
      if (evrak.length > 0) {
        return normalizeOperatorRow(evrak[0], kod, fallbackAd);
      }

      return normalizeOperatorRow({}, kod, fallbackAd);
    },
    async upsertOperatorInGrid(kod, ad, mode) {
      const row = await this.fetchOperatorRow(kod, ad);
      const store = this.dataSource.store();
      const items = (await store.load()) || [];
      const existingIndex = items.findIndex((item) => item.KOD === kod);

      if (existingIndex >= 0) {
        await store.update(items[existingIndex].KOD, {
          ...items[existingIndex],
          ...row,
        });
      } else if (mode === "add") {
        this.dataSource = createOperatorDataSource([row, ...items]);
      }

      await this.dataSource.reload();
      this.$nextTick(() => this.updateGridHeight());
    },
  },
  mounted() {
    setupContentAreaHeight(this, "gridWrapper", "gridHeight");
    this.$nextTick(() => this.updateGridHeight());
  },
  beforeDestroy() {
    teardownContentAreaHeight(this);
  },
};
</script>

<style>
#operator-tanimlari-page .operator-tanimlari-grid-actions {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  width: fit-content;
  margin: 0 auto;
}

#operator-tanimlari-page .operator-actions-column {
  width: auto !important;
  max-width: 112px !important;
}

#operator-tanimlari-page .kriter-input-wrap {
  position: relative;
  min-height: var(--kriter-field-height);
  height: var(--kriter-field-height);
}

#operator-tanimlari-page .kriter-input-wrap .vs-con-input.kriter-input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
}

#operator-tanimlari-page,
.operator-detay-popup {
  --kriter-field-height: 36px;
}

#operator-tanimlari-page .kriter-label,
.operator-detay-popup .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  padding: 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

#operator-tanimlari-page .kriter-label-error,
.operator-detay-popup .kriter-label-error {
  color: #ea5455 !important;
}

#operator-tanimlari-page .kriter-input-wrap,
.operator-detay-popup .kriter-input-wrap {
  position: relative;
}

#operator-tanimlari-page .kriter-input-wrap .vs-con-input,
#operator-tanimlari-page .kriter-input-wrap .vs-con-input-label,
#operator-tanimlari-page .vs-con-input.kriter-input,
#operator-tanimlari-page .vs-con-input-label.kriter-input,
.operator-detay-popup .kriter-input-wrap .vs-con-input,
.operator-detay-popup .kriter-input-wrap .vs-con-input-label,
.operator-detay-popup .vs-con-input.kriter-input,
.operator-detay-popup .vs-con-input-label.kriter-input {
  width: 100%;
  margin-bottom: 0 !important;
}

#operator-tanimlari-page .kriter-input-wrap .kriter-input .vs-input--input,
#operator-tanimlari-page .vs-input.kriter-input .vs-input--input,
.operator-detay-popup .kriter-input-wrap .kriter-input .vs-input--input,
.operator-detay-popup .vs-input.kriter-input .vs-input--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  padding-left: 9px !important;
  padding-right: 22px !important;
  line-height: var(--kriter-field-height) !important;
  font-size: 14px !important;
  border-radius: 4px;
  box-sizing: border-box;
}

#operator-tanimlari-page .kriter-input-wrap .kriter-clear-btn,
.operator-detay-popup .kriter-input-wrap .kriter-clear-btn {
  position: absolute;
  right: 5px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  border: none;
  background: transparent;
  color: #b0b0b0;
  font-size: 12px;
  line-height: 1;
  padding: 0;
  cursor: pointer;
  z-index: 2;
}

#operator-tanimlari-page .kriter-input-wrap .kriter-clear-btn:hover,
.operator-detay-popup .kriter-input-wrap .kriter-clear-btn:hover {
  color: #ea5455;
}

.operator-detay-popup .operator-detay-form > .vx-col {
  padding-left: 8px;
  padding-right: 8px;
}

.operator-detay-popup .operator-detay-footer > .vx-col {
  padding-left: 8px;
  padding-right: 8px;
}

#operator-tanimlari-page .dinamic-table-listele-button.dx-button-mode-contained {
  background-color: #7367f0;
  border-color: #7367f0;
}

#operator-tanimlari-page
  .dinamic-table-listele-button.dx-button-mode-contained
  .dx-button-text,
#operator-tanimlari-page
  .dinamic-table-listele-button.dx-button-mode-contained
  .dx-icon {
  color: #fff;
}

#operator-tanimlari-page
  .dinamic-table-listele-button.dx-button-mode-contained.dx-state-hover {
  background-color: #6258cc;
  border-color: #6258cc;
}

#operator-tanimlari-page .operator-tanimlari-yeni-button.dx-button-mode-contained {
  background-color: #28c76f;
  border-color: #28c76f;
}

#operator-tanimlari-page
  .operator-tanimlari-yeni-button.dx-button-mode-contained
  .dx-button-text,
#operator-tanimlari-page
  .operator-tanimlari-yeni-button.dx-button-mode-contained
  .dx-icon {
  color: #fff;
}

#operator-tanimlari-page
  .operator-tanimlari-yeni-button.dx-button-mode-contained.dx-state-hover {
  background-color: #20b05f;
  border-color: #20b05f;
}
</style>
