<template>
  <div id="depo-tanimlari-page">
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
              caption="Depo No"
              alignment="left"
              :allow-editing="false"
            />
            <DxColumn
              data-field="AD"
              caption="Depo Adı"
              alignment="left"
              :allow-editing="false"
            />

            <DxColumn
              width="auto"
              :min-width="108"
              caption="işlemler"
              alignment="center"
              cssClass="depo-actions-column"
              :allow-resizing="false"
              :allow-editing="false"
              cell-template="istem"
            />

            <template #istem="{ data }">
              <div class="depo-tanimlari-grid-actions">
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
      class="depo-detay-popup"
      :title="depoPopupMode === 'add' ? 'Yeni Depo' : 'Depo Düzenle'"
      height="auto"
      :active.sync="depoPopup"
    >
      <div class="vx-row depo-detay-form">
        <div class="vx-col w-full sm:w-4/12">
          <label
            class="kriter-label"
            :class="{ 'kriter-label-error': isKriterLabelError('KOD') }"
            >Depo No</label
          >
          <div class="kriter-input-wrap">
            <vs-input
              v-model="IMLT01.KOD"
              label
              class="w-full kriter-input"
              :maxlength="kodMaxLength"
              :disabled="depoPopupMode === 'edit'"
            />
            <button
              v-if="depoPopupMode === 'add' && hasTextKriter(IMLT01.KOD)"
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
            >Depo Adı</label
          >
          <div class="kriter-input-wrap">
            <vs-input
              v-model="IMLT01.AD"
              label
              class="w-full kriter-input"
              :maxlength="adMaxLength"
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
        <div class="vx-col w-full sm:w-6/12 mt-2">
          <label class="kriter-label">Tip</label>
          <div class="kriter-input-wrap kriter-select-wrap">
            <vs-select
              class="w-full kriter-select"
              :options="evrakTipleri"
              autocomplete
              v-model="IMLT01.TIP"
            >
              <vs-select-item
                :key="index"
                :value="item.TIP"
                :text="item.TIP"
                v-for="(item, index) in evrakTipleri"
              />
            </vs-select>
            <button
              v-if="hasDepoKriter(IMLT01.TIP)"
              type="button"
              class="kriter-clear-btn"
              title="Temizle"
              @click="clearKriter('TIP')"
            >
              ×
            </button>
          </div>
        </div>
        <div class="vx-col w-full sm:w-6/12 mt-2">
          <label class="kriter-label">Personel</label>
          <div class="kriter-input-wrap kriter-select-wrap">
            <vs-select
              class="w-full kriter-select"
              :options="personeller"
              autocomplete
              v-model="IMLT01.KULLANICI"
            >
              <vs-select-item
                :key="index"
                :value="item.KOD"
                :text="item.AD"
                v-for="(item, index) in personeller"
              />
            </vs-select>
            <button
              v-if="hasDepoKriter(IMLT01.KULLANICI)"
              type="button"
              class="kriter-clear-btn"
              title="Temizle"
              @click="clearKriter('KULLANICI')"
            >
              ×
            </button>
          </div>
        </div>
      </div>

      <div class="vx-row depo-detay-footer mt-4">
        <div class="vx-col w-full sm:w-1/2">
          <vs-button class="w-full" type="border" @click="closeDepoPopup">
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

function createDepoDataSource(data = null) {
  return new DataSource({
    store: new ArrayStore({
      data,
      key: "KOD",
    }),
  });
}

