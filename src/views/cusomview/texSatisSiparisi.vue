<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-3/12">
        <div class="vx-col w-full" style="margin-left: 3%">
          <span>Sipariş No</span>
        </div>
        <vs-input
          disabled
          class="w-full"
          style="width: 100% !important; margin-left: 3%"
          v-model="STOK40E.EVRAKNO"
        />
      </div>
      <div class="vx-col w-full lg:w-5/12">
        <div class="vx-col w-full">
          <span>Müşteri Seçiniz</span>
        </div>
        <v-select
          label="AD"
          :filterable="false"
          :options="musteriler"
          v-model="secilenMusteri"
          style="width: 75% !important"
          :getOptionLabel="(musteriler) => musteriler.AD"
          @search="musterionSearch"
        >
          <template slot="no-options"> Müşteri ara.. </template>
          <template slot="option" slot-scope="option">
            <div class="d-center">
              {{ option["AD"] }}
            </div>
          </template>
          <template slot="selected-option" slot-scope="option">
            <div class="selected d-center">
              {{ option["AD"] }}
            </div>
          </template>
        </v-select>
      </div>
      <div class="vx-col w-full lg:w-4/12">
        <vs-button
          style="float: right; margin-top: 3% !important"
          color="success"
          class="lg:w-5/12"
          @click="yeniSiparis"
          >Yeni Satış</vs-button
        >
        <vs-button
          style="float: right; margin-top: 3% !important"
          color="success"
          class="lg:w-5/12"
          @click="kaydet"
          >Kaydet</vs-button
        >
        <vs-button
          style="float: right; margin-top: 3% !important"
          color="success"
          class="lg:w-5/12"
          @click="EvrakSil"
          >Sil</vs-button
        >

        <vs-button
          style="float: right; margin-top: 3% !important"
          color="success"
          icon="icon-chevrons-right"
          icon-pack="feather"
          class="lg:w-5/12"
          @click="SonEvrakaGit"
        ></vs-button>

        <vs-button
          style="float: right; margin-top: 3% !important"
          color="success"
          icon="icon-chevron-right"
          icon-pack="feather"
          class="lg:w-5/12"
          @click="BirSonrakiEvrakaGit"
        ></vs-button>

        <vs-button
          style="float: right; margin-top: 3% !important"
          color="success"
          icon="icon-chevron-left"
          icon-pack="feather"
          class="lg:w-5/12"
          @click="BirOncekiEvrakaGit"
        >
        </vs-button>
      </div>
      <div class="vx-row sm:w-5/5 w-full" style="margin-left: 0px">
        <div class="vx-col sm:w-2/5 w-full" style="margin-left: 0px">
          <div class="vx-col w-full">
            <span>Not 1</span>
          </div>
          <div class="w-full">
            <vs-input
              v-model="STOK40E.SIPLEILGILINOTLAR_1"
              label=""
              class="w-full"
              autocomplete="nope"
            />
          </div>
        </div>
        <div class="vx-col sm:w-2/5 w-full" style="margin-left: 0px">
          <div class="vx-col w-full">
            <span>Not 2</span>
          </div>
          <div class="w-full">
            <vs-input
              v-model="STOK40E.SIPLEILGILINOTLAR_2"
              label=""
              class="w-full"
              autocomplete="nope"
            />
          </div>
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
  DxEditing,
  DxFormat,
  DxLookup,
  DxToolbar,
  DxItem,
} from "devextreme-vue/data-grid";
import { FormWizard, TabContent } from "vue-form-wizard";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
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
import Field from "./customSelect/Field";
import Item from "./customSelect/Item";

import DxSelectBox from "devextreme-vue/select-box";
import DxTextArea from "devextreme-vue/text-area";
import DxTextBox from "devextreme-vue/text-box";

