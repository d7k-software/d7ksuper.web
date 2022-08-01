<template>
  <div>
    <div class="vx-row">
      <!-- COL 2 -->
      <div class="vx-col w-full">
        <div
          class="btn"
          style="float: right !important; margin-bottom: 1% !important"
        >
          <vs-button @click="isle" style="width: 220px"
            >Seçilenleri İşle</vs-button
          >
        </div>
      </div>
    </div>
    <DxDataGrid
      :data-source="dataSource"
      width="100%"
      :ref="dataGridRefName"
      @selection-changed="onSelectionChanged"
      :selected-row-keys="selectedRowKeys"
      :word-wrap-enabled="true"
      :columns="columns"
      :show-borders="true"
      :remote-operations="false"
      column-resizing-mode="widget"
      :column-min-width="50"
      :show-row-lines="true"
      :allow-column-reordering="true"
      :allow-column-resizing="true"
      :column-auto-width="true"
      @exporting="onExporting"
    >
      <DxPaging :page-size="300" />
      <DxPager
        :show-page-size-selector="true"
        :allowed-page-sizes="pageSizes"
        :show-info="true"
      />
      <DxColumnFixing :enabled="true" />

      <template #islenmeTemplate="{ data }">
        <div class="row" v-if="data.data.Durumu == false">
          <vs-chip transparent color="danger"> İşlenmemiş </vs-chip>
        </div>
        <div class="row" v-else>
          <vs-chip transparent color="success"> İşlenmiş </vs-chip>
        </div>
      </template>
      <DxStateStoring
        :enabled="true"
        type="custom"
        storage-key="storage"
        :customSave="saveLayout"
      />
      <DxSelection
        select-all-mode="page"
        show-check-boxes-mode="always"
        mode="multiple"
      />
      <DxColumnChooser :enabled="true" />
      <DxGroupPanel :visible="true" />
      <DxHeaderFilter :visible="true" />
      <DxFilterRow :visible="true" />
      <DxFilterPanel :visible="true" />
      <DxGrouping :auto-expand-all="true" />
      <DxExport :enabled="true" :allow-export-selected-data="true" />
    </DxDataGrid>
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
  DxTotalItem,
  DxSummary,
  DxGroupItem,
  DxSortByGroupSummaryInfo,
} from "devextreme-vue/data-grid";
import { exportDataGrid } from "devextreme/excel_exporter";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
import DxButton from "devextreme-vue/button";
import GraphicAdded from "../cusomview/graphicAdded";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";

