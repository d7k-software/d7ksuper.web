<template>
  <div>
    <div class="options">
      <div class="caption">Seçenekler</div>
      <div class="option">
        <vs-input
          class="w-full"
          style="width: 85% !important"
          v-model="requestData.stockName"
          placeholder="Stok Adı"
        />
      </div>
      <div class="option">
        <DxCheckBox
          id="show-totals-prior"
          :value.sync="requestData.isOwner"
          text="Sahip Olduğum Depoları Göster"
        />
      </div>
      <div class="option">
        <DxCheckBox
          id="show-totals-prior"
          :value.sync="requestData.inStock"
          text="Sadece Stokta Olanları Göster"
        />
      </div>
      <div class="option">
        <vs-input
          class="w-full"
          style="width: 85% !important"
          v-model="requestData.stockCode"
          placeholder="Stok Kodu"
        />
      </div>
      <div class="option">
        <DxCheckBox
          id="row-header-layout"
          :value.sync="requestData.mrpStock"
          text="Sadece Mrp Depoları"
        />
      </div>
      <div class="option">
        <vs-button class="mr-3 mb-2" width="100%" @click="initData()"
          >LİSTELE</vs-button
        >
      </div>
    </div>
    <div>
      <DxDataGrid
        :data-source="dataSource"
        width="100%"
        :word-wrap-enabled="true"
        :columns="columns"
        :show-borders="true"
        :show-row-lines="true"
        :row-alternation-enabled="true"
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
        <template #stockTemplate="{ data }">
          <div class="flex flex-wrap">
            <vs-chip color="primary">
              <vs-avatar
                icon-pack="feather"
                icon="icon-eye"
                @click="openDetails(data)"
              />
              <span>DEPOLARI GÖRÜNTÜLE</span>
            </vs-chip>
          </div>
        </template>
      </DxDataGrid>

      <vs-popup class="holamundo" title="DETAYLAR" :active.sync="openPopup">
        <div>
          <vs-list>
            <vs-list-item
              v-for="detay in details"
              :key="detay.AMBCODE"
              :title="detay.AMBCODE + ' - ' + detay.AMBCODE_AD"
              :subtitle="
                new Intl.NumberFormat().format(detay.SF_MIKTAR) +
                ' ' +
                detay.SF_UNIT
              "
            >
              <template slot="avatar">
                <vs-avatar
                  color="warning"
                  icon-pack="feather"
                  icon="icon-award"
                />
              </template>
            </vs-list-item>
          </vs-list>
        </div>
      </vs-popup>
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
      sureC_STAT: "",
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
            "DataGrid.xlsx"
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

      var compId = this.$route.params.paramsId;
      var request = {
        userId: "0",
        componentKey: compId,
        settingText: JSON.stringify(state.columns),
      };

<<<<<<< Updated upstream
export default {
    props: ["url","comp"],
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
=======
      var response = await this.$http.post(
        "v1/UserSetting/AddSettingByComponent",
        request
      );
>>>>>>> Stashed changes
    },
    async openDetails(data) {
      var stock_kod = data.data.KOD;
      console.log(stock_kod);
      var response = await this.$http.post("v1/Stock/GetStockDetail", {
        stockCode: stock_kod,
        isOwner: this.requestData.isOwner,
        inStock: this.requestData.inStock,
        mrpStock: this.requestData.mrpStock,
      });
      var data_json = eval(response.data.data.dataJson);
      this.details = data_json;
      this.openPopup = true;
    },
<<<<<<< Updated upstream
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
                        "DataGrid.xlsx"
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

            var compId = this.comp.key;//this.$route.params.paramsId;
            var request = {
                userId: "0",
                componentKey: compId,
                settingText: JSON.stringify(state.columns),
            };
=======
    async initData() {
      try {
        if (
          this.requestData.stockCode == "" &&
          this.requestData.stockName == ""
        ) {
          notify(
            "Stok Adı veya Stok Kodu Girlilmesi Zorunludur.",
            "error",
            1000
          );
          return;
        }
        this.$vs.loading();
        this.openCustomer = true;
        await sleep(0.1);
        this.openCustomer = false;
        var response = await this.$http.post(
          "v1/Stock/GetStocks",
          this.requestData
        );
        this.columns = eval(response.data.data.userSetting);
        this.dataSource = JSON.parse(response.data.data.dataJson);
      } catch (e) {}
>>>>>>> Stashed changes

      this.$vs.loading.close();
    },
  },
  async created() {
    //this.initData();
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
