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
              @click="yeniKart"
            >
              <feather-icon icon="PlusCircleIcon"></feather-icon>
              <br />
              Yeni {{ degiskenBaslik }}</vs-button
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
              <h4>{{ degiskenBaslik }} Kodu</h4>
              <br />
            </div>
            <vs-input
              disabled
              class="w-full"
              style="width: 100% !important"
              v-model="TABLE.KOD"
            />
          </div>
          <div class="vx-col w-full lg:w-8/12">
            <div class="vx-col w-full">
              <h4>{{ degiskenBaslik }} Adı</h4>
              <br />
            </div>
            <div class="w-full">
              <vs-input
                v-model="TABLE.AD"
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
    <div v-if="comp.key == 'DepoTanimlari'">
      <div class="vx-row">
        <vs-button
          color="success"
          class="vx-col lg:w-4/9"
          @click="VarsayilanAta('AMBCODE', 'STOK20')"
        >
          Bu Depoyu Üretim Fişinde Varsayılan Üretim Deposu Olarak Ata
        </vs-button>
        <feather-icon
          class="vx-col lg:w-1/9"
          icon="MoreHorizontalIcon"
        ></feather-icon>
        <vs-button
          color="orange"
          class="vx-col lg:w-4/9"
          @click="VarsayilanAta('IMALATAMBCODE', 'STOK20')"
        >
          Bu Depoyu Üretim Fişinde Varsayılan Tüketim Deposu Olarak Ata
        </vs-button>
      </div>
      <br />
      <div class="vx-row">
        <vs-button
          color="blue"
          class="vx-col lg:w-4/9"
          @click="VarsayilanAta('AMBCODE', 'STOK60')"
        >
          Bu Depoyu Varsayılan Sevkiyat Deposu Olarak Ata
        </vs-button>

        <feather-icon
          class="vx-col lg:w-1/9"
          icon="MoreHorizontalIcon"
        ></feather-icon>

        <vs-button
          color="red"
          class="vx-col lg:w-4/9"
          @click="VarsayilanAta('AMBCODE', 'STOK29I')"
        >
          Bu Depoyu Varsayılan Satış İade Deposu Olarak Ata
        </vs-button>
      </div>
      <br />
      <div class="vx-row">
        <vs-button
          color="green"
          class="vx-col lg:w-4/9"
          @click="VarsayilanAta('AMBCODE', 'STOK29')"
        >
          Bu Depoyu Varsayılan Satınalma Deposu Olarak Ata
        </vs-button>
        <feather-icon
          class="vx-col lg:w-1/9"
          icon="MoreHorizontalIcon"
        ></feather-icon>
        <vs-button
          color="red"
          class="vx-col lg:w-4/9"
          @click="VarsayilanAta('AMBCODE', 'STOK60I')"
        >
          Bu Depoyu Varsayılan Satınalma İade Deposu Olarak Ata
        </vs-button>
      </div>
      <br />
      <div class="vx-row">
        <vs-button
          color="green"
          class="vx-col lg:w-4/9"
          @click="VarsayilanAta('AMBCODE', 'STOK24')"
        >
          Bu Depoyu Varsayılan Stok Giriş Deposu Olarak Ata
        </vs-button>
        <feather-icon
          class="vx-col lg:w-1/9"
          icon="MoreHorizontalIcon"
        ></feather-icon>
        <vs-button
          color="green"
          class="vx-col lg:w-4/9"
          @click="VarsayilanAta('AMBCODE', 'STOK21')"
        >
          Bu Depoyu Varsayılan Stok Çıkış Deposu Olarak Ata
        </vs-button>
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
      TABLE: {
        KOD: "",
        AD: "",
      },
      popupAdd: false,
      kriterler1: {},
      oncekievrakno: "",
      selected: "",
      modul: this.comp.key == "OperatorTanimlari" ? "PERS00I" : "GDEF00",
      sorguicinmodul:
        this.comp.key == "OperatorTanimlari" ? "PERS00" : "GDEF00",
      degiskenBaslik:
        this.comp.key == "OperatorTanimlari" ? "Operatör" : "Depo",
      options: [],
      languages: lang,
      selectedItemKeys: [],
    };
  },

  methods: {
    async yeniKart() {
      this.EkranTemizle();

      var jsonmodel = {
        MODUL: this.modul
      };
      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "YeniKartOlustur",
      };

      this.$vs.loading();
      var response0 = await this.$http.post("Com/RunMacroWithAuth", request);


      var responseM = JSON.parse(response0.data.data);
      this.$vs.loading.close();
      if (responseM.result == true) {
        this.TABLE.KOD = responseM.data;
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
        modul: this.modul,
        KOD: this.TABLE.KOD,
        AD: this.TABLE.AD,
      };
      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "GenelKartOlustur",
      };

      this.$vs.loading();
      var response0 = await this.$http.post("Com/RunMacroWithAuth", request);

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
        this.EvrakYukle(this.TABLE.KOD, "");
      }
    },
    async VarsayilanAta(deger0, table) {
      if (this.TABLE.KOD == "") {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "Önce atama yapmak istediğiniz depoyu seçiniz.",
          acceptText: "Kapat",
          accept: null,
        });
        return;
      }
      var kriterler78 = {
        modul: table,
        talep: deger0,
        deger: this.TABLE.KOD,
      };

      var request = {
        FunctionName: "VarsayilanAta",
        MacroName: "D7KSUP010",
        JsonParams: JSON.stringify(kriterler78),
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
      this.oncekievrakno = this.TABLE.KOD;
      var kriterler2 = {
        ModulName: this.modul,
        DocNo: this.TABLE.KOD,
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
      this.TABLE.KOD = "";
      this.TABLE.AD = "";
    },
    async IlkEvrakaGit() {
      this.EvrakYukle("", "ilkevrak");
    },
    async SonEvrakaGit() {
      this.EvrakYukle("", "sonevrak");
    },
    async BirOncekiEvrakaGit() {
      var evrakno = this.TABLE.KOD;
      if (this.TABLE.KOD == "") {
        evrakno = this.oncekievrakno;
      }
      this.EvrakYukle(evrakno, "bironceki");
    },
    async BirSonrakiEvrakaGit() {
      var evrakno = this.TABLE.KOD;
      if (this.TABLE.KOD == "") {
        evrakno = this.oncekievrakno;
      }
      this.EvrakYukle(evrakno, "birsonraki");
    },
    async EvrakYukle(evrakno, islem) {
      this.$vs.loading();
      this.EkranTemizle();

      if (islem == "sonevrak") {
        this.kriterler1 = {
          metin1: this.sorguicinmodul,
          queryKey: "SonKodGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.TABLE.KOD = deger[0].KOD.trim();
        }
      } else if (islem == "ilkevrak") {
        this.kriterler1 = {
          metin1: this.sorguicinmodul,
          queryKey: "IlkKodGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.TABLE.KOD = deger[0].KOD.trim();
        }
      } else if (islem == "bironceki") {
        this.kriterler1 = {
          metin1: this.sorguicinmodul,
          metin2: evrakno,
          queryKey: "BirOncekiKodGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.TABLE.KOD = deger[0].KOD.trim();
        }
      } else if (islem == "birsonraki") {
        this.kriterler1 = {
          metin1: this.sorguicinmodul,
          metin2: evrakno,
          queryKey: "BirSonrakiKodGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.TABLE.KOD = deger[0].KOD.trim();
        }
      } else if (islem == "") {
        this.TABLE.KOD = evrakno;
      }

      if (evrakno != "" && this.TABLE.KOD == "") {
        this.TABLE.KOD = evrakno;
      }

      if (this.TABLE.KOD != "") {
        this.kriterler1 = {
          metin1: this.TABLE.KOD,
          metin2: this.sorguicinmodul,
          queryKey: this.sorguicinmodul + "Getir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        var degerE = JSON.parse(response.data.data.dataJson);
        this.TABLE.AD = degerE[0].AD;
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
