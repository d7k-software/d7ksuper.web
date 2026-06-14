<template>
  <div>
    <div class="vx-row mb-0">
      <div class="vx-col w-full">
        <div ref="gridWrapper">
        <DxDataGrid
          :data-source="dataSource"
          :height="gridHeight"
          :word-wrap-enabled="false"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
          :columns="columns"
          :show-borders="true"
          :show-row-lines="true"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          @exporting="onExporting"
          @option-changed="onOptionChanged"
          @toolbar-preparing="onToolbarPreparing"
        >
          <DxPaging :page-size="50" />
          <DxStateStoring :enabled="true" type="custom" storage-key="your-grid-key" :customSave="saveLayout"
            :customLoad="loadLayout" />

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
          <DxSummary>
            <DxTotalItem
              column="SF_MIKTAR"
              value-format="#,##0.###"
              summary-type="sum"
              display-format="{0}"
              alignment="right"
            />
            <DxTotalItem
              column="OR_TUTAR"
              value-format="#,##0.##"
              summary-type="sum"
              display-format="{0}"
              alignment="right"
            />
            <DxTotalItem
              column="TL_TUTAR"
              value-format="#,##0.##"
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
  DxSummary,
  DxTotalItem,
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
    DxSummary,
    DxTotalItem,
  },
  data() {
    return {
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
          caption: "Öngörü No",
          dataField: "ONGORUNO",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 2,
          caption: "Sipariş No",
          dataField: "EVRAKNO",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 3,
          caption: "Tedarikçi Kodu",
          dataField: "MUSTERIKODU",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 4,
          caption: "Tedarikçi Adı",
          dataField: "MUSTERIKODU_AD",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 5,
          caption: "Not 1",
          dataField: "SIPLEILGILINOTLAR_1",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 6,
          caption: "Not 2",
          dataField: "SIPLEILGILINOTLAR_2",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 7,
          dataField: "TARIH",
          caption: "Tarih",
          dataType: "date",
          format: "dd/MM/yyyy",
          visible: true,
        },
        {
          visibleIndex: 8,
          dataField: "SAAT",
          caption: "Saat",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 9,
          caption: "Siparişi Alan",
          dataField: "SIPIALAN",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 10,
          caption: "Siparişi Veren",
          dataField: "SIPIVEREN",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 11,
          caption: "Miktar",
          dataField: "SF_MIKTAR",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
        },
        {
          visibleIndex: 12,
          caption: "Sevk Miktar",
          dataField: "SF_NETKAPANANMIK",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
        },
        {
          visibleIndex: 13,
          caption: "Bakiye Miktar",
          dataField: "BAKIYE",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
        },
        {
          visibleIndex: 14,
          caption: "Tutar",
          dataField: "OR_TUTAR",
          format: "#,##0.####",
          dataType: "number",
          visible: true,
        },
        {
          visibleIndex: 15,
          caption: "Para Birimi",
          dataField: "PRICEUNIT",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 16,
          caption: "TL Tutar",
          dataField: "TL_TUTAR",
          format: "#,##0.####",
          dataType: "number",
          visible: true,
        },
        {
          visibleIndex: 17,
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
      gridHeight: 400,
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
      if (e.toolbarOptions.items.some((item) => item.name === "listeleButton")) {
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
        sortIndex: 28,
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

      e.toolbarOptions.items.splice(insertIndex, 0, listeleItem);
      e.toolbarOptions.items.splice(insertIndex, 0, acikKapaliItem);
    },

    renderAcikKapaliFilter(container) {
      container.innerHTML = "";
      this._acikKapaliFilterContainer = container;

      const wrap = document.createElement("div");
      wrap.className = "satis-siparis-listesi-acikkapali-filter";

      [
        { label: "Açık", value: "A" },
        { label: "Kapalı", value: "K" },
        { label: "Tümü", value: "T" },
      ].forEach(({ label, value }) => {
        const labelEl = document.createElement("label");
        labelEl.className = "satis-siparis-listesi-acikkapali-radio";

        const input = document.createElement("input");
        input.type = "radio";
        input.name = "satisSiparisAcikKapaliFilter";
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

        async onOptionChanged(e) {
      const keysToTrack = [
        "columns", "grouping", "sorting", "paging", "filterValue",
        "columnChooser", "columnFixing"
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
        settingText: json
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
      var tabs = this.$store.getters["platformSettingsStore/getTabs"];
      // console.log("ta", tabs);

      // console.log("comp", this.comp);

      var tabIndex = tabs.findIndex(
        (s) => s.tabId.slice(0, -1) == "SatışSiparişi"
      );
      var evrakno = data.data.EVRAKNO;

      emitter.emit("EvragiYukleSTOK46", evrakno);
      emitter.emit("SayfaDegis", tabIndex);
    },

    async ListeleClick() {
      this.$vs.loading();

      this.kriterler1 = {
        metin1: this.acikkapali,
        queryKey: "Stok40eSiparisEvrakGetirListele",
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
      this.updateGridHeight();
    },
    
  },
  created() {

  },
};
</script>
<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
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

.satis-siparis-listesi-acikkapali-filter {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin: 0 10px 0 0;
  padding: 0 4px;
  height: 36px;
  white-space: nowrap;
}

.satis-siparis-listesi-acikkapali-radio {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin: 0;
  font-size: 13px;
  color: #626262;
  cursor: pointer;
  user-select: none;
}

.satis-siparis-listesi-acikkapali-radio input {
  margin: 0;
  cursor: pointer;
}

.dx-datagrid-header-panel
  .dx-toolbar-item-content
  .satis-siparis-listesi-acikkapali-filter {
  vertical-align: middle;
}
</style>
