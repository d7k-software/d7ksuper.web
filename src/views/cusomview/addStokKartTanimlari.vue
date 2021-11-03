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
        <vs-button class="mr-3 mb-2" width="100%" @click="yeniKartBilgileriniGonder()" 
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

import DxCheckBox from "devextreme-vue/check-box";

import notify from "devextreme/ui/notify";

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
  data() {
    return {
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
  methods:{

      async getBirim() {
          console.log("cagırıldı birim 1 ");
      //var response = await this.getDatawithServer("StokKartiBirimGetir");
      var response = await this.$http.get("v1/Dynamic/GetAll?queryKey=StokKartiBirimGetir");
      console.log("cagırıldı birim 2 " + JSON.parse(response.data.data.dataJson));
      this.birimler = JSON.parse(response.data.data.dataJson);
      console.log("cagırıldı birim 3 ");
      console.log(this.birimler);
      console.log("cagırıldı birim 4 ");
    },
          async yeniKartBilgileriniGonder() {
      //console.clear();
      var formattedFilters = {"stockName":this.stockName,"birim":this.birim};

      console.log(formattedFilters);
      var response = await this.$http.get("v1/Dynamic/GetAll?queryKey=StokKartiBirimGetir");
      console.log(response);

            var newUrl = this.url.replace(
        "JsonParams=",
        "JsonParams=" + JSON.stringify(formattedFilters)
      );
      console.log(newUrl);
      this.$vs.loading();
      var response = await this.$http.get(newUrl);
      //console.clear();
      await this.procData(response);
  }
  
  },
  created() {
      console.log("9999999999");
    this.getBirim();
  },

  }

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