<template>
  <div>
    <div class="options">
      <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/5 w-full">
          <span>Stok Adı</span>
        </div>
        <div class="vx-col sm:w-2/5 w-full">
          <vs-input
            class="w-full"
            style="width: 85% !important"
            v-model="stockName"
          />
        </div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-2/5 w-full">
            <span>Stok İşlem Birimi</span>
          </div>
          <div class="vx-col sm:w-2/5 w-full">
            <vs-select
              autocomplete
              class="selectExample"
              label=""
              v-model="birim"
              width="100%"
            >
              <vs-select-item
                :key="index"
                :value="item.KOD"
                :text="item.AD"
                v-for="(item, index) in birimler"
              />
            </vs-select>
          </div>
        </div>
      </div>

      <div class="option">
        <vs-button
          class="mr-3 mb-2"
          width="100%"
          @click="yeniKartBilgileriniGonder()"
          >KAYDET</vs-button
        >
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
} from "devextreme-vue/data-grid";
import { exportDataGrid } from "devextreme/excel_exporter";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
import DxButton from "devextreme-vue/button";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import services from "../../adminServices";

import DxCheckBox from "devextreme-vue/check-box";

import notify from "devextreme/ui/notify";
import UsersVue from "../Users.vue";

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
export default {
  props: ["url"],
  components: {
    DxCheckBox,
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
  mounted() {},

  data() {
    return {
      roleid: null,
      url: "",
      columns: null,
      dataSource: null,
      dataSub: null,
      isMaster: false,
      openCustomer: false,
      selected: "",
      selectedMusteri: null,
      taskEndPopup: false,
      selectedEndTask: [],
      status: [],
      birim: "",
      birimler: null,
      pageSizes: 10,
      openPopup: false,
      details: [],
      requestData: {
        stockCode: "",
        stockName: "",
        isOwner: false,
        inStock: false,
        mrpStock: false,
      },
    };
  },
  methods: {
    async getBirim() {
      // var response = await this.$http.get("v1/Dynamic/GetAll?queryKey=StokKartiBirimGetir");
      // this.birimler = JSON.parse(response.data.data.dataJson);
    },
    async yeniKartBilgileriniGonder() {
      // var rolesetting = localStorage.getItem("RoleSetting");
      // console.log("rolesetting = " + rolesetting);
      // const uData = JSON.parse(localStorage.getItem("UserData"));
      // console.log(uData.roleId);
      // var token = localStorage.getItem("UserToken");
      // console.log(token);
      // var response = await this.$http.get(
      //     "v1/UserSetting/GetRoleSettingsIdKey?id="+uData.roleId+"&key=WebOzelAnasayfa",
      //     token
      //   );
      //   console.log(response.data);

      // const uData = JSON.parse(localStorage.getItem("UserData"));
      // condole.log(uData.email);

      // var kriterler0 = {
      //   metin1: "E AS133 0110S", //Stok Kodu
      //   metin2: "M01101", //Müşteri Kodu yok ise XXXXXXX gönderilmeli
      //   metin3: "1010", //Feature No
      //   queryKey: "FeatureNoOptionGetir", //key
      // };

      // var kriterler1 = {
      //   metin1: "E AS133 0110S", //Stok Kodu
      //   metin2: "M01101", //Müşteri Kodu yok ise XXXXXXX gönderilmeli
      //   queryKey: "FeatureSecenekleriniGetir", //key
      // };

      // var kriterler2 = {
      //   metin1: "001000", //FOKOD
      //   queryKey: "FokodDoluSecenekleriniGetir", //key
      // };

      // var kriterler3 = {
      //   metin1: "000001", //STOK KODU
      //   queryKey: "StokKartiDokumanGetir", //key
      // };

      // var kriterler4 = {
      //   metin1: "000001", //STOK KODU VE ADI İLE ARAMA
      //   queryKey: "StokDuzenlemeKodAdArama", //key
      // };

      // var kriterler5 = {
      //   queryKey: "AsilPanelEvyeToplamAcikSiparisTutarlaride", //key
      // };

      // var response = await this.$http.post(
      //   "v1/Dynamic/GetQueryReplaceData",
      //   kriterler5
      // );
      // console.log(JSON.parse(response.data.data.dataJson));
      // return;

      // var request15 = {
      //   FunctionName: "KaliteOnayUretimFisi",
      //   MacroName: "D7KSUP010",
      //   JsonParams: "1991",
      // };
      // var response0 = await this.$http.post(
      //   "Com/MacroRunnerWithAuth",
      //   request15
      // );
      // var responseM = JSON.parse(response0.data.data);

      //       console.log(responseM);

      console.clear();

      // let requestModel = {
      //   taskId: 5229,
      //   designRefId: 0,
      //   filterRefId: 0,
      // };

      let requestModel = {
        taskId: 5230,
        designRefId: 161,
        filterRefId: 114,
      };

      var jsonconvert = JSON.stringify(requestModel);
      var request = {
        FunctionName: "RaporCalistirGetir",
        MacroName: "D7KSUP010",
        JsonParams: jsonconvert,
      };

      var raporSonucJson = await this.$http.post(
        "Com/MacroRunnerWithAuth",
        request
      );
      var raporSonucTemizJson = JSON.parse(raporSonucJson.data.data);
      var raporSonuc = JSON.parse(raporSonucTemizJson.data);
      console.log("Rapor Sonucu", raporSonuc);
    },
  },
  created() {
    this.getBirim();
  },
};
</script>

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
</style>
