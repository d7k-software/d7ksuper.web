<template>
<div>
    <DxDataGrid class="flex" :data-source="dataSource" width="100%" 
    :columns="columns" :show-borders="true" :show-row-lines="true" 
    :word-wrap-enabled="true" :row-alternation-enabled="true" 
    :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
    :allow-column-reordering="true" :allow-column-resizing="true" 
    :column-auto-width="true" @exporting="onExporting" key-expr="id">
        <DxStateStoring :enabled="true" type="custom" storage-key="storage" :customSave="saveLayout" />
        <DxPaging :page-size="10" />
        <DxPager :show-page-size-selector="true" allowed-page-sizes="10" :show-info="true" />
        <DxColumnFixing :enabled="true" />
        <DxColumnChooser :enabled="true" />
        <DxGroupPanel :visible="true" />
        <DxHeaderFilter :visible="true" />
        <DxFilterRow :visible="true" />
        <DxFilterPanel :visible="true" />
        <DxGrouping :auto-expand-all="true" />
        <DxExport :enabled="true" :allow-export-selected-data="true" />
        <DxMasterDetail :enabled="isMaster" template="masterDetailTemplate" />
        <template #masterDetailTemplate="{ data }" v-if="isMaster">
            <unsibilityImageView :Id="data.data.id" />
        </template>
    </DxDataGrid>

</div>
</template>

<style scoped>
.right {
    float: right;
}
</style>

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
    DxSorting,
    DxPaging
} from "devextreme-vue/data-grid";
import { exportDataGrid } from "devextreme/excel_exporter";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
import DxButton from "devextreme-vue/button";
import CrmAdded from "../cusomview/crmAdded";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";

import unsibilityImageView from './unsibilityImageView';
export default {
    props: ["url", "comp"],
    components: {
        unsibilityImageView,
        DxPopup,
        DxScrollView,
        DxSorting,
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
        "crm-added": CrmAdded,
        DxColumnFixing,
        DxStateStoring,
        DxHeaderFilter,
        DxFilterPanel,
        DxColumnChooser,
        DxPager,
        DxPaging
    },
    data() {
        return {
            url: "",
            columns: [
                { dataField: "id", caption: "Referans" },
                { dataField: "orderDate", caption: "Sipariş Tarihi" },
                { dataField: "orderNo", caption: "Sipariş Numarası" },
                { dataField: "customerCode", caption: "Müşteri Kodu" },
                { dataField: "customerName", caption: "Müşteri Adı" },
                { dataField: "stockCode", caption: "Ürün Kodu" },
                { dataField: "stockName", caption: "Ürün Adı" },
                { dataField: "errorDefinition", caption: "Hata Açıklaması" },
                { dataField: "categoryOneItems.name", caption: "Kategori" },
                { dataField: "categoryTwoItems.name", caption: "Kategori 2"},
                { dataField: "nitelik.name", caption: "Nitelik"},
                { dataField: "section.sectionName", caption: "Section"},
                { dataField: "sourceOfError.name", caption: "Hata Kaynağı" },
                { dataField: "responsive", caption: "Cevap Veren" },
                { dataField: "answer", caption: "Cevap" }
            ],
            dataSource: null,
            isMaster: false
        };
    },
    methods: {
        onExporting(e) {
            const workbook = new ExcelJS.Workbook();
            const worksheet = workbook.addWorksheet("Data");
            exportDataGrid({
                component: e.component,
                worksheet: worksheet,
                autoFilterEnabled: true
            }).then(function () {
                workbook.xlsx.writeBuffer().then(function (buffer) {
                    saveAs(
                        new Blob([buffer], {
                            type: "application/octet-stream"
                        }),
                        "DataGrid.xlsx"
                    );
                });
            });
            e.cancel = true;
        },
        async initData() {
            this.$vs.loading();
            var response = await this.$http.get(this.url);
            this.dataSource = response.data.data;
            var settings=await this.$http.get("v1/UserSetting/GetSettingByComponentKey?componentKey="+this.comp.key);
            var columsData=settings.data.data.settingText;
            if(columsData!=""){
                this.columns=eval(columsData);
            }
            this.isMaster = true;
            this.$vs.loading.close();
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
            var compId = this.comp.key; //this.$route.params.paramsId;
            var request = {
                userId: "0",
                componentKey: compId,
                settingText: JSON.stringify(state.columns),
            };
            var response = await this.$http.post(
                "v1/UserSetting/AddSettingByComponent",
                request
            );
        },

    },
    async created() {
        this.initData();
    }
};
</script>
