<template>
  <div>
    <!-- COL AREA -->
    <div class="vx-row">
      <!-- COL 2 -->
      <div class="vx-col w-full sm:w-3/12">
        <vs-radio
          color="success"
          v-model="acikkapali"
          vs-value="A"
          style="width: 70px"
          >Açık</vs-radio
        >
        <vs-radio
          color="danger"
          v-model="acikkapali"
          vs-value="K"
          style="width: 80px"
          >Kapalı</vs-radio
        >
        <vs-radio
          color="dark"
          v-model="acikkapali"
          vs-value="T"
          style="width: 70px"
          >Tümü</vs-radio
        >
      </div>
      <div class="vx-col w-full sm:w-7/12"></div>
      <div class="vx-col w-full sm:w-2/12">
        <vs-button class="w-full" width="100%" @click="ListeleClick()"
          >LİSTELE</vs-button
        >
      </div>
    </div>
    <!-- COL 2 -->
    <div class="vx-row" style="margin-top: 15px">
      <!-- COL 2 -->
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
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
          height="65vh"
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
          dataField: "TARIH",
          caption: "Tarih",
          dataType: "date",
          format: "dd/MM/yyyy",
          visible: true,
        },
        {
          visibleIndex: 7,
          dataField: "SAAT",
          caption: "Saat",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 8,
          caption: "Siparişi Alan",
          dataField: "SIPIALAN",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 9,
          caption: "Siparişi Veren",
          dataField: "SIPIVEREN",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 10,
          caption: "Miktar",
          dataField: "SF_MIKTAR",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
        },
        {
          visibleIndex: 11,
          caption: "Sevk Miktar",
          dataField: "SF_NETKAPANANMIK",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
        },
        {
          visibleIndex: 12,
          caption: "Bakiye Miktar",
          dataField: "BAKIYE",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
        },
        {
          visibleIndex: 13,
          caption: "Tutar",
          dataField: "OR_TUTAR",
          format: "#,##0.####",
          dataType: "number",
          visible: true,
        },
        {
          visibleIndex: 14,
          caption: "Para Birimi",
          dataField: "PRICEUNIT",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 15,
          caption: "TL Tutar",
          dataField: "TL_TUTAR",
          format: "#,##0.####",
          dataType: "number",
          visible: true,
        },
        {
          visibleIndex: 16,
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

  methods: {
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
      var seciliKEy = localStorage.getItem("secilenFirmaKeyi");
      var orgu = "";
      if (this.acikkapali == "A") {
        orgu =
          orgu +
          ` and (SELECT TOP 1 ACIKKAPALI FROM ${seciliKEy}.dbo.STOK40T WHERE STOK40E.EVRAKNO = STOK40T.EVRAKNO AND STOK40T.ACIKKAPALI <> 'K') IS NOT NULL `;
      }

      if (this.acikkapali == "K") {
        orgu =
          orgu +
          ` and (SELECT TOP 1 ACIKKAPALI FROM ${seciliKEy}.dbo.STOK40T WHERE STOK40E.EVRAKNO = STOK40T.EVRAKNO AND STOK40T.ACIKKAPALI <> 'K') IS NULL `;
      }
      this.kriterler1 = {
        metin1: orgu,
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
    },
    
  },
  created() {

  },
};
</script>
<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
