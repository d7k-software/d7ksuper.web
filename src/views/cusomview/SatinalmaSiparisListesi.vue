<template>
  <div id="satinalma-siparis-listesi-page">
    <div class="vx-row mb-0">
      <!-- COL 2 -->
      <div class="vx-col w-full">
        <div ref="gridWrapper" class="w-full">
          <DxDataGrid
            ref="mainGrid"
            :data-source="dataSource"
            width="100%"
            :height="gridHeight"
            :word-wrap-enabled="false"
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
            @toolbar-preparing="onToolbarPreparing"
          >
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
import satinalmaSiparisListesiMessages from "@/views/Languages/SatinalmaSiparisListesi.js";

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
      gridHeight: 400,
      columns: [
        {
          visibleIndex: 0,
          caption: "ID",
          dataField: "ID",
          dataType: "string",
          visible: false,
        },
        {
          visibleIndex: 1,
          caption: "Sipariş No",
          dataField: "EVRAKNO",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 2,
          caption: "Tedarikçi Kodu",
          dataField: "MUSTERIKODU",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 3,
          caption: "Tedarikçi Adı",
          dataField: "MUSTERIKODU_AD",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 4,
          caption: "Not 1",
          dataField: "SIPLEILGILINOTLAR_1",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 5,
          caption: "Not 2",
          dataField: "SIPLEILGILINOTLAR_2",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 6,
          caption: "Siparişi Alan",
          dataField: "SIPIALAN",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 7,
          caption: "Siparişi Veren",
          dataField: "SIPIVEREN",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 8,
          caption: "Miktar",
          dataField: "SF_MIKTAR",
          format: "#,##0.000",
          dataType: "number",
          visible: true,
        },
        {
          visibleIndex: 9,
          caption: "Sevk Miktar",
          dataField: "SF_NETKAPANANMIK",
          format: "#,##0.000",
          dataType: "number",
          visible: true,
        },
        {
          visibleIndex: 10,
          caption: "Bakiye Miktar",
          dataField: "BAKIYE",
          format: "#,##0.000",
          dataType: "number",
          visible: true,
        },
        {
          visibleIndex: 11,
          caption: "Tutar",
          dataField: "OR_TUTAR",
          format: "#,##0.00",
          dataType: "number",
          visible: true,
        },
        {
          visibleIndex: 12,
          caption: "Para Birimi",
          dataField: "PRICEUNIT",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 13,
          caption: "TL Tutar",
          dataField: "TL_TUTAR",
          format: "#,##0.00",
          dataType: "number",
          visible: true,
        },
        {
          visibleIndex: 14,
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
    };
  },

  computed: {
    localizedColumns() {
      const captionMap = {
        ID: "columns.id",
        EVRAKNO: "columns.orderNo",
        MUSTERIKODU: "columns.supplierCode",
        MUSTERIKODU_AD: "columns.supplierName",
        SIPLEILGILINOTLAR_1: "columns.note1",
        SIPLEILGILINOTLAR_2: "columns.note2",
        SIPIALAN: "columns.orderTaker",
        SIPIVEREN: "columns.orderPlacer",
        SF_MIKTAR: "columns.quantity",
        SF_NETKAPANANMIK: "columns.shippedQuantity",
        BAKIYE: "columns.balanceQuantity",
        OR_TUTAR: "columns.amount",
        PRICEUNIT: "columns.currency",
        TL_TUTAR: "columns.tlAmount",
        ACTION_CARIKART: "columns.action",
      };

      return (this.columns || []).map((col) => {
        const key = captionMap[col.dataField];
        if (!key) return col;
        return {
          ...col,
          caption: this.$t(`satinalmaSiparisListesi.${key}`),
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
          (item) =>
            item.name === "listeleButton" || item.name === "acikKapaliFilter"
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
          text: this.$t("satinalmaSiparisListesi.buttons.list"),
          hint: this.$t("satinalmaSiparisListesi.buttons.list"),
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
      wrap.className = "satinalma-siparis-listesi-acikkapali-filter";

      [
        {
          label: this.$t("satinalmaSiparisListesi.status.open"),
          value: "A",
        },
        {
          label: this.$t("satinalmaSiparisListesi.status.closed"),
          value: "K",
        },
        {
          label: this.$t("satinalmaSiparisListesi.status.all"),
          value: "T",
        },
      ].forEach(({ label, value }) => {
        const labelEl = document.createElement("label");
        labelEl.className = "satinalma-siparis-listesi-acikkapali-radio";

        const input = document.createElement("input");
        input.type = "radio";
        input.name = "satinalmaSiparisListesiAcikKapaliFilter";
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
        "SatinalmaSiparisi"
      );
      if (tabIndex < 0) {
        return;
      }
      emitter.emit("EvragiYukleSTOK46", evrakno);
      emitter.emit("SayfaDegis", tabIndex);
    },

    async ListeleClick() {
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.acikkapali,
        queryKey: "Stok46eSiparisEvrakGetirListele",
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
    if (this.$i18n && satinalmaSiparisListesiMessages) {
      Object.keys(satinalmaSiparisListesiMessages).forEach((locale) => {
        this.$i18n.mergeLocaleMessage(
          locale,
          satinalmaSiparisListesiMessages[locale]
        );
      });
    }
    this.initTable();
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

<style scoped>
.options {
  padding: 20px;
  margin-top: 20px;
  background-color: rgba(191, 191, 191, 0.15);
}

.caption {
  font-size: 18px;
  font-weight: 500;
}

.option {
  width: 33%;
  display: inline-block;
  margin-top: 10px;
}

.dropdown {
  position: relative;
  display: inline-block;
}

.dropdown-content {
  display: none;
  position: absolute;
  z-index: 1;
}

/* Links inside the dropdown */
.dropdown-content a {
  text-decoration: none;
  display: block;
}

.dropdown:hover .dropdown-content {
  display: block;
}
</style>

<style>
#satinalma-siparis-listesi-page
  .dinamic-table-listele-button.dx-button-mode-contained {
  background-color: #7367f0;
  border-color: #7367f0;
}

#satinalma-siparis-listesi-page
  .dinamic-table-listele-button.dx-button-mode-contained
  .dx-button-text,
#satinalma-siparis-listesi-page
  .dinamic-table-listele-button.dx-button-mode-contained
  .dx-icon {
  color: #fff;
}

#satinalma-siparis-listesi-page
  .dinamic-table-listele-button.dx-button-mode-contained.dx-state-hover {
  background-color: #6258cc;
  border-color: #6258cc;
}

#satinalma-siparis-listesi-page .satinalma-siparis-listesi-acikkapali-filter {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin: 0 10px 0 0;
  padding: 0 4px;
  height: 36px;
  white-space: nowrap;
}

#satinalma-siparis-listesi-page .satinalma-siparis-listesi-acikkapali-radio {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin: 0;
  font-size: 13px;
  color: #626262;
  cursor: pointer;
  user-select: none;
}

#satinalma-siparis-listesi-page
  .satinalma-siparis-listesi-acikkapali-radio
  input {
  margin: 0;
  cursor: pointer;
}

#satinalma-siparis-listesi-page
  .dx-datagrid-header-panel
  .dx-toolbar-item-content
  .satinalma-siparis-listesi-acikkapali-filter {
  vertical-align: middle;
}
</style>
