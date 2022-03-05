<template>
  <div id="profile-page" style="z-index: 8 !important">
    <!-- COL AREA -->
    <div class="vx-row">
      <div
        class="vx-row options w-full"
        style="
          width: 100%;
          margin: auto;
          margin-top: 0px;
          padding-top: 5px;
          padding-bottom: 5px;
        "
      >
        <div
          class="vx-row w-full"
          style="width: 100%; margin-left: 0px; margin-top: 0px"
        >
          <div class="vx-col sm:w-1/6 w-full" style="margin-left: 0px">
            <div class="w-full">
              <span>Müşteri Adı</span>
            </div>
            <div class="w-full">
              <vs-input
                v-model="musteriadi"
                label=""
                class="w-full"
                autocomplete="nope"
              />
            </div>
          </div>
          <div class="vx-col sm:w-1/6 w-full" style="margin-left: 0px">
            <!--Ödeme Türü -->
            <div class="vx-col w-full">
              <span>Başlangıç Tarihi</span>
            </div>

            <div class="vx-col w-full">
              <DxDateBox
                :value="now"
                type="date"
                v-model="tarih1"
                style="width: 85% !important"
                :format="kriterDateFormat"
              />

              <div
                class="
                  con-text-validation
                  span-text-validation-danger
                  vs-input--text-validation-span
                "
              >
                <span class="span-text-validation"> .</span>
              </div>
            </div>
          </div>
          <div class="vx-col sm:w-1/6 w-full" style="margin-left: 0px">
            <!--Ödeme Türü -->
            <div class="vx-col w-full">
              <span>Bitiş Tarihi</span>
            </div>

            <div class="vx-col w-full">
              <DxDateBox
                :value="now"
                type="date"
                v-model="tarih2"
                style="width: 85% !important"
                :format="kriterDateFormat"
              />

              <div
                class="
                  con-text-validation
                  span-text-validation-danger
                  vs-input--text-validation-span
                "
              >
                <span class="span-text-validation"> .</span>
              </div>
            </div>
          </div>
          <div class="vx-col sm:w-1/6 w-full" style="margin-left: 0px">
            <div class="w-full">
              <span>Ürün Adı</span>
            </div>
            <div class="w-full">
              <vs-input
                v-model="stokadi"
                label=""
                class="w-full"
                autocomplete="nope"
              />
            </div>
          </div>
          <div class="vx-col sm:w-1/6 w-full" style="margin-left: 0px">
            <div class="vx-col w-full" style="padding-bottom: 10px">
              <span>Durum</span>
            </div>

            <vs-radio
              color="success"
              v-model="acikkapali2"
              vs-value="A"
              style="width: 70px"
              >Açık</vs-radio
            >
            <vs-radio
              color="danger"
              v-model="acikkapali2"
              vs-value="K"
              style="width: 80px"
              >Kapalı</vs-radio
            >
            <vs-radio
              color="dark"
              v-model="acikkapali2"
              vs-value="T"
              style="width: 70px"
              >Tümü</vs-radio
            >
          </div>
          <div class="vx-col sm:w-1/6 w-full" style="float: right">
            <div class="w-full">
              <span> . </span>
            </div>
            <vs-button width="100%" @click="ListeleClick2()">LİSTELE</vs-button>
          </div>
        </div>
      </div>

      <!-- COL 2 -->

      <!-- COL 2 -->
      <div
        class="vx-row options w-full"
        style="
          width: 100%;
          margin: auto;
          margin-top: 0px;
          padding-top: 5px;
          padding-bottom: 5px;
        "
      >
        <DxDataGrid
          :data-source="dataSource"
          width="100%"
          height="650px"
          :word-wrap-enabled="false"
          :columns="columns"
          :show-borders="true"
          :show-row-lines="true"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
        >
          <DxPaging :enabled="false" />
          <!-- :page-size="15" -->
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
          <DxSummary>
            <DxTotalItem
              column="SF_MIKTAR"
              value-format="#,##0.###"
              summary-type="sum"
              display-format="{0}"
              alignment="right"
            />
            <DxTotalItem
              column="SF_NETKAPANANMIK"
              value-format="#,###"
              summary-type="sum"
              display-format="{0}"
              alignment="right"
            />
            <DxTotalItem
              column="BAKIYE_MIKTAR"
              value-format="#,##0.###"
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
//import vSelect from "vue-select";
import {
  DxDataGrid,
  DxColumn,
  DxSummary,
  DxTotalItem,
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
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import { exportDataGrid } from "devextreme/excel_exporter";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import * as lang from "vuejs-datepicker/src/locale";
import "flatpickr/dist/flatpickr.css";
import DxDateBox from "devextreme-vue/date-box";
import DatePicker from "vue2-datepicker";
import "vue2-datepicker/index.css";
import DateBox from "devextreme/ui/date_box";
import notify from "devextreme/ui/notify";
import moment from "moment";

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default {
  props: ["url", "comp"],
  components: {
    DxCheckBox,
    DxPopup,
    DxScrollView,
    DxButton,
    DxDataGrid,
    DxDateBox,
    DateBox,
    DxColumn,
    DxSummary,
    DxTotalItem,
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
    DatePicker,
    DxScrolling,
  },
  data() {
    return {
      url: "",
      now: null,
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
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
          caption: "Tarih",
          dataField: "TARIH",
          dataType: "date",
          format: "dd/MM/yyyy",
          visible: true,
          //width: "100px",
        },
        {
          visibleIndex: 3,
          caption: "Müşteri",
          dataField: "MUSTERIKODU_AD",
          dataType: "string",
          visible: true,
          //width: "100px",
        },
        {
          visibleIndex: 4,
          caption: "Stok Kodu",
          dataField: "KOD",
          dataType: "string",
          //visible: true,
        },
        {
          visibleIndex: 5,
          caption: "Stok Adı",
          dataField: "AD",
          dataType: "string",
          //visible: true,
        },

        {
          visibleIndex: 6,
          caption: "Sipariş Miktar",
          dataField: "SF_MIKTAR",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
          //width: "80px",
        },
        {
          visibleIndex: 7,
          caption: "Birim",
          dataField: "SF_SF_UNIT",
          dataType: "string",
          //visible: true,
        },
        {
          visibleIndex: 8,
          caption: "Üretilen Miktar",
          dataField: "URETILEN_MIKTAR",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
          //width: "80px",
        },
        {
          visibleIndex: 9,
          caption: "Sevk Edilen",
          dataField: "SF_NETKAPANANMIK",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
          //width: "80px",
        },
        {
          visibleIndex: 10,
          caption: "Bakiye Miktar",
          dataField: "BAKIYE_MIKTAR",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
          //width: "80px",
        },
        {
          visibleIndex: 11,
          caption: "Stok Miktar",
          dataField: "STOK_MIKTAR",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
          //width: "80px",
        },
        {
          visibleIndex: 12,
          caption: "Termin Tarihi",
          dataField: "RTESTARIH",
          dataType: "date",
          format: "dd/MM/yyyy",
          visible: true,
          //width: "100px",
        },
        {
          visibleIndex: 13,
          caption: "Birim Fiyat",
          dataField: "OR_FIYAT",
          format: "#,##0.00",
          dataType: "number",
          visible: true,
          //width: "80px",
        },
        {
          visibleIndex: 14,
          caption: "Para Birim",
          dataField: "PRICEUNIT",
          dataType: "string",
          //visible: true,
        },
        {
          visibleIndex: 15,
          caption: "Kur",
          dataField: "KUR",
          format: "#,##0.######",
          dataType: "number",
          visible: true,
          //width: "80px",
        },
        {
          visibleIndex: 16,
          caption: "Toplam Tutar",
          dataField: "OR_TUTAR",
          format: "#,##0.00",
          dataType: "number",
          visible: true,
          //width: "80px",
        },
        {
          visibleIndex: 17,
          caption: "TL Tutar",
          dataField: "TL_TUTAR",
          format: "#,##0.00",
          dataType: "number",
          visible: true,
          //width: "80px",
        },
      ],
      dataSource: null,
      selected: "",
      taskEndPopup: false,
      selectedEndTask: [],
      pageSizes: 500,
      pageSizesDetay: 500,
      openPopup: false,
      isShowType: false,
      isNavOpen: false,
      newsData: [],
      details: [],
      wasSidebarOpen: null,
      pageSizes: [20, 50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 500 },
      },
      musteriadi: "",
      stokadi: "",
      tarih1: null,
      tarih2: null,
      acikkapali2: "A",
      popupActivo: false,
      popupAdd: false,
      languages: lang,
    };
  },

  methods: {
    formatDate(newDate) {
      return moment(newDate).format("YYYY-MM-DD");
    },
    async ListeleClick2() {
      this.dataSource = null;
      var orgu = "1 = 1 ";
      console.log("0");
      if (this.musteriadi != "") {
        orgu = orgu + " and CARI00.AD like '%" + this.musteriadi.trim() + "%' ";
      }
      console.log("1");
      if (this.tarih1 != "" && this.tarih1 != null) {
        orgu = orgu + " and TARIH >= '" + dateConvert(this.tarih1) + "' ";
      }
      if (this.tarih2 != "" && this.tarih2 != null) {
        orgu = orgu + " and TARIH <= '" + dateConvert(this.tarih2) + "' ";
      }
      if (this.stokadi != "") {
        orgu = orgu + " and STOK00.AD like '%" + this.stokadi.trim() + "%' ";
      }
      console.log("3");
      if (this.acikkapali2 == "A") {
        orgu = orgu + " and STOK40T.ACIKKAPALI <> 'K' ";
      }

      if (this.acikkapali2 == "K") {
        orgu = orgu + " and STOK40T.ACIKKAPALI = 'K' ";
      }
      console.clear();
      console.log(orgu);
      this.kriterler1 = {
        metin1: orgu,
        queryKey: "SatisAkibetRaporu01",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.dataSource = JSON.parse(response.data.data.dataJson);

      // this.dataSource.store( data = JSON.parse(response.data.data.dataJson));
      //this.$vs.loading.close();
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
};

function dateConvert(deger) {
  deger = String(deger);
  var ayc = "";

  if (deger.substr(4, 3) == "Jan") {
    ayc = "01";
  }
  if (deger.substr(4, 3) == "Feb") {
    ayc = "02";
  }
  if (deger.substr(4, 3) == "Mar") {
    ayc = "03";
  }
  if (deger.substr(4, 3) == "Apr") {
    ayc = "04";
  }
  if (deger.substr(4, 3) == "May") {
    ayc = "05";
  }
  if (deger.substr(4, 3) == "Jun") {
    ayc = "06";
  }
  if (deger.substr(4, 3) == "Jul") {
    ayc = "07";
  }
  if (deger.substr(4, 3) == "Aug") {
    ayc = "08";
  }
  if (deger.substr(4, 3) == "Sep") {
    ayc = "09";
  }
  if (deger.substr(4, 3) == "Oct") {
    ayc = "10";
  }
  if (deger.substr(4, 3) == "Nov") {
    ayc = "11";
  }
  if (deger.substr(4, 3) == "Dec") {
    ayc = "12";
  }
  var ay = ayc;
  var gun = deger.substr(8, 2);
  var yil = deger.substr(11, 4);
  return yil + "/" + ay + "/" + gun;
}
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