function normalizeDepoRow(row, kod, ad) {
  return {
    ...row,
    KOD: String(row.KOD || kod || "").trim(),
    AD: String(row.AD != null ? row.AD : ad || "").trim(),
    TIP: row.TIP != null ? row.TIP : "",
    KULLANICI: row.KULLANICI != null ? row.KULLANICI : "",
  };
}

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
    DxEditing,
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],
      dataSource: createDepoDataSource(),
      kriterler1: {},
      IMLT01: {
        KOD: "",
        AD: "",
        TIP: "",
        KULLANICI: "",
      },
      depoPopup: false,
      depoPopupMode: "add",
      gridHeight: 400,
      evrakTipleri: [],
      personeller: [],
      kriterShowErrors: false,
      kriterInvalidFields: [],
      kodMaxLength: 6,
      adMaxLength: 100,
    };
  },
  created() {
    this.getTypes();
    this.getPersonel();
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
      const hasCustom = (name) =>
        e.toolbarOptions.items.some((item) => item.name === name);

      if (!hasCustom("yeniDepoButton")) {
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
          name: "yeniDepoButton",
          options: {
            text: "Yeni",
            hint: "Yeni Depo",
            icon: "add",
            stylingMode: "contained",
            type: "default",
            elementAttr: {
              class: "depo-tanimlari-yeni-button",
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
    async getPersonel() {
      this.kriterler1 = {
        queryKey: "DepoTanimlariSahipler",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.personeller = JSON.parse(res.data.data.dataJson);
        });
    },
    async getTypes() {
      this.kriterler1 = {
        queryKey: "DepoTanimlariTipGetir",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.evrakTipleri = JSON.parse(res.data.data.dataJson);
        });
    },
    resetForm() {
      this.kriterShowErrors = false;
      this.kriterInvalidFields = [];
      this.IMLT01.KOD = "";
      this.IMLT01.AD = "";
      this.IMLT01.TIP = "";
      this.IMLT01.KULLANICI = "";
    },
    openYeniPopup() {
      this.resetForm();
      this.depoPopupMode = "add";
      this.depoPopup = true;
    },
    async openDuzenlePopup(row) {
      if (!row || !row.KOD) {
        return;
      }

      this.resetForm();
      this.depoPopupMode = "edit";
      this.IMLT01.KOD = row.KOD;

      this.$vs.loading();
      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          {
            metin1: row.KOD,
            queryKey: "DepoBilgileriGetir",
          }
        );

        if (response.status === 200) {
          const evrak = JSON.parse(response.data.data.dataJson);
          if (evrak.length > 0) {
            this.IMLT01.AD = evrak[0].AD;
            this.IMLT01.KULLANICI = evrak[0].KULLANICI;
            this.IMLT01.TIP = evrak[0].TIP;
          } else {
            this.IMLT01.AD = row.AD || "";
          }
          this.depoPopup = true;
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
    closeDepoPopup() {
      this.depoPopup = false;
      this.resetForm();
    },
    openSilPopup(row) {
      if (!row || !row.KOD) {
        notify("Silmek istediğiniz depoyu seçiniz", "error", 2000);
        return;
      }

      const kod = row.KOD;
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: "Silme Onayı",
        text: `${kod} numaralı depoyu silmek istediğinize emin misiniz?`,
        acceptText: "Evet, Sil",
        cancelText: "Hayır",
        accept: () => this.depoSil(kod),
      });
    },
    yazdirSatir(row) {
      const evrakNo = row && (row.EVRAKNO || row.KOD);
      if (!evrakNo) {
        notify("Yazdırılacak depoyu seçiniz", "error", 2000);
        return;
      }
      yaziciServisi.evrakSec(evrakNo, this.comp.key, this.$http);
    },
    hasTextKriter(value) {
      return value != null && String(value).trim() !== "";
    },
    hasDepoKriter(value) {
      return value != null && value !== "";
    },
    clearKriter(field) {
      const emptyValues = {
        KOD: "",
        AD: "",
        TIP: "",
        KULLANICI: "",
      };
      if (Object.prototype.hasOwnProperty.call(emptyValues, field)) {
        this.IMLT01[field] = emptyValues[field];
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
      return this.isKriterInvalid(field);
    },
    isKriterLengthInvalid(field) {
      if (field === "KOD") {
        return String(this.IMLT01.KOD || "").trim().length > this.kodMaxLength;
      }
      if (field === "AD") {
        return String(this.IMLT01.AD || "").trim().length > this.adMaxLength;
      }
      return false;
    },
    isKriterInvalid(field) {
      return this.isKriterEmpty(field) || this.isKriterLengthInvalid(field);
    },
    getKaydetRequiredKriterler() {
      return ["KOD", "AD"];
    },
    validateKaydetKriterler() {
      this.kriterShowErrors = true;
      this.kriterInvalidFields = this.getKaydetRequiredKriterler().filter(
        (field) => this.isKriterInvalid(field)
      );
      return this.kriterInvalidFields.length === 0;
    },
    getKaydetValidationMessage() {
      if (this.isKriterEmpty("KOD")) {
        return "Depo No boş olamaz!";
      }
      if (this.isKriterLengthInvalid("KOD")) {
        return `Depo No en fazla ${this.kodMaxLength} karakter olabilir!`;
      }
      if (this.isKriterEmpty("AD")) {
        return "Depo Adı boş olamaz!";
      }
      if (this.isKriterLengthInvalid("AD")) {
        return `Depo Adı en fazla ${this.adMaxLength} karakter olabilir!`;
      }
      return "";
    },
    async listele() {
      this.dataSource = createDepoDataSource();

      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "DepoBilgileriListele",
      };

      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response.status === 200) {
          const satirlar = JSON.parse(response.data.data.dataJson);
          for (const or of satirlar) {
            await this.dataSource
              .store()
              .insert(normalizeDepoRow(or, or.KOD, or.AD));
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
    async removeDepoFromGrid(kod) {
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
    async depoSil(kod) {
      if (!kod) {
        notify("Silmek istediğiniz depoyu seçiniz", "error", 2000);
        return;
      }

      const request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: JSON.stringify({
          ModulName: "IMLT01",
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

        if (this.depoPopup && this.IMLT01.KOD === kod) {
          this.closeDepoPopup();
        }
        await this.removeDepoFromGrid(kod);

        this.$vs.dialog({
          color: "success",
          title: "Başarılı",
          text: "Depo başarıyla silindi",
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
          KULLANICI: this.IMLT01.KULLANICI,
          TIP: this.IMLT01.TIP,
        }),
        MacroKey: "GDEF00OlusturWeb",
      };

      this.$vs.loading();
      try {
        const response0 = await this.$http.post("Com/RunMacroWithAuth", request);
        const response = JSON.parse(response0.data.data);

        if (response == null) {
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: "Depo işlenirken hata oluştu.",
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
        const saveMode = this.depoPopupMode;

        this.$vs.dialog({
          color: "success",
          title: "Başarılı",
          text: "İşlem başarılı bir şekilde gerçekleştirildi",
          acceptText: "Kapat",
          accept: null,
        });

        this.closeDepoPopup();
        await this.upsertDepoInGrid(savedKod, savedAd, saveMode);
      } finally {
        this.$vs.loading.close();
      }
    },
    async fetchDepoRow(kod, fallbackAd) {
      const response = await this.$http.post("v1/Dynamic/GetQueryReplaceData", {
        metin1: kod,
        queryKey: "DepoBilgileriGetir",
      });

      if (response.status !== 200) {
        return normalizeDepoRow(
          {
            TIP: this.IMLT01.TIP,
            KULLANICI: this.IMLT01.KULLANICI,
          },
          kod,
          fallbackAd
        );
      }

      const evrak = JSON.parse(response.data.data.dataJson);
      if (evrak.length > 0) {
        return normalizeDepoRow(evrak[0], kod, fallbackAd);
      }

      return normalizeDepoRow(
        {
          TIP: this.IMLT01.TIP,
          KULLANICI: this.IMLT01.KULLANICI,
        },
        kod,
        fallbackAd
      );
    },
    async upsertDepoInGrid(kod, ad, mode) {
      const row = await this.fetchDepoRow(kod, ad);
      const store = this.dataSource.store();
      const items = (await store.load()) || [];
      const existingIndex = items.findIndex((item) => item.KOD === kod);

      if (existingIndex >= 0) {
        await store.update(items[existingIndex].KOD, {
          ...items[existingIndex],
          ...row,
        });
      } else if (mode === "add") {
        this.dataSource = createDepoDataSource([row, ...items]);
      }

      await this.dataSource.reload();
      this.$nextTick(() => this.updateGridHeight());
    },
  },
};
</script>

<style>
#depo-tanimlari-page .depo-tanimlari-grid-actions {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  width: fit-content;
  margin: 0 auto;
}

#depo-tanimlari-page .depo-actions-column {
  width: auto !important;
  max-width: 112px !important;
}

#depo-tanimlari-page .kriter-input-wrap {
  position: relative;
  min-height: var(--kriter-field-height);
  height: var(--kriter-field-height);
}

#depo-tanimlari-page .kriter-input-wrap .vs-con-input.kriter-input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
}

