<template>
  <div id="profile-page" style="z-index: 8 !important">
    <!-- COL AREA -->
    <div class="vx-row">
      <div class="vx-col w-full" style="margin-left: 0px">
        <div
          class="vx-row w-full"
          style="width: 100%; margin-left: 0px; margin-top: 0px"
        >
          <div class="vx-col sm:w-1/12 w-full" style="margin-left: 0px">
            <div class="w-full">
              <span>Stok Kodu</span>
            </div>
            <div class="w-full">
              <vs-input
                v-model="stokkodu"
                label
                class="w-full"
                autocomplete="nope"
              />
            </div>
          </div>
          <div class="vx-col sm:w-1/12 w-full" style="margin-left: 0px">
            <div class="w-full">
              <span>Stok Adı</span>
            </div>
            <div class="w-full">
              <vs-input
                v-model="stokadi"
                label
                class="w-full"
                autocomplete="nope"
              />
            </div>
          </div>
          <div class="vx-col sm:w-2/12 w-full" style="margin-left: 0px">
            <div class="w-full">
              <span>İş Emri</span>
            </div>
            <div class="w-full">
              <vs-input
                v-model="isemrino"
                label
                class="w-full"
                autocomplete="nope"
              />
            </div>
          </div>
          <div class="vx-col sm:w-1/12 w-full" style="margin-left: 0px">
            <div class="w-full">
              <span>Lot Numarası</span>
            </div>
            <div class="w-full">
              <vs-input
                v-model="lotnumber"
                label
                class="w-full"
                autocomplete="nope"
              />
            </div>
          </div>
          <div class="vx-col sm:w-1/12 w-full" style="margin-left: 0px">
            <div class="w-full">
              <span>Seri No</span>
            </div>
            <div class="w-full">
              <vs-input
                v-model="serino"
                label
                class="w-full"
                autocomplete="nope"
              />
            </div>
          </div>
          <div class="vx-col sm:w-2/12 w-full" style="margin-left: 0px">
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
            </div>
          </div>
          <div class="vx-col sm:w-2/12 w-full" style="margin-left: 0px">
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
            </div>
          </div>
          <div
            class="vx-col sm:w-1/12 w-full"
            style="float: right; margin-top: 20px"
          >
            <vs-button class="w-full" @click="ListeleClick2()"
              >Listele</vs-button
            >
          </div>
          <div
            class="vx-col sm:w-1/12 w-full"
            style="float: right; margin-top: 20px"
          >
            <vs-button class="w-full" color="success" @click="temizle()"
              >Temizle</vs-button
            >
          </div>
        </div>
      </div>

      <div
        class="vx-row w-full"
        style="width: 100%; margin-left: 0px; margin-top: 10px"
      >
        <div class="vx-col w-full" style="margin-left: 0px">
          <DxDataGrid
            :data-source="dataSource"
            height="650px"
            width="100%"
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
            <DxPaging :enabled="true" />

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
            <DxSummary>
              <DxTotalItem
                column="SF_MIKTAR"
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
  </div>
</template>
<script>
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
export default {
  props: ["comp"],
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
      columns: null,
      dataSource: null,
      selected: "",
      taskEndPopup: false,
      selectedEndTask: [],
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
      stokkodu: "",
      lotnumber: "",
      serino: "",
      isemrino: "",
      stokadi: "",
      tarih1: null,
      tarih2: null,
      popupActivo: false,
      popupAdd: false,
      languages: lang,
    };
  },

  methods: {
    formatDate(newDate) {
      return moment(newDate).format("YYYY-MM-DD");
    },
    async temizle() {
      this.tarih1 = "";
      this.tarih2 = "";
      this.stokadi = "";
      this.stokkodu = "";
      this.lotnumber = "";
      this.serino = "";
      this.isemrino = "";
    },
    async ListeleClick2() {
      if (this.tarih1 == "" || this.tarih1 == null) {
        notify("Tarih Boş Olamaz !", "error", 2000);
        return;
      }
      if (this.tarih2 == "" || this.tarih2 == null) {
        notify("Tarih Boş Olamaz !", "error", 2000);
        return;
      }

      this.dataSource = null;
      var orgu = "1 = 1 ";
      if (this.stokkodu != "") {
        orgu =
          orgu +
          " and (CASE WHEN STOK00.TEXT_TECH_1 <> '' THEN STOK00.AD ELSE STOK00.KOD END) like '%" +
          this.stokkodu.trim() +
          "%' ";
      }
      if (this.stokadi != "") {
        orgu =
          orgu +
          " and (CASE WHEN STOK00.TEXT_TECH_1 <> '' THEN STOK00.TEXT_TECH_1 ELSE STOK00.AD END) like '%" +
          this.stokadi.trim() +
          "%' ";
      }
      if (this.lotnumber != "") {
        orgu =
          orgu +
          " and (CASE WHEN STOK00.TEXT_TECH_1 <> '' THEN STOK00.TEXT_TECH_1 ELSE STOK10A.LOTNUMBER END) like '%" +
          this.lotnumber.trim() +
          "%' ";
      }
      if (this.serino != "") {
        orgu =
          orgu +
          " and (CASE WHEN STOK00.TEXT_TECH_1 <> '' THEN STOK00.TEXT_TECH_1 ELSE STOK10A.SERINO END) like '%" +
          this.serino.trim() +
          "%' ";
      }
      if (this.isemrino != "") {
        orgu =
          orgu +
          " and (CASE WHEN STOK00.TEXT_TECH_1 <> '' THEN STOK00.TEXT_TECH_1 ELSE STOK20E.REFTEXT02 END) like '%" +
          this.isemrino.trim() +
          "%' ";
      }
      if (this.tarih1 != "" && this.tarih1 != null) {
        orgu =
          orgu + " and STOK10A.TARIH >= '" + dateConvert(this.tarih1) + "' ";
      }
      if (this.tarih2 != "" && this.tarih2 != null) {
        orgu =
          orgu + " and STOK10A.TARIH <= '" + dateConvert(this.tarih2) + "' ";
      }
      this.$vs.loading();
      this.kriterler1 = {
        metin1: orgu,
        queryKey: "StokHareketleriRaporuListele",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.dataSource = JSON.parse(response.data.data.dataJson);
      this.$vs.loading.close();
    },
  },
  created() {},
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