import notify from "devextreme/ui/notify";

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
export default {
  props: ["url"],
  components: {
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
    DxTotalItem,
    DxSummary,
    DxGroupItem,
    DxSortByGroupSummaryInfo,
  },
  data() {
    return {
      showPagination: false,
      lastPagination: 30,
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
      sureC_STAT: "",
      pageSizes: 300,
      allowRowAlternative: true,
      dataGridRefName: "dataGrid",
      selectedRowKeys: [],
      secilenSatirlar: [],
    };
  },
  methods: {
    onSelectionChanged({ selectedRowKeys, selectedRowsData }) {
      var cleanList = [];
      var cleanKeyList = [];
      selectedRowsData.forEach((key) => {
        if (key.Durumu != true) {
          cleanList.push(key);
        }
      });

      selectedRowKeys.forEach((key) => {
        if (key.Durumu != true) {
          cleanKeyList.push(key);
        }
      });

      this.secilenSatirlar = cleanList;
      this.selectedRowKeys = cleanKeyList;
    },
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
            "SayımSonuclari.xlsx"
          );
        });
      });
      e.cancel = true;
    },
    async saveLayout(state) {
      //console.log(state.columns);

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

      var request = {
        userId: "0",
        componentKey: "MukayeseSonucuGetir",
        settingText: JSON.stringify(state.columns),
      };
      var response = await this.$http.post(
        "v1/UserSetting/AddSettingByComponent",
        request
      );
    },
    async initData() {
      var compId = "MukayeseSonucuGetir";

      document.title = "Sayım Detayı";

      if (this.$route.query.Id == null) {
        window.close();
      }

      if (this.$route.query.Id == 0) {
        window.close();
      }

      if (this.$route.query.Id == undefined) {
        window.close();
      }

      this.$vs.loading();
      var response = await this.$http.get(
        "v2/Counting/MukayeseSonucuGetir?countingId=" + this.$route.query.Id
      );

      this.columns = eval(response.data.data.userSetting);
      this.dataSource = JSON.parse(response.data.data.dataJson);

      // var gelenData = JSON.parse(response.data.data.dataJson);

      // gelenData.forEach((or) => {
      //   or.UrunLotu = "99" + or.UrunLotu;
      // });

      // this.dataSource = gelenData;

      //console.log(gelenData);

      this.$vs.loading.close();
    },
    removeByKey(array, params) {
      array.some(function (item, index) {
        if (array[index][params.key] === params.value) {
          array.splice(index, 1);
          return true;
        }
        return false;
      });

      return array;
    },
    async isle() {
      console.clear();

      var fazlalar = [];
      var eksikler = [];

      var sonDurum = false;
      var fisNo = "";
      this.secilenSatirlar.forEach((s) => {
        if (s.Fark > 0) {
          fazlalar.push(s);
        } else {
          eksikler.push(s);
        }
      });

      if (fazlalar.length > 0 && eksikler.length > 0) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "Sayım eksiği ve Sayım fazlası aynı anda gönderilemez.",
          acceptText: "Kapat",
          accept: null,
        });
        return;
      }
      var response = {};

      if (this.secilenSatirlar.length == 0) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "Lütfen önce seçim yapınız.",
          acceptText: "Kapat",
          accept: null,
        });
        return;
      }

      this.$vs.loading();

      if (fazlalar.length > 0) {
        //sayım fazlası için gönderim.

        var req = {
          SrcWarehouseCode: fazlalar[0].DepoKodu,
          IsMore: true,
          Lines: [],
          IsReLot: false,
          DocNo: "TEST",
          CountingId: parseInt(this.$route.query.Id),
        };
        fazlalar.forEach((q) => {
          req.Lines.push({
            SrcWarehouseCode: q.DepoKodu,
            Code: q.UrunKodu,
            LotOrSeriNo: q.UrunLotu,
            Unit: q.Fark,
            OldLotName: "",
            OldLotNo: "",
            OldExpiredDate: new Date(),
            UnitType: q.BirimTipi,
          });
        });

        //#region Macro
        var jsonconvert = JSON.stringify(req);
        var request = {
          FunctionName: "SayimGirisFisiOlustur",
          MacroName: "2", //logo özel işlem olduğu için firma kodu
          JsonParams: jsonconvert,
        };

        var macroResponse = await this.$http.post(
          "Com/MacroRunnerWithAuth",
          request
        );

        if (macroResponse.status != 200) {
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: "Bir hata oluştu lütfen daha sonra tekrar deneyiniz.",
            acceptText: "Kapat",
            accept: null,
          });
          this.$vs.loading.close();
          return;
        }

        if (!macroResponse.data.succeeded) {
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: macroResponse.data.message,
            acceptText: "Kapat",
            accept: null,
          });
          this.$vs.loading.close();
          return;
        }

        var erpResponse = JSON.parse(macroResponse.data.data);
        this.$vs.loading.close();
        if (erpResponse.result) {
          sonDurum = true;
          fisNo = erpResponse.message;
        } else {
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: erpResponse.message,
            acceptText: "Kapat",
            accept: null,
          });
        }
      }

      if (eksikler.length > 0) {
        //eksikler için ekleme yapılacak.
        var req = {
          SrcWarehouseCode: eksikler[0].DepoKodu,
          IsMore: false,
          Lines: [],
          DocNo: "TEST",
          IsReLot: false,
          CountingId: parseInt(this.$route.query.Id),
        };
        eksikler.forEach((q) => {
          req.Lines.push({
            SrcWarehouseCode: q.DepoKodu,
            Code: q.UrunKodu,
            LotOrSeriNo: q.UrunLotu,
            Unit: Math.abs(q.Fark),
            UnitType: q.BirimTipi,
            OldLotName: "",
            OldLotNo: "",
            OldExpiredDate: new Date(),
          });
        });

        //#region Macro
        var jsonconvert = JSON.stringify(req);
        var request = {
          FunctionName: "SayimGirisFisiOlustur",
          MacroName: "2", //logo özel işlem olduğu için firma kodu
          JsonParams: jsonconvert,
        };

        var macroResponse = await this.$http.post(
          "Com/MacroRunnerWithAuth",
          request
        );

        if (macroResponse.status != 200) {
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: "Bir hata oluştu lütfen daha sonra tekrar deneyiniz.",
            acceptText: "Kapat",
            accept: null,
          });
          this.$vs.loading.close();
          return;
        }

        if (!macroResponse.data.succeeded) {
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: macroResponse.data.message,
            acceptText: "Kapat",
            accept: null,
          });
          this.$vs.loading.close();
          return;
        }

        var erpResponse = JSON.parse(macroResponse.data.data);
        this.$vs.loading.close();
        if (erpResponse.result) {
          sonDurum = true;
          fisNo = erpResponse.message;
        } else {
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: erpResponse.message,
            acceptText: "Kapat",
            accept: null,
          });
        }
      }
      await this.initData();

      this.$vs.loading.close();

      if (sonDurum) {
        this.$vs.dialog({
          color: "success",
          title: "Başarılı",
          text: "Sayım Fişi Oluşturuldu. \n Fiş No: " + fisNo,
          acceptText: "Kapat",
          accept: null,
        });
      }
    },
  },
  async created() {
    await this.initData();
  },
};
</script>