#depo-tanimlari-page,
.depo-detay-popup {
  --kriter-field-height: 36px;
}

#depo-tanimlari-page .kriter-label,
.depo-detay-popup .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  padding: 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

#depo-tanimlari-page .kriter-label-error,
.depo-detay-popup .kriter-label-error {
  color: #ea5455 !important;
}

#depo-tanimlari-page .kriter-input-wrap,
.depo-detay-popup .kriter-input-wrap {
  position: relative;
}

#depo-tanimlari-page .kriter-input-wrap .vs-con-input,
#depo-tanimlari-page .kriter-input-wrap .vs-con-input-label,
#depo-tanimlari-page .vs-con-input.kriter-input,
#depo-tanimlari-page .vs-con-input-label.kriter-input,
.depo-detay-popup .kriter-input-wrap .vs-con-input,
.depo-detay-popup .kriter-input-wrap .vs-con-input-label,
.depo-detay-popup .vs-con-input.kriter-input,
.depo-detay-popup .vs-con-input-label.kriter-input {
  width: 100%;
  margin-bottom: 0 !important;
}

#depo-tanimlari-page .kriter-input-wrap .kriter-input .vs-input--input,
#depo-tanimlari-page .vs-input.kriter-input .vs-input--input,
.depo-detay-popup .kriter-input-wrap .kriter-input .vs-input--input,
.depo-detay-popup .vs-input.kriter-input .vs-input--input {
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

#depo-tanimlari-page .kriter-select-wrap .con-select,
.depo-detay-popup .kriter-select-wrap .con-select {
  width: 100%;
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
  margin-bottom: 0 !important;
}

#depo-tanimlari-page .kriter-select-wrap .vs-select,
.depo-detay-popup .kriter-select-wrap .vs-select {
  width: 100%;
}

#depo-tanimlari-page .kriter-select-wrap .vs-select--input,
#depo-tanimlari-page .kriter-select-wrap input.vs-select--input,
.depo-detay-popup .kriter-select-wrap .vs-select--input,
.depo-detay-popup .kriter-select-wrap input.vs-select--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  padding-left: 9px !important;
  padding-right: 52px !important;
  line-height: var(--kriter-field-height) !important;
  font-size: 14px !important;
  border-radius: 4px;
  box-sizing: border-box;
}

