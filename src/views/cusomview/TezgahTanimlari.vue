<template>
  <div id="tezgah-tanimlari-page">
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
          <DxPager :show-page-size-selector="true" :allowed-page-sizes="pageSizes" :show-info="true" />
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
          <DxColumn data-field="KOD" caption="Tezgah No" alignment="left" :allow-editing="false" />
          <DxColumn data-field="AD" caption="Tezgah Adı" alignment="left" :allow-editing="false" />
          <DxColumn
            data-field="B_ISCILIKSAATI"
            caption="Operatör Sayısı"
            data-type="number"
            :allow-editing="false"
            :format="{ type: 'fixedPoint', precision: 0 }"
          />
          <DxColumn
            data-field="REFNUM01"
            caption="Tezgah Kapasitesi"
            data-type="number"
            :allow-editing="false"
            :format="{ type: 'fixedPoint', precision: 0 }"
          />
          <DxColumn data-field="GK_1" caption="Grup Kodu GK_1" :allow-editing="false" />
          <DxColumn
            width="auto"
            :min-width="108"
            caption="işlemler"
            alignment="center"
            cssClass="tezgah-actions-column"
            :allow-resizing="false"
            :allow-editing="false"
            cell-template="istem"
          />

          <template #istem="{ data }">
            <div class="tezgah-tanimlari-grid-actions">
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
      class="tezgah-detay-popup"
      :title="tezgahPopupMode === 'add' ? 'Yeni Tezgah' : 'Tezgah Düzenle'"
      height="auto"
      :active.sync="tezgahPopup"
    >
      <div class="vx-row tezgah-detay-form">
        <div class="vx-col w-full sm:w-4/12">
          <label
            class="kriter-label"
            :class="{ 'kriter-label-error': isKriterLabelError('KOD') }"
            >Tezgah No</label
          >
          <div class="kriter-input-wrap">
            <vs-input
              v-model="IMLT00.KOD"
              label
              class="w-full kriter-input"
              :disabled="tezgahPopupMode === 'edit'"
            />
            <button
              v-if="tezgahPopupMode === 'add' && hasTextKriter(IMLT00.KOD)"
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
            >Tezgah Adı</label
          >
          <div class="kriter-input-wrap">
            <vs-input
              v-model="IMLT00.AD"
              label
              class="w-full kriter-input"
              autocomplete="nope"
            />
            <button
              v-if="hasTextKriter(IMLT00.AD)"
              type="button"
              class="kriter-clear-btn"
              title="Temizle"
              @click="clearKriter('AD')"
            >
              ×
            </button>
          </div>
        </div>
        <div class="vx-col w-full sm:w-12/12 mt-2">
          <label class="kriter-label">Grup Kodu 1</label>
          <div class="kriter-input-wrap kriter-select-wrap kriter-select-wrap--prepend">
            <vx-input-group prependClasses="border border-solid border-grey border-r-0">
              <template #prepend>
                <a
                  href="#"
                  @click.prevent="popupAc('GRUP KODLARI 1', 'GECOUST', 'I00GK1', grup1ler)"
                  class="flex items-center text-sm"
                >
                  <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                </a>
              </template>
              <vs-select
                :options="grup1ler"
                class="selectExample kriter-select"
                v-model="grupKOD.GK_1"
                width="100%"
              >
                <vs-select-item
                  :key="index"
                  :value="item.KOD"
                  :text="item.KOD"
                  v-for="(item, index) in grup1ler"
                />
              </vs-select>
            </vx-input-group>
            <button
              v-if="hasDepoKriter(grupKOD.GK_1)"
              type="button"
              class="kriter-clear-btn"
              title="Temizle"
              @click="clearKriter('GK_1')"
            >
              ×
            </button>
          </div>
        </div>
        <div class="vx-col w-full sm:w-6/12 mt-2">
          <label class="kriter-label">Operatör Sayısı</label>
          <div class="kriter-input-wrap">
            <vs-input
              type="number"
              v-model="IMLT00.B_ISCILIKSAATI"
              label
              class="w-full kriter-input"
              autocomplete="nope"
            />
            <button
              v-if="hasSayiKriter(IMLT00.B_ISCILIKSAATI)"
              type="button"
              class="kriter-clear-btn"
              title="Temizle"
              @click="clearKriter('B_ISCILIKSAATI')"
            >
              ×
            </button>
          </div>
        </div>
        <div class="vx-col w-full sm:w-6/12 mt-2">
          <label class="kriter-label">Tezgah Kapasitesi</label>
          <div class="kriter-input-wrap">
            <vs-input
              type="number"
              v-model="IMLT00.REFNUM01"
              label
              class="w-full kriter-input"
              autocomplete="nope"
            />
            <button
              v-if="hasSayiKriter(IMLT00.REFNUM01)"
              type="button"
              class="kriter-clear-btn"
              title="Temizle"
              @click="clearKriter('REFNUM01')"
            >
              ×
            </button>
          </div>
        </div>
      </div>

      <div class="vx-row tezgah-detay-footer mt-4">
        <div class="vx-col w-full sm:w-1/2">
          <vs-button class="w-full" type="border" @click="closeTezgahPopup">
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

    <grup-popup
      class="holamundo tezgah-detay-popup"
      :title="aktifPopupBaslik"
      :tabloAdi="aktifPopupTablo"
      :kosul="aktifPopupEvrakNo"
      :veriler="aktifPopupVeriler"
      :active.sync="aktifPopupAc"
      @veridegisimiemit="veridegisimi"
    />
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
import yaziciServisi from "../../yaziciServisi";
import GrupPopup from "../grupPopup.vue";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";

