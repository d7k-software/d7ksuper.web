<template>
  <div id="ic-satinalma-siparisi-listesi-page">
    <div class="vx-row mb-0">
      <div class="vx-col w-full">
        <div ref="gridWrapper" class="w-full">
        <DxDataGrid
          ref="mainGrid"
          :data-source="dataSource"
          width="100%"
          :height="gridHeight"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
          :columns="localizedColumns"
          :show-borders="true"
          :show-row-lines="true"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          @exporting="onExporting"
          :word-wrap-enabled="true"
          @editorPreparing="onEditorPreparing"
          @option-changed="onOptionChanged"
          :selected-row-keys="selectedItemKeys"
          @selection-changed="selectionChanged"
          @cell-prepared="onCellPrepared"
          @context-menu-preparing="onContextMenuPreparing"
          @toolbar-preparing="onToolbarPreparing"
        >
          <DxStateStoring
            :enabled="true"
            type="custom"
            :custom-load="loadLayout"
            :custom-save="saveLayout"
          />

          <DxPaging :page-size="50" />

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

          <template #cariKartTemplate="{ data }">
            <div class="flex flex-wrap">
              <vs-button
                color="warning"
                @click="siparisiAc(data)"
                style="
                  padding: 0.15rem 2rem !important;
                  padding-left: 0px !important;
                  width: 40px;
                "
              >
                <vs-avatar
                  style="height: 100%"
                  icon-pack="feather"
                  icon="icon-edit"
                />
              </vs-button>
            </div>
          </template>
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
} from "devextreme-vue/data-grid";
import notify from "devextreme/ui/notify";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import { exportDataGrid } from "devextreme/excel_exporter";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import { VueContext } from "vue-context";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import GrupPopup from "../grupPopup.vue"; //gruplar için ekleniyor.
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";
var emitter = require("tiny-emitter/instance");
import icSatinalmaSiparisiListesiMessages from "@/views/Languages/IcSatinalmaSiparisiListesi.js";