#depo-tanimlari-page .kriter-input-wrap .kriter-clear-btn,
.depo-detay-popup .kriter-input-wrap .kriter-clear-btn {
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

#depo-tanimlari-page
  .kriter-input-wrap.kriter-select-wrap
  .kriter-clear-btn,
.depo-detay-popup .kriter-input-wrap.kriter-select-wrap .kriter-clear-btn {
  right: 28px;
}

#depo-tanimlari-page .kriter-input-wrap .kriter-clear-btn:hover,
.depo-detay-popup .kriter-input-wrap .kriter-clear-btn:hover {
  color: #ea5455;
}

.depo-detay-popup .depo-detay-form > .vx-col {
  padding-left: 8px;
  padding-right: 8px;
}

.depo-detay-popup .depo-detay-footer > .vx-col {
  padding-left: 8px;
  padding-right: 8px;
}

#depo-tanimlari-page .dinamic-table-listele-button.dx-button-mode-contained {
  background-color: #7367f0;
  border-color: #7367f0;
}

#depo-tanimlari-page
  .dinamic-table-listele-button.dx-button-mode-contained
  .dx-button-text,
#depo-tanimlari-page
  .dinamic-table-listele-button.dx-button-mode-contained
  .dx-icon {
  color: #fff;
}

#depo-tanimlari-page
  .dinamic-table-listele-button.dx-button-mode-contained.dx-state-hover {
  background-color: #6258cc;
  border-color: #6258cc;
}

#depo-tanimlari-page .depo-tanimlari-yeni-button.dx-button-mode-contained {
  background-color: #28c76f;
  border-color: #28c76f;
}

#depo-tanimlari-page
  .depo-tanimlari-yeni-button.dx-button-mode-contained
  .dx-button-text,
#depo-tanimlari-page
  .depo-tanimlari-yeni-button.dx-button-mode-contained
  .dx-icon {
  color: #fff;
}

#depo-tanimlari-page
  .depo-tanimlari-yeni-button.dx-button-mode-contained.dx-state-hover {
  background-color: #20b05f;
  border-color: #20b05f;
}
</style>
