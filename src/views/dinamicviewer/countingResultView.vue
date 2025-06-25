<template>
  <div>
    <div class="flex justify-end mb-3">
      <vs-button color="success" type="filled" icon="save" @click="kaydet">
        Stok Açılışı Oluştur
      </vs-button>
    </div>
    <DxDataGrid :data-source="dataSource" width="100%" :word-wrap-enabled="true" :columns="columns" :show-borders="true"
      :remote-operations="false" column-resizing-mode="widget" :column-min-width="50" :show-row-lines="true"
      :allow-column-reordering="true" :allow-column-resizing="true" :column-auto-width="true" @exporting="onExporting">
      <DxPaging :allowed-page-sizes="[10, 20, 50]" />
      <DxPager :show-page-size-selector="true" :allowed-page-sizes="pageSizes" :show-info="true" />
      <DxColumnFixing :enabled="true" />

      <template #sayimSatirSil="{ data }">
        <div style="display: flex; align-items: center; justify-content: center; height: 100%;">
          <vs-button radius size="small" color="danger" @click="deleteRow(data)" type="filled" icon-pack="feather"
            icon="icon-trash" style="padding: 0 6px; min-width: 24px; height: 24px;" />
        </div>
      </template>

      <DxStateStoring :enabled="true" type="custom" storage-key="storage" :customSave="saveLayout" />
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
      sayfaId: 0,
      showPagination: false,
      lastPagination: 30,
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
      pageSizes: [10, 20, 50],
      allowRowAlternative: true,
    };
  },
  methods: {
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
        componentKey: "GetCountingProductsReport",
        settingText: JSON.stringify(state.columns),
      };
      var response = await this.$http.post(
        "v1/UserSetting/AddSettingByComponent",
        request
      );
    },
    async initData() {

      var compId = "GetCountingProductsReport";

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

      this.sayfaId = this.$route.query.Id;
      this.listele();

    },
    async listele() {
      this.$vs.loading();
      var response = await this.$http.get(
        "v2/Counting/GetCountingProductsReport?countingId=" +
        this.sayfaId
      );



      if (response.status != 200) {
      }
      this.columns = eval(response.data.data.userSetting);
      this.dataSource = JSON.parse(response.data.data.dataJson);
      this.$vs.loading.close();

    },

    async kaydet() {
      try {
        console.log("1");
        const satirdata = this.dataSource;
        console.log("2");
        const req = satirdata.map((or) => ({
          ID: or.Id,
          KOD: or.Code,
          SF_MIKTAR: or.CountingUnit,
          AMBCODE: or.WarehouseCode,
          LOTNUMBER: or.LotNumber,
          SKT: or.LastDate,
          CountingName: or.CountingName,
          CounterName: or.CounterName,
          CountingTime:or.CountingTime,
        }));
        console.log(req);
        this.$vs.loading();

        const jsonmodel = {
          sayimId: this.sayfaId,
          data: req,
        };

        const request = {
          FunctionName: "d7kRun",
          MacroName: "D7KSUP007",
          JsonParams: JSON.stringify(jsonmodel),
          MacroKey: "KlasikSayimSayimSonucKayit",
        };

        const response0 = await this.$http.post("Com/RunMacroWithAuth", request);
        const response = JSON.parse(response0.data.data);

        if (response.result === true) {
          this.$vs.notify({
            title: "Başarılı",
            text: `Veriler başarıyla kaydedildi.<br>${response.message}`,
            color: "success",
            position: "top-center",
          });
        } else {
          this.$vs.notify({
            title: "Hata",
            text: "İşlem Hatalı: " + response.message,
            color: "danger",
            position: "top-center",
          });
        }
      } catch (err) {
        this.$vs.notify({
          title: "Hata",
          text: "Sunucu hatası: " + err.message,
          color: "danger",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close();
      }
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
    async deleteRow(data) {
      var self = this;
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Sayım Satırı Silme`,
        text: "Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          self.$vs.loading();
          var response = await self.$http.get(
            "v2/Counting/DeleteProductCounting?id=" + data.data.Id
          );
          var index = self.dataSource.indexOf(
            self.dataSource.filter((s) => s.Id == data.data.Id)[0]
          );
          self.dataSource.splice(index, 1);
          this.removeByKey(this.dataSource, { key: "Id", value: data.data.Id });
          if (response.status == 200) {
            self.$vs.dialog({
              color: "success",
              title: "Başarılı",
              text: "Silme başarılı",
              acceptText: "Kapat",
              accept: null,
            });
          } else {
            self.$vs.dialog({
              color: "danger",
              title: "Hata",
              text: "Silme başarısız",
              acceptText: "Kapat",
              accept: null,
            });
          }
          self.$vs.loading.close();
        },
      });
    },
  },
  async created() {
    this.initData();
  },
};
</script>