export default {
  props: ["url", "comp"],
  components: {
    VueContext,
    DxCheckBox,
    GrupPopup,
    DxPopup,
    DxScrollView,
    DxButton,
    DxDataGrid,
    DxColumn,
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
  },
  data() {
    return {
      columns: [
        {
          caption: "ID",
          dataField: "ID",
          dataType: "string",
          visible: false,
        },
        {
          caption: "Talep No",
          dataField: "EVRAKNO",
          dataType: "string",
          visible: true,
        },

        {
          caption: "Proje",
          dataField: "PROJEACIKLAMA",
          dataType: "string",
          visible: true,
        },
        {
          caption: "Durum",
          dataField: "DURUM",
          dataType: "string",
          visible: true,
        },
        {
          dataField: "TARIH",
          caption: "Tarih",
          dataType: "date",
          format: "dd/MM/yyyy",
        },
        {
          caption: "Not",
          dataField: "NOTE0",
          dataType: "string",
          visible: true,
        },
        {
          caption: "Talep Eden Bölüm",
          dataField: "CODEDBOLUMAD",
          dataType: "string",
          visible: true,
        },
        {
          caption: "Kod",
          dataField: "KOD",
          dataType: "string",
          visible: true,
        },
        {
          caption: "Ad",
          dataField: "AD",
          dataType: "string",
          visible: true,
        },
        {
          caption: "Stoksuz Ürün Adı",
          dataField: "NONSTOK_AD",
          dataType: "string",
          visible: true,
        },
        {
          caption: "Talep Miktar",
          dataField: "SF_MIKTAR",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
        },
        {
          caption: "Kapanan Miktar",
          dataField: "SF_NETKAPANANMIK",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
        },
        {
          caption: "Bakiye Miktar",
          dataField: "BAKIYE",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
        },

        {
          caption: "Birim",
          dataField: "SF_SF_UNIT",
          dataType: "string",
          visible: true,
        },

        {
          dataField: "ACTION_CARIKART",
          caption: "İşlem",
          dataType: "string",
          width: 60,
          visible: true,
          fixed: true,
          fixedPosition: "right",
          cellTemplate: "cariKartTemplate",
        },
      ],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      acikkapali: "A",
      dataSub: null,
      isMaster: false,
      selected: "",
      ulkelerPopupActive: false,
      sehirlerPopupActive: false,
      taskEndPopup: false,
      selectedEndTask: [],
      openPopup: false,
      isShowType: false,
      isNavOpen: false,
      newsData: [],
      details: [],
      wasSidebarOpen: null,
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      firmaTipleri: null,
      ulkeler: null,
      sehirler: null,
      ilceler: null,
      nakliyeSekilleri: null,
      odemeTurleri: null,
      paraBirimleri: null,
      firmaTipiDisable: true,
      firmaKoduDisable: false,
      users: null,
      selectedItemKeys: [],
      requestKartAdd: {
        firmaKodu: "",
        firmaAdi: "",
        firmaTipi: {},
        ulke: {},
        sehir: {},
        ilce: {},
        adres: "",
        telefon: "",
        ceptelefon: "",
        fax: "",
        firmaYetkilisi: "",
        nakliyeSekli: {},
        muhasebeCode: "",
        odemeTuru: {},
        paraBirimi: {},
        veritipi: "",
      },
      popupActivo: false,
      popupAdd: false,
      kriterler1: {},
      aktifPopupBaslik: "",
      aktifPopupTablo: "",
      aktifPopupEvrakNo: "",
      aktifPopupVeriler: [],
      aktifPopupAc: false,
      gridHeight: 400,
    };
  },

  computed: {
    localizedColumns() {
      const captionMap = {
        ID: "columns.id",
        EVRAKNO: "columns.requestNo",
        PROJEACIKLAMA: "columns.project",
        DURUM: "columns.status",
        TARIH: "columns.date",
        NOTE0: "columns.note",
        CODEDBOLUMAD: "columns.requestingDepartment",
        KOD: "columns.code",
        AD: "columns.name",
        NONSTOK_AD: "columns.nonStockProductName",
        SF_MIKTAR: "columns.requestQuantity",
        SF_NETKAPANANMIK: "columns.closedQuantity",
        BAKIYE: "columns.balanceQuantity",
        SF_SF_UNIT: "columns.unit",
        ACTION_CARIKART: "columns.action",
      };

      return (this.columns || []).map((col) => {
        const key = captionMap[col.dataField];
        if (!key) return col;
        return {
          ...col,
          caption: this.$t(`icSatinalmaSiparisiListesi.${key}`),
        };
      });
    },
  },

  methods: {
    updateGridHeight() {
      updateContentHeight(this, "gridWrapper", "gridHeight");
    },
    onToolbarPreparing(e) {
      if (
        e.toolbarOptions.items.some(
          (item) => item.name === "listeleButton" || item.name === "acikKapaliFilter"
        )
      ) {
        return;
      }

      const exportIndex = e.toolbarOptions.items.findIndex(
        (item) => item.name === "exportButton"
      );
      const insertIndex =
        exportIndex >= 0 ? exportIndex : e.toolbarOptions.items.length;

      const acikKapaliItem = {
        location: "after",
        locateInMenu: "never",
        sortIndex: 25,
        name: "acikKapaliFilter",
        template: (_, __, container) => {
          this.renderAcikKapaliFilter(container);
        },
      };

      const listeleItem = {
        location: "after",
        locateInMenu: "never",
        sortIndex: 26,
        widget: "dxButton",
        name: "listeleButton",
        options: {
          text: this.$t("icSatinalmaSiparisiListesi.buttons.list"),
          hint: this.$t("icSatinalmaSiparisiListesi.buttons.list"),
          icon: "bulletlist",
          stylingMode: "contained",
          type: "normal",
          elementAttr: {
            class: "dinamic-table-listele-button",
          },
          onClick: () => this.ListeleClick(),
        },
      };

      e.toolbarOptions.items.splice(insertIndex, 0, acikKapaliItem);
      e.toolbarOptions.items.splice(insertIndex + 1, 0, listeleItem);
    },
    renderAcikKapaliFilter(container) {
      container.innerHTML = "";
      this._acikKapaliFilterContainer = container;

      const wrap = document.createElement("div");
      wrap.className = "ic-satinalma-siparisi-listesi-acikkapali-filter";

      [
        {
          label: this.$t("icSatinalmaSiparisiListesi.status.open"),
          value: "A",
        },
        {
          label: this.$t("icSatinalmaSiparisiListesi.status.closed"),
          value: "K",
        },
        {
          label: this.$t("icSatinalmaSiparisiListesi.status.all"),
          value: "T",
        },
      ].forEach(({ label, value }) => {
        const labelEl = document.createElement("label");
        labelEl.className = "ic-satinalma-siparisi-listesi-acikkapali-radio";

        const input = document.createElement("input");
        input.type = "radio";
        input.name = "icSatinalmaSiparisiListesiAcikKapaliFilter";
        input.value = value;
        input.checked = this.acikkapali === value;
        input.addEventListener("change", () => this.setAcikKapaliFilter(value));

        labelEl.appendChild(input);
        labelEl.append(" " + label);
        wrap.appendChild(labelEl);
      });

      container.appendChild(wrap);
    },
    setAcikKapaliFilter(value) {
      this.acikkapali = value;
      this.syncAcikKapaliRadios();
    },
    syncAcikKapaliRadios() {
      const container = this._acikKapaliFilterContainer;
      if (!container) return;

      container.querySelectorAll('input[type="radio"]').forEach((input) => {
        input.checked = input.value === this.acikkapali;
      });
    },
    onEditorPreparing(e) {
      // Bu gridde özel bir editor konfigürasyonu yok; yine de
      // event handler tanımlı olduğu için boş bırakılıyor.
    },

    selectionChanged(e) {
      this.selectedItemKeys = e.selectedRowKeys;
    },

    onContextMenuPreparing(e) {
      // Özel context menü ihtiyacı yoksa varsayılan davranış yeterli.
    },

    onCellPrepared(e) {
      // Sadece veri satırları ve DURUM sütunu
      if (e.rowType !== "data" || e.column.dataField !== "DURUM") return;

      const first = (e.value || "").charAt(0); // 0 / 1 / 2 / 3

      // Renk tablosu
      const palette = {
        0: "#9E9E9E", // gri
        1: "#FF9800", // portakal
        2: "#4CAF50", // yeşil
        3: "#2196F3", // mavi
        4: "#455A64", // mat çelik mavisi (Kurumsal, ciddi)
        5: "#6D4C41", // mat kahverengi (Toprak tonunda, ciddi)
        6: "#607D8B", // mat mavi-gri (Modern, profesyonel)
        7: "#546E7A", // mat koyu çelik mavisi (Kurumsal, sakin)
      };

      const color = palette[first];
      if (color) {
        e.cellElement.style.backgroundColor = color;
        e.cellElement.style.color = "#fff"; // yazı kontrastı
        e.cellElement.style.fontWeight = "600"; // opsiyonel
      }
    },

    async onOptionChanged(e) {
      const keysToTrack = [
        "columns",
        "grouping",
        "sorting",
        "paging",
        "filterValue",
        "columnChooser",
        "columnFixing",
      ];

      if (keysToTrack.includes(e.name)) {
        // DevExtreme grid objesine erişip state al:
        const grid = e.component;
        const state = grid.state();
        await this.saveLayout(state);
      }
    },
    async saveLayout(state) {
      const json = JSON.stringify(state);
      var user = JSON.parse(localStorage.getItem("UserData"));

      const request = {
        userId: user.id,
        componentKey: this.comp.key,
        settingText: json,
      };

      await this.$http.post("v1/UserSetting/AddSettingByComponent", request);
    },
    async loadLayout() {
      const response = await this.$http.get(
        `v1/UserSetting/GetSettingByComponentKey?componentKey=${this.comp.key}`
      );
      const json = response.data.data.settingText;
      if (!json) return null;

      const parsedState = JSON.parse(json);
      return parsedState;
    },
    onExporting(e) {
      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet("Data");
      exportDataGrid({
        component: e.component,
        worksheet: worksheet,
        autoFilterEnabled: true,
      }).then(function () {
        workbook.xlsx.writeBuffer().then(function (buffer) {
          saveAs(
            new Blob([buffer], {
              type: "application/octet-stream",
            }),
            "DataGrid.xlsx"
          );
        });
      });
      e.cancel = true;
    },
    async siparisiAc(data) {
      var evrakno = data.data.EVRAKNO;
      const tabIndex = await this.$store.dispatch(
        "platformSettingsStore/tabFind",
        "IcSatinAlmaTalebi"
      );
      if (tabIndex < 0) {
        return;
      }
      emitter.emit("EvragiYukleSTOK47", evrakno);
      emitter.emit("SayfaDegis", tabIndex);
    },

    async ListeleClick() {
      this.$vs.loading();

      var orgu = "";
      if (this.acikkapali == "A") {
        orgu = orgu + `AND ACIKKAPALI <> 'K'`;
      }

      if (this.acikkapali == "K") {
        orgu = orgu + `AND ACIKKAPALI = 'K'`;
      }
      const language =
        localStorage.getItem("appLanguage") ||
        (this.$i18n && this.$i18n.locale) ||
        "tr";

      this.kriterler1 = {
        metin1: orgu,
        metin2: language,
        queryKey: "Stok47EicsatinalmaGetirListele",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: JSON.parse(response.data.data.dataJson),
          key: "ID",
        }),
      });

      this.$vs.loading.close();
      this.$nextTick(() => this.updateGridHeight());
    },
    async initTable() {
      var settings = await this.$http.get(
        "v1/UserSetting/GetSettingByComponentKey?componentKey=" + this.comp.key
      );
      var columsData = settings.data.data.settingText;
      if (columsData != "") {
        this.columns = eval(columsData);
      }
    },
  },
  created() {
    if (this.$i18n && icSatinalmaSiparisiListesiMessages) {
      Object.keys(icSatinalmaSiparisiListesiMessages).forEach((locale) => {
        this.$i18n.mergeLocaleMessage(
          locale,
          icSatinalmaSiparisiListesiMessages[locale]
        );
      });
    }
    //  this.initTable();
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
<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>

<style>
#ic-satinalma-siparisi-listesi-page .dinamic-table-listele-button.dx-button-mode-contained {
  background-color: #7367f0;
  border-color: #7367f0;
}

#ic-satinalma-siparisi-listesi-page
  .dinamic-table-listele-button.dx-button-mode-contained
  .dx-button-text,
#ic-satinalma-siparisi-listesi-page
  .dinamic-table-listele-button.dx-button-mode-contained
  .dx-icon {
  color: #fff;
}

#ic-satinalma-siparisi-listesi-page
  .dinamic-table-listele-button.dx-button-mode-contained.dx-state-hover {
  background-color: #6258cc;
  border-color: #6258cc;
}

#ic-satinalma-siparisi-listesi-page .ic-satinalma-siparisi-listesi-acikkapali-filter {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin: 0 10px 0 0;
  padding: 0 4px;
  height: 36px;
  white-space: nowrap;
}

#ic-satinalma-siparisi-listesi-page .ic-satinalma-siparisi-listesi-acikkapali-radio {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin: 0;
  font-size: 13px;
  color: #626262;
  cursor: pointer;
  user-select: none;
}

#ic-satinalma-siparisi-listesi-page .ic-satinalma-siparisi-listesi-acikkapali-radio input {
  margin: 0;
  cursor: pointer;
}
</style>
