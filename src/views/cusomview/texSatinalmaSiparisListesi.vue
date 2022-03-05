<template>
  <div id="profile-page">
    <!-- COL AREA -->
    <div class="vx-row">
      <!-- COL 2 -->
      <div class="vx-col w-full">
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

        <vs-button
          style="margin-left: 5px; float: right; margin-top: -12px !important"
          width="100%"
          @click="ListeleClick()"
          >LİSTELE</vs-button
        >
      </div>
      <!-- COL 2 -->
      <div class="vx-row options w-full">
        <DxDataGrid
          :data-source="dataSource"
          width="100%"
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
        >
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
          <!-- <DxColumn
              caption="İşlem"
              cell-template="cariKartTemplate"
              :width="120"
            /> -->
          <template #cariKartTemplate="{ data }">
            <div class="flex flex-wrap">
              <vs-button
                color="warning"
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
                  @click="siparisiAc(data)"
                />
              </vs-button>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
  </div>
</template>
<script>
//import vSelect from "vue-select";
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
var emitter = require("tiny-emitter/instance");

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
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
      url: "",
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
          //width: "100px",
        },
        {
          visibleIndex: 2,
          caption: "Tedarikçi Kodu",
          dataField: "MUSTERIKODU",
          dataType: "string",
          visible: true,
          //width: "100px",
        },
        {
          visibleIndex: 3,
          caption: "Tedarikçi Adı",
          dataField: "MUSTERIKODU_AD",
          dataType: "string",
          visible: true,
          //width: "250px",
        },
        {
          visibleIndex: 4,
          caption: "Not 1",
          dataField: "SIPLEILGILINOTLAR_1",
          dataType: "string",
          visible: true,
          //width: "100px",
        },
        {
          visibleIndex: 5,
          caption: "Not 2",
          dataField: "SIPLEILGILINOTLAR_2",
          dataType: "string",
          visible: true,
          //width: "100px",
        },
        {
          visibleIndex: 6,
          caption: "Siparişi Alan",
          dataField: "SIPIALAN",
          dataType: "string",
          visible: true,
          //width: "150px",
        },
        {
          visibleIndex: 7,
          caption: "Siparişi Veren",
          dataField: "SIPIVEREN",
          dataType: "string",
          visible: true,
          //width: "150px",
        },
        {
          visibleIndex: 8,
          caption: "Miktar",
          dataField: "SF_MIKTAR",
          format: "#,##0.000",
          dataType: "number",
          visible: true,
          //width: "80px",
        },
        {
          visibleIndex: 9,
          caption: "Sevk Miktar",
          dataField: "SF_NETKAPANANMIK",
          format: "#,##0.000",
          dataType: "number",
          visible: true,
          //width: "80px",
        },
        {
          visibleIndex: 10,
          caption: "Bakiye Miktar",
          dataField: "BAKIYE",
          format: "#,##0.000",
          dataType: "number",
          visible: true,
          //width: "80px",
        },
        {
          visibleIndex: 11,
          caption: "Tutar",
          dataField: "OR_TUTAR",
          format: "#,##0.00",
          dataType: "number",
          visible: true,
          //width: "80px",
        },
        {
          visibleIndex: 12,
          caption: "Para Birimi",
          dataField: "PRICEUNIT",
          dataType: "string",
          visible: true,
          //width: "60px",
        },
        {
          visibleIndex: 13,
          caption: "TL Tutar",
          dataField: "TL_TUTAR",
          format: "#,##0.00",
          dataType: "number",
          visible: true,
          //width: "80px",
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
    };
  },

  methods: {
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
      emitter.emit("SiparisYukleSTOK46", evrakno);
      emitter.emit("SayfaDegis", 0);
    },
    async saveLayout(state) {
      console.log("States", state);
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
        orgu =
          orgu +
          ` and (SELECT TOP 1 ACIKKAPALI FROM ${seciliKEy}.dbo.STOK46T WHERE STOK46E.EVRAKNO = STOK46T.EVRAKNO AND STOK46T.ACIKKAPALI <> 'K') IS NOT NULL `;
      }

      if (this.acikkapali == "K") {
        orgu =
          orgu +
          ` and (SELECT TOP 1 ACIKKAPALI FROM ${seciliKEy}.dbo.STOK46T WHERE STOK46E.EVRAKNO = STOK46T.EVRAKNO AND STOK46T.ACIKKAPALI <> 'K') IS NULL `;
      }
      this.kriterler1 = {
        metin1: orgu,
        queryKey: "Stok46eSiparisBilgileriniGetirListele",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      console.log(JSON.parse(response.data.data.dataJson));
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: JSON.parse(response.data.data.dataJson),
          key: "ID",
        }),
      });

      // this.dataSource.store( data = JSON.parse(response.data.data.dataJson));
      this.$vs.loading.close();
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
  // mounted() {
  //   this.wasSidebarOpen = this.$store.state.reduceButton;
  //   this.$store.commit("TOGGLE_REDUCE_BUTTON", true);
  // },
  // beforeDestroy() {
  //   if (!this.wasSidebarOpen) this.$store.commit("TOGGLE_REDUCE_BUTTON", false);
  // },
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





