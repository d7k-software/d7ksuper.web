<template>
  <div class="">
    <!-- butonlar grup -->
    <div class="vx-row">
      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-row">
          <div
            class="vx-col w-full lg:w-6/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="orange"
              icon="icon-chevrons-left"
              icon-pack="feather"
              class="lg:w-full"
              @click="IlkEvrakaGit"
            ></vs-button>
          </div>
          <div
            class="vx-col w-full lg:w-6/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="orange"
              icon="icon-chevrons-right"
              icon-pack="feather"
              class="lg:w-full"
              @click="SonEvrakaGit"
            ></vs-button>
          </div>
        </div>
        <div class="vx-row" style="margin-top: 3% !important">
          <div
            class="vx-col w-full lg:w-6/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="#ff7c00"
              icon="icon-chevron-left"
              icon-pack="feather"
              class="lg:w-full"
              @click="BirOncekiEvrakaGit"
            ></vs-button>
          </div>
          <div
            class="vx-col w-full lg:w-6/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="#ff7c00"
              icon="icon-chevron-right"
              icon-pack="feather"
              class="lg:w-full"
              @click="BirSonrakiEvrakaGit"
            ></vs-button>
          </div>
        </div>
      </div>
      <div class="vx-col w-full lg:w-3/12">
        <div class="vx-row" style="">
          <div
            class="vx-col w-full lg:w-3/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="success"
              class="lg:w-full"
              style="height: 83px; padding: 0"
              @click="yeniSiparis"
            >
              <feather-icon icon="PlusCircleIcon"></feather-icon>
              <br />
              Yeni Operatör</vs-button
            >
          </div>
          <div
            class="vx-col w-full lg:w-3/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="success"
              class="lg:w-full"
              style="height: 83px; padding: 0"
              @click="kaydet"
            >
              <feather-icon icon="SaveIcon"></feather-icon>
              <br />Kaydet</vs-button
            >
          </div>
          <div
            class="vx-col w-full lg:w-3/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="danger"
              class="lg:w-full"
              style="height: 83px !important; padding: 0"
              @click="EvrakSil"
              ><feather-icon icon="Trash2Icon"></feather-icon>
              <br />Sil</vs-button
            >
          </div>
        </div>
      </div>
      <div class="vx-col w-full lg:w-7/12">
        <div class="vx-row">
          <div
            class="vx-col w-full lg:w-3/12"
            style="margin-left: 1% !important"
          >
            <div class="vx-col w-full">
              <h4>Operatör Numarası</h4>
              <br />
            </div>
            <vs-input
              disabled
              class="w-full"
              style="width: 100% !important"
              v-model="PERS00I.KOD"
            />
          </div>
          <div class="vx-col w-full lg:w-8/12">
            <div class="vx-col w-full">
              <h4>Operatör Adı</h4>
              <br />
            </div>
            <div class="w-full">
              <vs-input
                v-model="PERS00I.AD"
                label=""
                class="w-full"
                autocomplete="nope"
              />
            </div>
          </div>
        </div>
      </div>
    </div>

    <vs-divider />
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
import GrupPopup from "../grupPopup.vue";
import DxList from "devextreme-vue/list";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import Field from "./customSelect/Field";
import Item from "./customSelect/Item";

import DxSelectBox from "devextreme-vue/select-box";
import DxTextArea from "devextreme-vue/text-area";
import DxTextBox from "devextreme-vue/text-box";
import { DxDropDownOptions } from "devextreme-vue/lookup";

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
    DxList,
    DxCheckBox,
    DxPopup,
    GrupPopup,
    DxScrollView,
    DxDropDownOptions,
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
      PERS00I: {
        KOD: "",
        AD: "",
      },
      popupAdd: false,
      kriterler1: {},
      oncekievrakno: "",
      selected: "",

      options: [],
      languages: lang,
      selectedItemKeys: [],
    };
  },

  methods: {
    async yeniSiparis() {
      this.EkranTemizle();
      this.$vs.loading();
      var request15 = {
        FunctionName: "YeniKartOlustur",
        MacroName: "D7KSUP010",
        JsonParams: "PERS00I",
      };
      var response0 = await this.$http.post(
        "Com/MacroRunnerWithAuth",
        request15
      );
      var responseM = JSON.parse(response0.data.data);
      this.$vs.loading.close();
      if (responseM.result == true) {
        this.PERS00I.KOD = responseM.data;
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
        modul: "PERS00I",
        KOD: this.PERS00I.KOD,
        AD: this.PERS00I.AD,
      };
      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "GenelKartOlustur",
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
        this.EvrakYukle(this.PERS00I.KOD, "");
      }
    },
    async EvrakSil(deger) {
      this.oncekievrakno = this.PERS00I.KOD;
      var kriterler2 = {
        ModulName: "PERS00I",
        DocNo: this.PERS00I.KOD,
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
      this.PERS00I.KOD = "";
      this.PERS00I.AD = "";
    },
    async IlkEvrakaGit() {
      this.EvrakYukle("", "ilkevrak");
    },
    async SonEvrakaGit() {
      this.EvrakYukle("", "sonevrak");
    },
    async BirOncekiEvrakaGit() {
      var evrakno = this.PERS00I.KOD;
      if (this.PERS00I.KOD == "") {
        evrakno = this.oncekievrakno;
      }
      this.EvrakYukle(evrakno, "bironceki");
    },
    async BirSonrakiEvrakaGit() {
      var evrakno = this.PERS00I.KOD;
      if (this.PERS00I.KOD == "") {
        evrakno = this.oncekievrakno;
      }
      this.EvrakYukle(evrakno, "birsonraki");
    },
    async EvrakYukle(evrakno, islem) {
      this.$vs.loading();
      this.EkranTemizle();

      if (islem == "sonevrak") {
        this.kriterler1 = {
          metin1: "PERS00",
          queryKey: "SonKodGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.PERS00I.KOD = deger[0].KOD.trim();
        }
      } else if (islem == "ilkevrak") {
        this.kriterler1 = {
          metin1: "PERS00",
          queryKey: "IlkKodGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.PERS00I.KOD = deger[0].KOD.trim();
        }
      } else if (islem == "bironceki") {
        this.kriterler1 = {
          metin1: "PERS00",
          metin2: evrakno,
          queryKey: "BirOncekiKodGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.PERS00I.KOD = deger[0].KOD.trim();
        }
      } else if (islem == "birsonraki") {
        this.kriterler1 = {
          metin1: "PERS00",
          metin2: evrakno,
          queryKey: "BirSonrakiKodGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        console.log(deger.length);
        if (deger.length > 0) {
          this.PERS00I.KOD = deger[0].KOD.trim();
        }
      } else if (islem == "") {
        this.PERS00I.KOD = evrakno;
      }

      if (evrakno != "" && this.PERS00I.KOD == "") {
        this.PERS00I.KOD = evrakno;
      }

      if (this.PERS00I.KOD != "") {
        this.kriterler1 = {
          metin1: this.PERS00I.KOD,
          queryKey: "PERS00Getir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        var degerE = JSON.parse(response.data.data.dataJson);
        this.PERS00I.AD = degerE[0].AD;
      }

      this.$vs.loading.close();
    },
    async satirEkle() {
      this.popupAdd = true;
    },
  },
  created() {},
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