var emitter = require("tiny-emitter/instance");
import {
  DxValidator,
  DxRequiredRule,
  DxCompareRule,
  DxEmailRule,
  DxPatternRule,
  DxStringLengthRule,
  DxRangeRule,
  DxAsyncRule,
} from "devextreme-vue/validator";
import vSelect from "vue-select";
import axios from "axios";

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default {
  props: ["url", "comp"],
  components: {
    DxCheckBox,
    DxPopup,
    DxScrollView,
    vSelect,
    Field,
    Item,
    DxSelectBox,
    DxTextArea,
    DxTextBox,
    DxButton,
    FormWizard,
    TabContent,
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
    DxFormat,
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
    DxValidator,
    DxRequiredRule,
    DxCompareRule,
    DxEmailRule,
    DxPatternRule,
    DxStringLengthRule,
    DxRangeRule,
    DxAsyncRule,
  },
  data() {
    return {
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      STOK40E: {
        EVRAKNO: "",
        SIPLEILGILINOTLAR_1: "",
        SIPLEILGILINOTLAR_2: "",
      },
      musteriler: [],
      selected: "",
      kriterler: {
        barkod: "",
        kodAdSource: {},
      },
      options: [],
      languages: lang,
      secilenMusteri: null,
    };
  },

  methods: {
    musterionSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.musterisearch(loading, search, this);
      }
    },
    musterisearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "CarikodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.musteriler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async yeniSiparis() {
      this.$vs.loading();
      var request15 = {
        FunctionName: "YeniEvrakOlustur",
        MacroName: "D7KSUP010",
        JsonParams: "STOK40",
      };
      var response0 = await this.$http.post(
        "Com/MacroRunnerWithAuth",
        request15
      );
      var responseM = JSON.parse(response0.data.data);
      this.$vs.loading.close();
      if (responseM.result == true) {
        this.STOK40E.EVRAKNO = responseM.data;
      } else {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: responseM.message,
          acceptText: "Kapat",
          accept: null,
        });
      }
    },
    async kaydet() {
      var jsonmodel = {
        EVRAKNO: this.STOK40E.EVRAKNO,
        MUSTERIKODU: this.secilenMusteri.KOD,
        SIPLEILGILINOTLAR_1: this.STOK40E.SIPLEILGILINOTLAR_1,
        SIPLEILGILINOTLAR_2: this.STOK40E.SIPLEILGILINOTLAR_2,
      };
      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "YeniSiparisOlustur",
        MacroName: "D7KSUP010",
        JsonParams: jsonconvert,
      };

      this.$vs.loading();
      var response0 = await this.$http.post("Com/MacroRunnerWithAuth", request);
      var response = JSON.parse(response0.data.data);
      this.$vs.loading.close();
      if (response == null) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "Evrak İşlenirken Hata Oluştu.!",
          acceptText: "Kapat",
          accept: null,
        });
        return;
      }

      if (response.result == false) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: response.message,
          acceptText: "Kapat",
          accept: null,
        });
      } else {
        this.$vs.dialog({
          color: "success",
          title: "Başarılı",
          text: "İşlem Başarılı Bir Şekilde Gerçekleştirildi",
          acceptText: "Kapat",
          accept: null,
        });
      }
    },
    async EvrakSil(deger) {
      var kriterler2 = {
        ModulName: "STOK40",
        DocNo: this.STOK40E.EVRAKNO,
      };

      var request = {
        FunctionName: "EvrakSil",
        MacroName: "D7KSUP010",
        JsonParams: JSON.stringify(kriterler2),
      };
      this.$vs.loading();
      var response0 = await this.$http.post("Com/MacroRunnerWithAuth", request);
      var response = JSON.parse(response0.data.data);
      this.$vs.loading.close();
      if (response.result == false) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: response.message,
          acceptText: "Kapat",
          accept: null,
        });
      } else {
        this.EkranTemizle();
      }
    },
    async EkranTemizle() {
      this.STOK40E.EVRAKNO = "";
      this.secilenMusteri = {
        AD: "",
        KOD: "",
      };
      this.STOK40E.SIPLEILGILINOTLAR_1 = "";
      this.STOK40E.SIPLEILGILINOTLAR_2 = "";
    },
    //Stok40eSonEvrakNoGetir

    async SonEvrakaGit() {
      this.EvrakYukle("", "sonevrak");
    },
    async BirOncekiEvrakaGit() {
      this.EvrakYukle(this.STOK40E.EVRAKNO, "bironceki");
    },
    async BirSonrakiEvrakaGit() {
      this.EvrakYukle(this.STOK40E.EVRAKNO, "birsonraki");
    },
    async EvrakYukle(evrakno, islem) {
      this.$vs.loading();

      if (islem == "sonevrak") {
        this.kriterler1 = {
          metin1: "STOK40E",
          queryKey: "SonEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
      } else if (islem == "bironceki") {
        this.kriterler1 = {
          metin1: "STOK40E",
          metin2: evrakno,
          queryKey: "BirOncekiEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
      } else if (islem == "birsonraki") {
        this.kriterler1 = {
          metin1: "STOK40E",
          metin2: evrakno,
          queryKey: "BirSonrakiEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
      }

      this.$vs.loading.close();

      var deger = JSON.parse(response.data.data.dataJson);
      console.log(deger.EVRAKNO);
      this.STOK40E.EVRAKNO = ("          " + deger[0].EVRAKNO).substr(-10);

      this.kriterler1 = {
        metin1: this.STOK40E.EVRAKNO,
        queryKey: "Stok40eSiparisBilgileriniGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      var deger = JSON.parse(response.data.data.dataJson);
      this.secilenMusteri = {
        AD: deger[0].MUSTERIKODU_AD,
        KOD: deger[0].MUSTERIKODU,
      };
      this.STOK40E.SIPLEILGILINOTLAR_1 = deger[0].SIPLEILGILINOTLAR_1;
      this.STOK40E.SIPLEILGILINOTLAR_2 = deger[0].SIPLEILGILINOTLAR_2;
    },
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
.ColumnsAutomatic {
  background-color: gray;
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

.options {
  padding: 20px;
  background-color: rgba(191, 191, 191, 0.15);
}

.caption {
  font-size: 18px;
  font-weight: 500;
}

.option {
  width: 33%;
  display: inline-block;
}
</style>




