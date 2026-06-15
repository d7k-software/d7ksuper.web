<template>
  <div id="satinalma-irsaliyesi-siparis-secim-page">
    <div class="vx-row mb-0">
      <div class="vx-col w-full">
        <div ref="gridWrapper" class="w-full">
        <DxDataGrid
          ref="mainGrid"
          :data-source="dataSource"
          width="100%"
          :height="gridHeight"
          :word-wrap-enabled="false"
          :columns="columns"
          :selected-row-keys="selectedRowKeys"
          :show-borders="true"
          :show-row-lines="true"
          :row-alternation-enabled="true"
          @selection-changed="onSelectionChanged"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
          @exporting="onExporting"
          @toolbar-preparing="onToolbarPreparing"
        >
          <DxSelection
            :select-all-mode="allMode"
            :show-check-boxes-mode="checkBoxesMode"
            mode="multiple"
          />
          <DxPaging :page-size="10" />
          <!-- <DxPaging :enabled="false" /> -->
          <DxScrolling column-rendering-mode="virtual" />
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxColumnFixing :enabled="true" />
          <DxStateStoring
            :enabled="true"
            type="custom"
            storage-key="storage"
            :customSave="saveLayout"
          />
          <DxColumnChooser :enabled="true" />
          <DxGroupPanel :visible="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxGrouping :auto-expand-all="true" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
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
  DxScrolling,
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
    DxScrolling,
  },
  data() {
    return {
      gridHeight: 400,
      allMode: "allPages",
      checkBoxesMode: "always",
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
          width: "100px",
        },
        {
          visibleIndex: 2,
          caption: "ArtNo",
          dataField: "ARTNO",
          dataType: "string",
          visible: false,
          width: "100px",
        },
        {
          visibleIndex: 2,
          caption: "Tedarikçi Kodu",
          dataField: "MUSTERIKODU",
          dataType: "string",
          visible: false,
          width: "100px",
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
          caption: "Stok Kodu",
          dataField: "KOD",
          dataType: "string",
          visible: false,
          width: "100px",
        },
        {
          visibleIndex: 4,
          caption: "Stok Kodu",
          dataField: "KOD2",
          dataType: "string",
          visible: true,
          width: "100px",
        },
        {
          visibleIndex: 5,
          caption: "Stok Adı",
          dataField: "AD",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 6,
          caption: "Sipariş Miktarı",
          dataField: "SF_MIKTAR",
          format: "#,##0.000",
          dataType: "number",
          visible: true,
          width: "80px",
        },
        {
          visibleIndex: 7,
          caption: "Sevk Miktar",
          dataField: "SF_NETKAPANANMIK",
          format: "#,##0.000",
          dataType: "number",
          visible: true,
          width: "80px",
        },
        {
          visibleIndex: 8,
          caption: "Bakiye Miktar",
          dataField: "BAKIYE_MIKTAR",
          format: "#,##0.000",
          dataType: "number",
          visible: true,
          width: "80px",
        },
        {
          visibleIndex: 9,
          caption: "Birim",
          dataField: "SF_SF_UNIT",
          dataType: "string",
          visible: true,
          width: "60px",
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
      pageSizes: 10,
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
      selectedRowKeys: [],
      secilililer: [],
    };
  },

  methods: {
    updateGridHeight() {
      updateContentHeight(this, "gridWrapper", "gridHeight");
    },
    onToolbarPreparing(e) {
      if (
        e.toolbarOptions.items.some(
          (item) =>
            item.name === "listeleButton" ||
            item.name === "satinalmaSecButton" ||
            item.name === "acikKapaliFilter"
        )
      ) {
        return;
      }

      const exportIndex = e.toolbarOptions.items.findIndex(
        (item) => item.name === "exportButton"
      );
      const insertIndex =
        exportIndex >= 0 ? exportIndex : e.toolbarOptions.items.length;

      const satinalmaSecItem = {
        location: "after",
        locateInMenu: "never",
        sortIndex: 25,
        widget: "dxButton",
        name: "satinalmaSecButton",
        options: {
          text: "Satınalma İçin Seç",
          hint: "Satınalma İçin Seç",
          icon: "check",
          stylingMode: "contained",
          type: "normal",
          elementAttr: {
            class: "satinalma-sec-button",
          },
          onClick: () => this.AtamakIcinSecim(),
        },
      };

      const acikKapaliItem = {
        location: "after",
        locateInMenu: "never",
        sortIndex: 26,
        name: "acikKapaliFilter",
        template: (_, __, container) => {
          this.renderAcikKapaliFilter(container);
        },
      };

      const listeleItem = {
        location: "after",
        locateInMenu: "never",
        sortIndex: 27,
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
          onClick: () => this.ListeleClick(),
        },
      };

      e.toolbarOptions.items.splice(insertIndex, 0, satinalmaSecItem);
      e.toolbarOptions.items.splice(insertIndex + 1, 0, acikKapaliItem);
      e.toolbarOptions.items.splice(insertIndex + 2, 0, listeleItem);
    },
    renderAcikKapaliFilter(container) {
      container.innerHTML = "";
      this._acikKapaliFilterContainer = container;

      const wrap = document.createElement("div");
      wrap.className = "satinalma-siparis-secim-acikkapali-filter";

      [
        { label: "Açık", value: "A" },
        { label: "Kapalı", value: "K" },
        { label: "Tümü", value: "T" },
      ].forEach(({ label, value }) => {
        const labelEl = document.createElement("label");
        labelEl.className = "satinalma-siparis-secim-acikkapali-radio";

        const input = document.createElement("input");
        input.type = "radio";
        input.name = "satinalmaSiparisAcikKapaliFilter";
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
    onSelectionChanged({ selectedRowKeys, selectedRowsData }) {
      if (!this.selectionChangedBySelectBox) {
        this.prefix = null;
      }

      this.secilililer = selectedRowsData;

      this.selectionChangedBySelectBox = false;
    },
    async AtamakIcinSecim() {
      var satirdata = this.secilililer;
      if (satirdata != null) {
        if (satirdata.length > 0) {
          this.$store
            .dispatch("platformSettingsStore/tabFind", "Satınalmaİrsaliyesi")
            .then((tabIndex) => {
              emitter.emit("SayfaDegis", tabIndex);
              emitter.emit("EvragaEkleSTOK29", satirdata);
            });
        } else {
          notify("Seçili Satır Bulunamadı...", "error", 2500);
          return;
        }
      } else {
        notify("Seçili Satır Bulunamadı...", "error", 2500);
        return;
      }
    },
    async saveLayout(state) {
      state.columns.forEach((element) => {
        var column_custom_ref = this.columns.filter(
          (x) => x.dataField == element.dataField
        )[0];
        if (column_custom_ref.cellTemplate != null)
          element.cellTemplate = column_custom_ref.cellTemplate;
        if (column_custom_ref.format != null)
          element.format = column_custom_ref.format;
        if (column_custom_ref.minWidth != null)
          element.minWidth = column_custom_ref.minWidth;
        if (column_custom_ref.maxWidth != null)
          element.maxWidth = column_custom_ref.maxWidth;
        if (column_custom_ref.caption != null)
          element.caption = column_custom_ref.caption;
      });
      var compId = this.comp.key;
      var request = {
        userId: "0",
        componentKey: compId,
        settingText: JSON.stringify(state.columns),
      };
      var response = await this.$http.post(
        "v1/UserSetting/AddSettingByComponent",
        request
      );
    },
    async ListeleClick() {
      this.$vs.loading();
      var seciliKEy = localStorage.getItem("secilenFirmaKeyi");
      var orgu = "";
      if (this.acikkapali == "A") {
        orgu = orgu + " and STOK46T.ACIKKAPALI <> 'K' ";
      }

      if (this.acikkapali == "K") {
        orgu = orgu + " and STOK46T.ACIKKAPALI = 'K' ";
      }
      this.kriterler1 = {
        metin1: orgu,
        queryKey: "SatinalmaIrsaliyesiStok46eSiparisBilgileriniGetirListele",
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

      // this.dataSource.store( data = JSON.parse(response.data.data.dataJson));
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

/* .dropbtn {
  background-color: #04aa6d;
  color: white;
  padding: 16px;
  font-size: 16px;
  border: none;
} */

/* The container <div> - needed to position the dropdown content */
.dropdown {
  position: relative;
  display: inline-block;
}

/* Dropdown Content (Hidden by Default) */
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

/* Change color of dropdown links on hover */

/* Show the dropdown menu on hover */
.dropdown:hover .dropdown-content {
  display: block;
}
</style>

<style>
.dinamic-table-listele-button.dx-button-mode-contained {
  background-color: #7367f0;
  border-color: #7367f0;
}

.dinamic-table-listele-button.dx-button-mode-contained .dx-button-text,
.dinamic-table-listele-button.dx-button-mode-contained .dx-icon {
  color: #fff;
}

.dinamic-table-listele-button.dx-button-mode-contained.dx-state-hover {
  background-color: #6258cc;
  border-color: #6258cc;
}

.satinalma-sec-button.dx-button-mode-contained {
  background-color: #ff9f43;
  border-color: #ff9f43;
}

.satinalma-sec-button.dx-button-mode-contained .dx-button-text,
.satinalma-sec-button.dx-button-mode-contained .dx-icon {
  color: #fff;
}

.satinalma-sec-button.dx-button-mode-contained.dx-state-hover {
  background-color: #e68f3c;
  border-color: #e68f3c;
}

.satinalma-siparis-secim-acikkapali-filter {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin: 0 10px;
  padding: 0 4px;
  height: 36px;
  white-space: nowrap;
}

.satinalma-siparis-secim-acikkapali-radio {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin: 0;
  font-size: 13px;
  color: #626262;
  cursor: pointer;
  user-select: none;
}

.satinalma-siparis-secim-acikkapali-radio input {
  margin: 0;
  cursor: pointer;
}

.dx-datagrid-header-panel
  .dx-toolbar-item-content
  .satinalma-siparis-secim-acikkapali-filter {
  vertical-align: middle;
}
</style>
