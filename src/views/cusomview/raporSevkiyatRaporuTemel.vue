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
                v-model="kriterler.musteriadi"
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
                v-model="kriterler.tarih1"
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
                v-model="kriterler.tarih2"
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
              <span>Desen</span>
            </div>
            <div class="w-full">
              <vs-input
                v-model="kriterler.sayisal1"
                label=""
                class="w-full"
                autocomplete="nope"
              />
            </div>
          </div>
          <div class="vx-col sm:w-1/6 w-full" style="margin-left: 0px">
            <div class="w-full">
              <span>Renk Kodu</span>
            </div>
            <div class="w-full">
              <vs-input
                v-model="kriterler.sayisal2"
                label=""
                class="w-full"
                autocomplete="nope"
              />
            </div>
          </div>
          <div class="vx-col sm:w-1/6 w-full" style="float: right">
            <div class="w-full">
              <span> . </span>
            </div>
            <vs-button width="100%" @click="ListeleClick()">LİSTELE</vs-button>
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
              column="SEVK_METRE"
              value-format="#,##0.0"
              summary-type="sum"
              display-format="{0}"
              alignment="right"
            />
            <DxTotalItem
              column="SEVK_KG"
              value-format="#,##0.00"
              summary-type="sum"
              display-format="{0}"
              alignment="right"
            />
            <DxTotalItem
              column="SEVK_ROLIK"
              value-format="#,##0"
              summary-type="sum"
              display-format="{0}"
              alignment="right"
            />
          </DxSummary>
          <template #raporSevkiyatRaporuTemelDetayTemplate="{ data }">
            <div class="flex flex-wrap">
              <vs-button
                color="warning"
                style="
                  padding: 0.35rem 2rem !important;
                  padding-left: 0px !important;
                  padding-top: 0px !important;
                  padding-top: 0px !important;
                  width: 40px;
                "
              >
                <vs-avatar
                  style="
                    height: 100%;
                    margin-left: 0px !important;
                    margin-bottom: 3px !important;
                  "
                  icon-pack="feather"
                  icon="icon-zoom-in"
                  @click="popupDetay(data), (popupAdd = true)"
                />
              </vs-button>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
    <vs-popup
      fullscreen
      class="holamundo"
      title="Temel Sevkiyat Raporu Detay"
      :active.sync="popupAdd"
      style="z-index: 9 !important"
    >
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
          id="dataGridDetay"
          :data-source="dataSourceDetay"
          width="100%"
          height="650px"
          :word-wrap-enabled="false"
          :columns="columnsDetay"
          :show-borders="true"
          :show-row-lines="true"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          :remote-operations="false"
          :hover-state-enabled="true"
          column-resizing-mode="widget"
          :column-min-width="50"
        >
          <DxPaging :enabled="false" />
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
            :customSave="saveLayoutDetay"
          />
          <DxColumnChooser :enabled="true" />
          <DxGroupPanel :visible="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" style="z-index: 10 !important" />
          <DxGrouping :auto-expand-all="true" />
          <DxExport :enabled="true" />
          <DxSummary>
            <DxTotalItem
              column="SEVK_METRE"
              value-format="#,##0.0"
              summary-type="sum"
              display-format="{0}"
              alignment="right"
            />
            <DxTotalItem
              column="SEVK_KG"
              value-format="#,##0.00"
              summary-type="sum"
              display-format="{0}"
              alignment="right"
            />
            <DxTotalItem
              column="SEVK_ROLIK"
              value-format="#,##0"
              summary-type="sum"
              display-format="{0}"
              alignment="right"
            />
          </DxSummary>
        </DxDataGrid>
      </div>
    </vs-popup>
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
          caption: "Mamül Kodu",
          dataField: "MAMUL_KODU",
          dataType: "string",
          visible: true,
          //width: "100px",
        },
        {
          visibleIndex: 1,
          caption: "Sevk Tarihi",
          dataField: "SEVKTARIHI",
          dataType: "date",
          format: "dd/MM/yyyy",
          visible: true,
          //width: "100px",
        },
        {
          visibleIndex: 2,
          caption: "Satış Dökümanı",
          dataField: "SATISDOKUMANI",
          dataType: "string",
          visible: true,
          //width: "100px",
        },
        {
          visibleIndex: 3,
          caption: "Müşteri",
          dataField: "MUSTERI",
          dataType: "string",
          //visible: true,
        },
        {
          visibleIndex: 4,
          caption: "Müşteri Temsilcisi",
          dataField: "MUSTERI_TEMSILCISI",
          dataType: "string",
          //visible: true,
        },
        {
          visibleIndex: 5,
          caption: "Tip Kodu",
          dataField: "TIP_KODU",
          dataType: "string",
          visible: true,
          //width: "100px",
        },
        {
          visibleIndex: 6,
          caption: "Desen",
          dataField: "DESEN",
          dataType: "string",
          visible: true,
          //width: "60px",
        },
        {
          visibleIndex: 7,
          caption: "Ham.Varyt",
          dataField: "HAMVRY",
          dataType: "string",
          visible: true,
          //width: "60px",
        },
        {
          visibleIndex: 8,
          caption: "Renk Kodu",
          dataField: "RENK_KODU",
          dataType: "string",
          visible: true,
          //width: "80px",
        },
        {
          visibleIndex: 9,
          caption: "Renk Kodu Tanımı",
          dataField: "RENK_KODU_TANIMI",
          dataType: "string",
          visible: true,
          //width: "70px",
        },
        {
          visibleIndex: 10,
          caption: "Baskı Kodu",
          dataField: "BASKI_KODU",
          dataType: "string",
          visible: true,
          //width: "90px",
        },
        {
          visibleIndex: 11,
          caption: "Kalite Seviyesi",
          dataField: "KALITE SEVIYESI",
          format: "#,##0",
          dataType: "number",
          visible: true,
          //width: "60px",
        },
        {
          visibleIndex: 12,
          caption: "Sevk Metre",
          dataField: "SEVK_METRE",
          format: "#,##0.0",
          dataType: "number",
          visible: true,
          //width: "80px",
        },
        {
          visibleIndex: 13,
          caption: "Sevk Kg",
          dataField: "SEVK_KG",
          format: "#,##0.00",
          dataType: "number",
          visible: true,
          //width: "80px",
        },
        {
          visibleIndex: 14,
          caption: "Sevk Rolik",
          dataField: "SEVK_ROLIK",
          dataType: "number",
          visible: true,
          //width: "80px",
        },

        {
          visibleIndex: 15,
          dataField: "ACTION_RAPOR1",
          caption: "...",
          dataType: "string",
          width: 45,
          visible: true,
          fixed: true,
          fixedPosition: "right",
          cellTemplate: "raporSevkiyatRaporuTemelDetayTemplate",
        },
      ],
      columnsDetay: [
        {
          visibleIndex: 0,
          caption: "Mamül Kodu",
          dataField: "MAMUL_KODU",
          dataType: "string",
          visible: true,
          //width: "100px",
        },
        {
          visibleIndex: 1,
          caption: "Sevk Tarihi",
          dataField: "SEVKTARIHI",
          dataType: "date",
          format: "dd/MM/yyyy",
          visible: true,
          //width: "100px",
        },
        {
          visibleIndex: 2,
          caption: "Satış Dökümanı",
          dataField: "SATISDOKUMANI",
          dataType: "string",
          visible: true,
          //width: "100px",
        },
        {
          visibleIndex: 3,
          caption: "Müşteri",
          dataField: "MUSTERI",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 4,
          caption: "Müşteri Temsilcisi",
          dataField: "MUSTERI_TEMSILCISI",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 5,
          caption: "Tip Kodu",
          dataField: "TIP_KODU",
          dataType: "string",
          visible: true,
          //width: "100px",
        },
        {
          visibleIndex: 6,
          caption: "Desen",
          dataField: "DESEN",
          dataType: "string",
          visible: true,
          //width: "60px",
        },
        {
          visibleIndex: 7,
          caption: "Ham.Varyt",
          dataField: "HAMVRY",
          dataType: "string",
          visible: true,
          width: "60px",
        },
        {
          visibleIndex: 8,
          caption: "Renk Kodu",
          dataField: "RENK_KODU",
          dataType: "string",
          visible: true,
          //width: "80px",
        },
        {
          visibleIndex: 9,
          caption: "Renk Kodu Tanımı",
          dataField: "RENK_KODU_TANIMI",
          dataType: "string",
          visible: true,
          width: "70px",
        },
        {
          visibleIndex: 10,
          caption: "Baskı Kodu",
          dataField: "BASKI_KODU",
          dataType: "string",
          visible: true,
          //width: "90px",
        },
        {
          visibleIndex: 11,
          caption: "Kalite Seviyesi",
          dataField: "KALITE SEVIYESI",
          format: "#,##0",
          dataType: "number",
          visible: true,
          //width: "60px",
        },
        {
          visibleIndex: 12,
          caption: "Top Barkodu",
          dataField: "TOPBARKODU",
          dataType: "string",
          visible: true,
          //width: "80px",
        },

        {
          visibleIndex: 13,
          caption: "Sevk Metre",
          dataField: "SEVK_METRE",
          format: "#,##0.0",
          dataType: "number",
          visible: true,
          // width: "80px",
        },
        {
          visibleIndex: 14,
          caption: "Sevk Kg",
          dataField: "SEVK_KG",
          format: "#,##0.00",
          dataType: "number",
          visible: true,
          //width: "80px",
        },
        {
          visibleIndex: 15,
          caption: "Sevk Rolik",
          dataField: "SEVK_ROLIK",
          dataType: "number",
          visible: true,
          //width: "80px",
        },
      ],
      dataSource: null,
      dataSourceDetay: null,
      dataSub: null,
      isMaster: false,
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
      kriterler: {
        musteriadi: "",
        tarih1: null,
        tarih2: null,
        sayisal1: "",
        sayisal2: "",
      },

      popupActivo: false,
      popupAdd: false,
      languages: lang,
      //yukseklik: window.innerHeight,
    };
  },

  methods: {
    formatDate(newDate) {
      return moment(newDate).format("YYYY-MM-DD");
    },
    async popupDetay(detay) {
      this.$vs.loading();
      var orgu = "";
      orgu =
        orgu +
        " and SEVKTARIHI = '" +
        this.formatDate(detay.data.SEVKTARIHI) +
        "' ";
      orgu = orgu + " and MAMUL_KODU = '" + detay.data.MAMUL_KODU + "' ";
      orgu = orgu + " and SATISDOKUMANI = '" + detay.data.SATISDOKUMANI + "' ";
      orgu =
        orgu + " and KALITE_SEVIYESI = '" + detay.data.KALITE_SEVIYESI + "' ";

      try {
        var kriterler1 = {
          metin1: orgu,
          queryKey: "SevkiyatRaporuTemelDetayListele",
          compKey: "SevkiyatRaporuTemelDetayListele", //this.comp.key,
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetAllKriter",
          kriterler1
        );
        this.dataSourceDetay = JSON.parse(response.data.data.dataJson);
      } catch (error) {
        console.log("SevkiyatRaporuTemelDetayListele = Data gelmiyor.");
      }

      this.$vs.loading.close();
    },
    async ListeleClick() {
      this.$vs.loading();
      var orgu = "";
      if (this.kriterler.musteriadi != "") {
        orgu =
          orgu +
          " and MUSTERI like '%" +
          this.kriterler.musteriadi.trim() +
          "%' ";
      }
      if (this.kriterler.tarih1 != "" && this.kriterler.tarih1 != null) {
        orgu =
          orgu +
          " and SEVKTARIHI >= '" +
          dateConvert(this.kriterler.tarih1) +
          "' ";
      }
      if (this.kriterler.tarih2 != "" && this.kriterler.tarih2 != null) {
        orgu =
          orgu +
          " and SEVKTARIHI <= '" +
          dateConvert(this.kriterler.tarih2) +
          "' ";
      }
      if (this.kriterler.sayisal1 != "") {
        orgu =
          orgu + " and DESEN like '%" + this.kriterler.sayisal1.trim() + "%' ";
      }
      if (this.kriterler.sayisal2 != "") {
        orgu =
          orgu +
          " and RENK_KODU like '%" +
          this.kriterler.sayisal2.trim() +
          "%' ";
      }

      try {
        var kriterler1 = {
          metin1: orgu,
          queryKey: "SevkiyatRaporuTemelListele",
          compKey: "SevkiyatRaporuTemel", //this.comp.key,
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetAllKriter",
          kriterler1
        );
        this.dataSource = JSON.parse(response.data.data.dataJson);
      } catch (error) {
        console.log("SevkiyatRaporuTemel = Data Gelmiyor.");
      }

      this.$vs.loading.close();
    },
    async popupTemizle() {},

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
      var compId = "SevkiyatRaporuTemel"; //this.comp.key;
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
    async saveLayoutDetay(state) {
      state.columns.forEach((element) => {
        var column_custom_ref = this.columnsDetay.filter(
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
      var compId = "SevkiyatRaporuTemelDetayListele";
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
      try {
        var settings = await this.$http.get(
          "v1/UserSetting/GetSettingByComponentKey?componentKey=" +"SevkiyatRaporuTemel"
            //this.comp.key
        );
        var columsData = settings.data.data.settingText;
        if (columsData != "") {
          this.columns = eval(columsData);
        }
      } catch (error) {
        console.log("SevkiyatRaporuTemel " + " = Grid ayarları çekilemedi");
      }
    },
    async initTableDetay() {
      try {
        var settingsDetay = await this.$http.get(
          "v1/UserSetting/GetSettingByComponentKey?componentKey=SevkiyatRaporuTemelDetayListele"
        );
        var columsDataDetay = settingsDetay.data.data.settingText;
        if (columsDataDetay != "") {
          this.columnsDetay = eval(columsDataDetay);
        }
      } catch (error) {
        console.log(
          "SevkiyatRaporuTemelDetayListele = Grid ayarları çekilemedi"
        );
      }
    },
  },
  created() {
    this.initTable();
    this.initTableDetay();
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
  return yil + "-" + ay + "-" + gun;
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