function createTezgahDataSource(data = null) {
  return new DataSource({
    store: new ArrayStore({
      data,
      key: "KOD",
    }),
  });
}

function normalizeTezgahRow(row, kod, ad) {
  return {
    ...row,
    KOD: String(row.KOD || kod || "").trim(),
    AD: String(row.AD != null ? row.AD : ad || "").trim(),
    GK_1: row.GK_1 != null ? String(row.GK_1).trim() : "",
    B_ISCILIKSAATI: Number(row.B_ISCILIKSAATI) || 0,
    REFNUM01: Number(row.REFNUM01) || 0,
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
    GrupPopup,
    DxPager,
    DxPaging,
    DxEditing,
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],
      dataSource: createTezgahDataSource(),
      grup1ler: null,
      grupKOD: {
        GK_1: "",
      },
      aktifPopupBaslik: "",
      aktifPopupTablo: "",
      aktifPopupEvrakNo: "",
      aktifPopupVeriler: [],
      aktifPopupAc: false,
      kriterler1: {},
      IMLT00: {
        KOD: "",
        AD: "",
        B_ISCILIKSAATI: 0,
        REFNUM01: 0,
      },
      tezgahPopup: false,
      tezgahPopupMode: "add",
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

      if (!hasCustom("yeniTezgahButton")) {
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
          name: "yeniTezgahButton",
          options: {
            text: "Yeni",
            hint: "Yeni Tezgah",
            icon: "add",
            stylingMode: "contained",
            type: "default",
            elementAttr: {
              class: "tezgah-tanimlari-yeni-button",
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
      this.IMLT00.KOD = "";
      this.IMLT00.AD = "";
      this.grupKOD.GK_1 = "";
      this.IMLT00.B_ISCILIKSAATI = 0;
      this.IMLT00.REFNUM01 = 0;
    },
    openYeniPopup() {
      this.resetForm();
      this.tezgahPopupMode = "add";
      this.tezgahPopup = true;
    },
    async openDuzenlePopup(row) {
      if (!row || !row.KOD) {
        return;
      }

      this.resetForm();
      this.tezgahPopupMode = "edit";
      this.IMLT00.KOD = row.KOD;

      this.$vs.loading();
      try {
        const response = await this.$http.post("v1/Dynamic/GetQueryReplaceData", {
          metin1: row.KOD,
          queryKey: "TezgahBilgileriGetir",
        });

        if (response.status === 200) {
          const evrak = JSON.parse(response.data.data.dataJson);
          if (evrak.length > 0) {
            this.IMLT00.AD = evrak[0].AD;
            this.grupKOD.GK_1 = evrak[0].GK_1 || "";
            this.IMLT00.B_ISCILIKSAATI = evrak[0].B_ISCILIKSAATI || 0;
            this.IMLT00.REFNUM01 = evrak[0].REFNUM01 || 0;
          } else {
            this.IMLT00.AD = row.AD || "";
            this.grupKOD.GK_1 = row.GK_1 || "";
            this.IMLT00.B_ISCILIKSAATI = row.B_ISCILIKSAATI || 0;
            this.IMLT00.REFNUM01 = row.REFNUM01 || 0;
          }
          this.tezgahPopup = true;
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
    closeTezgahPopup() {
      this.tezgahPopup = false;
      this.resetForm();
    },
    openSilPopup(row) {
      if (!row || !row.KOD) {
        notify("Silmek istediğiniz tezgahı seçiniz", "error", 2000);
        return;
      }

      const kod = row.KOD;
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: "Silme Onayı",
        text: `${kod} numaralı tezgahı silmek istediğinize emin misiniz?`,
        acceptText: "Evet, Sil",
        cancelText: "Hayır",
        accept: () => this.tezgahSil(kod),
      });
    },
    yazdirSatir(row) {
      const evrakNo = row && (row.EVRAKNO || row.KOD);
      if (!evrakNo) {
        notify("Yazdırılacak tezgahı seçiniz", "error", 2000);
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
    hasSayiKriter(value) {
      return value != null && value !== "" && Number(value) !== 0;
    },
    clearKriter(field) {
      if (field === "KOD") {
        this.IMLT00.KOD = "";
        return;
      }
      if (field === "AD") {
        this.IMLT00.AD = "";
        return;
      }
      if (field === "GK_1") {
        this.grupKOD.GK_1 = "";
        return;
      }
      if (field === "B_ISCILIKSAATI") {
        this.IMLT00.B_ISCILIKSAATI = 0;
        return;
      }
      if (field === "REFNUM01") {
        this.IMLT00.REFNUM01 = 0;
      }
    },
    isKriterEmpty(field) {
      if (field === "KOD") {
        return !this.hasTextKriter(this.IMLT00.KOD);
      }
      if (field === "AD") {
        return !this.hasTextKriter(this.IMLT00.AD);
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
    async listele() {
      this.dataSource = createTezgahDataSource();

      this.$vs.loading();

      try {
        const response = await this.$http.post("v1/Dynamic/GetQueryReplaceData", {
          queryKey: "TumTezgahBilgileriGetir",
        });

        if (response.status === 200) {
          const satirlar = JSON.parse(response.data.data.dataJson);
          for (const or of satirlar) {
            await this.dataSource
              .store()
              .insert(normalizeTezgahRow(or, or.KOD, or.AD));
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
    async removeTezgahFromGrid(kod) {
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
    async tezgahSil(kod) {
      if (!kod) {
        notify("Silmek istediğiniz tezgahı seçiniz", "error", 2000);
        return;
      }

      const request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: JSON.stringify({
          ModulName: "IMLT00",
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

        if (this.tezgahPopup && this.IMLT00.KOD === kod) {
          this.closeTezgahPopup();
        }
        await this.removeTezgahFromGrid(kod);

        this.$vs.dialog({
          color: "success",
          title: "Başarılı",
          text: "Tezgah başarıyla silindi",
          acceptText: "Kapat",
          accept: null,
        });
      } finally {
        this.$vs.loading.close();
      }
    },
    async kaydet() {
      if (!this.validateKaydetKriterler()) {
        if (this.isKriterEmpty("AD")) {
          notify("Tezgah Adı Boş Olamaz!", "error", 2222);
        } else if (this.isKriterEmpty("KOD")) {
          notify("Tezgah No Boş Olamaz!", "error", 2222);
        }
        return;
      }

      const jsonmodel = {
        KOD: this.IMLT00.KOD,
        AD: this.IMLT00.AD,
        B_ISCILIKSAATI: this.IMLT00.B_ISCILIKSAATI,
        REFNUM01: this.IMLT00.REFNUM01,
        GK_1: this.grupKOD.GK_1 === "" ? " " : this.grupKOD.GK_1,
      };

      const request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: JSON.stringify(jsonmodel),
        MacroKey: "IMLT00Olustur",
      };

      this.$vs.loading();
      try {
        const response0 = await this.$http.post("Com/RunMacroWithAuth", request);
        const response = JSON.parse(response0.data.data);

        if (response == null) {
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: "Tezgah işlenirken hata oluştu.",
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

        const savedKod = String(this.IMLT00.KOD || "").trim();
        const savedAd = String(this.IMLT00.AD || "").trim();
        const saveMode = this.tezgahPopupMode;

        this.$vs.dialog({
          color: "success",
          title: "Başarılı",
          text: "İşlem başarılı bir şekilde gerçekleştirildi",
          acceptText: "Kapat",
          accept: null,
        });

        this.closeTezgahPopup();
        await this.upsertTezgahInGrid(savedKod, savedAd, saveMode);
      } finally {
        this.$vs.loading.close();
      }
    },
    async fetchTezgahRow(kod, fallbackAd) {
      const response = await this.$http.post("v1/Dynamic/GetQueryReplaceData", {
        metin1: kod,
        queryKey: "TezgahBilgileriGetir",
      });

      if (response.status !== 200) {
        return normalizeTezgahRow(
          {
            GK_1: this.grupKOD.GK_1,
            B_ISCILIKSAATI: this.IMLT00.B_ISCILIKSAATI,
            REFNUM01: this.IMLT00.REFNUM01,
          },
          kod,
          fallbackAd
        );
      }

      const evrak = JSON.parse(response.data.data.dataJson);
      if (evrak.length > 0) {
        return normalizeTezgahRow(evrak[0], kod, fallbackAd);
      }

      return normalizeTezgahRow(
        {
          GK_1: this.grupKOD.GK_1,
          B_ISCILIKSAATI: this.IMLT00.B_ISCILIKSAATI,
          REFNUM01: this.IMLT00.REFNUM01,
        },
        kod,
        fallbackAd
      );
    },
    async upsertTezgahInGrid(kod, ad, mode) {
      const row = await this.fetchTezgahRow(kod, ad);
      const store = this.dataSource.store();
      const items = (await store.load()) || [];
      const existingIndex = items.findIndex((item) => item.KOD === kod);

      if (existingIndex >= 0) {
        await store.update(items[existingIndex].KOD, {
          ...items[existingIndex],
          ...row,
        });
      } else if (mode === "add") {
        this.dataSource = createTezgahDataSource([row, ...items]);
      }

      await this.dataSource.reload();
      this.$nextTick(() => this.updateGridHeight());
    },

    popupAc(popupBaslik, popupTablo, popupEvrakNo, popupVeriler) {
      this.aktifPopupBaslik = popupBaslik;
      this.aktifPopupTablo = popupTablo;
      this.aktifPopupEvrakNo = popupEvrakNo;
      this.aktifPopupVeriler = JSON.parse(JSON.stringify(popupVeriler || []));
      this.aktifPopupAc = true;
    },

    veridegisimi(tablonunAdi, kosulu, verileri, basariDurumu) {
      if (basariDurumu === true) {
        if (kosulu === "I00GK1") {
          this.grup1ler = verileri;
        }
      }
    },
    async getGrupkod1(x) {
      if (this.grup1ler == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "I00GK1",
          queryKey: "DinamikGrupDataGetir",
        };

        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.grup1ler = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null && this.grup1ler) {
        const found = this.grup1ler.filter((s) => s.KOD === x)[0];
        if (found) {
          this.grupKOD.GK_1 = found.KOD;
        }
      }
    },
  },
  created() {
    this.getGrupkod1(null);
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
#tezgah-tanimlari-page .tezgah-tanimlari-grid-actions {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  width: fit-content;
  margin: 0 auto;
}

#tezgah-tanimlari-page .tezgah-actions-column {
  width: auto !important;
  max-width: 112px !important;
}

#tezgah-tanimlari-page,
.tezgah-detay-popup {
  --kriter-field-height: 36px;
}

#tezgah-tanimlari-page .kriter-input-wrap,
.tezgah-detay-popup .kriter-input-wrap {
  position: relative;
}

#tezgah-tanimlari-page .kriter-label,
.tezgah-detay-popup .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  padding: 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

#tezgah-tanimlari-page .kriter-label-error,
.tezgah-detay-popup .kriter-label-error {
  color: #ea5455 !important;
}

#tezgah-tanimlari-page .kriter-input-wrap .vs-con-input,
#tezgah-tanimlari-page .kriter-input-wrap .vs-con-input-label,
#tezgah-tanimlari-page .vs-con-input.kriter-input,
#tezgah-tanimlari-page .vs-con-input-label.kriter-input,
.tezgah-detay-popup .kriter-input-wrap .vs-con-input,
.tezgah-detay-popup .kriter-input-wrap .vs-con-input-label,
.tezgah-detay-popup .vs-con-input.kriter-input,
.tezgah-detay-popup .vs-con-input-label.kriter-input {
  width: 100%;
  margin-bottom: 0 !important;
}

#tezgah-tanimlari-page .kriter-input-wrap .kriter-input .vs-input--input,
#tezgah-tanimlari-page .vs-input.kriter-input .vs-input--input,
.tezgah-detay-popup .kriter-input-wrap .kriter-input .vs-input--input,
.tezgah-detay-popup .vs-input.kriter-input .vs-input--input {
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

#tezgah-tanimlari-page .kriter-select-wrap .con-select,
.tezgah-detay-popup .kriter-select-wrap .con-select {
  width: 100%;
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
  margin-bottom: 0 !important;
}

#tezgah-tanimlari-page .kriter-select-wrap .vs-select,
.tezgah-detay-popup .kriter-select-wrap .vs-select {
  width: 100%;
}

#tezgah-tanimlari-page .kriter-select-wrap .vs-select--input,
#tezgah-tanimlari-page .kriter-select-wrap input.vs-select--input,
.tezgah-detay-popup .kriter-select-wrap .vs-select--input,
.tezgah-detay-popup .kriter-select-wrap input.vs-select--input {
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

#tezgah-tanimlari-page
  .kriter-select-wrap--prepend
  .vx-input-group
  .vs-select--input,
#tezgah-tanimlari-page
  .kriter-select-wrap--prepend
  .vx-input-group
  input.vs-select--input,
.tezgah-detay-popup
  .kriter-select-wrap--prepend
  .vx-input-group
  .vs-select--input,
.tezgah-detay-popup
  .kriter-select-wrap--prepend
  .vx-input-group
  input.vs-select--input {
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
}

#tezgah-tanimlari-page
  .kriter-select-wrap--prepend
  .vx-input-group-default,
.tezgah-detay-popup
  .kriter-select-wrap--prepend
  .vx-input-group-default {
  display: flex;
  align-items: stretch;
  min-height: var(--kriter-field-height);
}

#tezgah-tanimlari-page
  .kriter-select-wrap--prepend
  .vx-input-group-prepend,
#tezgah-tanimlari-page
  .kriter-select-wrap--prepend
  .vx-input-group
  .input-group-prepend,
.tezgah-detay-popup
  .kriter-select-wrap--prepend
  .vx-input-group-prepend,
.tezgah-detay-popup
  .kriter-select-wrap--prepend
  .vx-input-group
  .input-group-prepend {
  display: flex;
  align-items: stretch;
  flex-shrink: 0;
  min-width: 44px;
  width: 44px;
  padding: 0;
  margin: 0;
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
}

#tezgah-tanimlari-page
  .kriter-select-wrap--prepend
  .vx-input-group
  .prepend-text,
#tezgah-tanimlari-page
  .kriter-select-wrap--prepend
  .vx-input-group-default
  .input-group-prepend
  .flex,
#tezgah-tanimlari-page
  .kriter-select-wrap--prepend
  .vx-input-group-prepend
  .prepend-text,
#tezgah-tanimlari-page
  .kriter-select-wrap--prepend
  .vx-input-group-prepend
  a,
.tezgah-detay-popup
  .kriter-select-wrap--prepend
  .vx-input-group
  .prepend-text,
.tezgah-detay-popup
  .kriter-select-wrap--prepend
  .vx-input-group-default
  .input-group-prepend
  .flex,
.tezgah-detay-popup
  .kriter-select-wrap--prepend
  .vx-input-group-prepend
  .prepend-text,
.tezgah-detay-popup
  .kriter-select-wrap--prepend
  .vx-input-group-prepend
  a {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: var(--kriter-field-height);
  padding: 0 10px;
  box-sizing: border-box;
}

#tezgah-tanimlari-page .kriter-input-wrap .kriter-clear-btn,
.tezgah-detay-popup .kriter-input-wrap .kriter-clear-btn {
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

#tezgah-tanimlari-page
  .kriter-input-wrap.kriter-select-wrap
  .kriter-clear-btn,
.tezgah-detay-popup
  .kriter-input-wrap.kriter-select-wrap
  .kriter-clear-btn {
  right: 28px;
}

#tezgah-tanimlari-page .kriter-input-wrap .kriter-clear-btn:hover,
.tezgah-detay-popup .kriter-input-wrap .kriter-clear-btn:hover {
  color: #ea5455;
}

.tezgah-detay-popup .tezgah-detay-form > .vx-col {
  padding-left: 8px;
  padding-right: 8px;
}

.tezgah-detay-popup .tezgah-detay-footer > .vx-col {
  padding-left: 8px;
  padding-right: 8px;
}

#tezgah-tanimlari-page .dinamic-table-listele-button.dx-button-mode-contained {
  background-color: #7367f0;
  border-color: #7367f0;
}

#tezgah-tanimlari-page
  .dinamic-table-listele-button.dx-button-mode-contained
  .dx-button-text,
#tezgah-tanimlari-page
  .dinamic-table-listele-button.dx-button-mode-contained
  .dx-icon {
  color: #fff;
}

#tezgah-tanimlari-page
  .dinamic-table-listele-button.dx-button-mode-contained.dx-state-hover {
  background-color: #6258cc;
  border-color: #6258cc;
}

#tezgah-tanimlari-page .tezgah-tanimlari-yeni-button.dx-button-mode-contained {
  background-color: #28c76f;
  border-color: #28c76f;
}

#tezgah-tanimlari-page
  .tezgah-tanimlari-yeni-button.dx-button-mode-contained
  .dx-button-text,
#tezgah-tanimlari-page
  .tezgah-tanimlari-yeni-button.dx-button-mode-contained
  .dx-icon {
  color: #fff;
}

#tezgah-tanimlari-page
  .tezgah-tanimlari-yeni-button.dx-button-mode-contained.dx-state-hover {
  background-color: #20b05f;
  border-color: #20b05f;
}
</style>
