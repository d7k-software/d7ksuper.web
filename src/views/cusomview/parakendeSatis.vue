<template>
  <div id="profile-page" style="z-index: 8 !important">
    <div class="vx-row options w-full" style="width: 100%; margin-top: 10px">
      <!--Firma Kodu -->
      <div class="vx-col sm:w-1/5">
        <div class="w-full">
          <span>Barkod</span>
        </div>
        <vs-input
          v-model="kriterler.barkod"
          label=""
          icon-no-border
          class="w-full"
          icon="icon-align-justify"
          icon-pack="feather"
          autocomplete="nope"
        />
        <div
          class="
            con-text-validation
            span-text-validation-danger
            vs-input--text-validation-span
          "
        >
          <span class="span-text-validation"> . </span>
        </div>
      </div>
      <div class="vx-col sm:w-3/5">
        <vs-button
          style="margin-left: 5px; float: right; margin-top: -12px !important"
          width="100%"
          @click="ListeleClick()"
          >LİSTELE</vs-button
        >

        <vs-button
          style="margin-left: 5px; float: right; margin-top: -12px !important"
          width="100%"
          @click="insertRowRemote()"
          >EKLE</vs-button
        >
      </div>
      <div class="vx-row sm:w-1/5" style="margin-left: 0px"></div>
    </div>
    <div class="vx-row options w-full" style="width: 100%; margin-top: 10px">
      <DxDataGrid
        id="gridContainer"
        :data-source="dataSource"
        :show-borders="true"
        :selected-row-keys="selectedItemKeys"
        @selection-changed="selectionChanged"
      >
        <!-- <DxEditing
          :allow-updating="true"
          :allow-adding="true"
          :allow-deleting="true"
          mode="cell"
        /> -->

        <DxEditing
          :allow-updating="true"
          :allow-adding="true"
          :allow-deleting="true"
          :select-text-on-edit-start="selectTextOnEditStart"
          :start-edit-action="startEditAction"
          mode="batch"
        />
        <DxPaging :enabled="false" />
        <DxSelection mode="multiple" />
        <DxColumn :width="125" data-field="KOD" caption="Kod" />
        <DxColumn data-field="AD" />
        <DxColumn data-field="FIRMATIPI" />
        <DxColumn :width="100" data-field="ULKE" />
        <DxColumn :width="100" data-field="SEHIR" />
        <DxColumn :width="100" data-field="ILCE" />

        <DxToolbar>
          <DxItem name="addRowButton" show-text="always" />
          <DxItem location="after">
            <DxButton
              @click="deleteRecords()"
              :disabled="!selectedItemKeys.length"
              icon="trash"
              text="Delete Selected Records"
            />
          </DxItem>
        </DxToolbar>
      </DxDataGrid>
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
  DxEditing,
  DxLookup,
  DxToolbar,
  DxItem,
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

import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";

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
    DxEditing,
    DxLookup,
    DxToolbar,
    DxItem,
  },
  data() {
    return {
      url: "",
      now: null,
      columns: [
        {
          key: "KOD",
          visibleIndex: 0,
          caption: "Firma Kodu",
          dataField: "KOD",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 1,
          caption: "Firma Adı",
          dataField: "AD",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 2,
          caption: "Firma Tipi",
          dataField: "FIRMATIPI",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 4,
          caption: "Ülke",
          dataField: "ULKE",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 6,
          caption: "Şehir",
          dataField: "SEHIR",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 8,
          caption: "İlçe",
          dataField: "ILCE",
          dataType: "string",
          visible: true,
        },
      ],
      dataSource:   new DataSource({
        store: new ArrayStore({
          data: null,
          key: "KOD",
          selectTextOnEditStart: true,
          startEditAction: "click",
        }),
      }),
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
      kriterler: {
        barkod: "",
        musteriadi: "",
        tarih1: null,
        tarih2: null,
        sayisal1: "",
        sayisal2: "",
      },
    

      popupActivo: false,
      popupAdd: false,
      languages: lang,
      selectedItemKeys: [],
      selectionChanged: (data) => {
        this.selectedItemKeys = data.selectedRowKeys;
      },
      deleteRecords: () => {
        this.selectedItemKeys.forEach((key) => {
          this.dataSource.store().remove(key);
        });
        this.selectedItemKeys = [];
        this.dataSource.reload();
      },
    };
  },

  methods: {
    formatDate(newDate) {
      return moment(newDate).format("YYYY-MM-DD");
    },
    async ListeleClick() {
      this.$vs.loading();
      var response = await this.$http.get(
        "v1/Dynamic/GetAll?queryKey=CariKartTanimlariListele"
      );
      console.log(JSON.parse(response.data.data.dataJson));
      this.dataSource.store.data = JSON.parse(response.data.data.dataJson);
      this.dataSource.reload();
      //this.dataSource = JSON.parse(response.data.data.dataJson);
      this.$vs.loading.close();
    },

    async insertRowRemote() {
    //   var response = await this.$http.get(
    //     "v1/Dynamic/GetAll?queryKey=CariKartTanimlariListele"
    //   );

//       var veri = new ArrayStore({
//           data: JSON.parse(response.data.data.dataJson),
//           key: "KOD",
//           selectTextOnEditStart: true,
//           startEditAction: "click",
//         });
// console.log(veri);

//this.dataGrid.refresh();

      this.dataSource.store().insert({KOD:'AAA'}).then(() => this.dataSource.reload());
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

<style>
#data-grid-demo {
  min-height: 700px;
}

#gridDeleteSelected {
  position: absolute;
  z-index: 1;
  right: 0;
  margin: 1px;
  top: 0;
}

#gridDeleteSelected .dx-button-text {
  line-height: 0;
}
</style>
