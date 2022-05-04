<template>
  <div>
    <DxDataGrid
      :data-source="dataSource"
      width="100%"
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
      <DxPaging :page-size="10" />
      <DxPager
        :show-page-size-selector="true"
        :allowed-page-sizes="pageSizes"
        :show-info="true"
      />
      <DxColumnFixing :enabled="true" />

      <template #sayimSatirSil="{ data }">
        <div class="row">
          <vs-button
            radius
            size="small"
            color="danger"
            @click="deleteRow(data)"
            type="filled"
            icon-pack="feather"
            icon="icon-trash"
          ></vs-button>
        </div>
      </template>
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
      pageSizes: 10,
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

      console.log(this.$route.query.Id);
      this.$vs.loading();
      var response = await this.$http.get(
        "v2/Counting/GetCountingProductsReport?countingId=" +
          this.$route.query.Id
      );

    
      console.log(mmsss.data.data);

      if (response.status != 200) {
      }
      this.columns = eval(response.data.data.userSetting);
      this.dataSource = JSON.parse(response.data.data.dataJson);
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
        },
      });
    },
  },
  async created() {
    this.initData();
  },
};
</script>
