<template>
<div>
    <DxDataGrid class="flex" :data-source="dataSource" width="100%" :columns="columns" :show-borders="true" :show-row-lines="true" :word-wrap-enabled="true" :row-alternation-enabled="true" :allow-column-reordering="true" :allow-column-resizing="true" :column-auto-width="true" @exporting="onExporting" key-expr="id">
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
            <unsibilityImageView :Id="data.data.id"/>
        </template>
        <template #categoryOneItems="{ data }">
            <div class="flex flex-wrap">
                <span>{{
                        (data.data.categoryOneItems==null)?'SEÇİLMEDİ':
                        data.data.categoryOneItems.name
                        }}</span>
            </div>
        </template>
        <template #categoryTwoItems="{ data }">
            <div class="flex flex-wrap">
                <span>{{
                        (data.data.categoryTwoItems==null)?'SEÇİLMEDİ':
                        data.data.categoryTwoItems.name
                        }}</span>
            </div>
        </template>
        <template #nitelik="{ data }">
            <div class="flex flex-wrap">
                <span>{{
                        (data.data.nitelik==null)?'SEÇİLMEDİ':
                        data.data.nitelik.name
                        }}</span>
            </div>
        </template>
        <template #section="{ data }">
            <div class="flex flex-wrap">
                <span>{{
                        (data.data.section==null)?'SEÇİLMEDİ':
                        data.data.section.sectionName
                        }}</span>
            </div>
        </template>
        <template #sourceOfError="{ data }">
            <div class="flex flex-wrap">
                <span>{{
                        (data.data.sourceOfError==null)?'SEÇİLMEDİ':
                        data.data.sourceOfError.name
                        }}</span>
            </div>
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
                { dataField: "categoryOneItems", caption: "Kategori", cellTemplate: 'categoryOneItems' },
                { dataField: "categoryTwoItems", caption: "Kategori 2", cellTemplate: 'categoryTwoItems' },
                { dataField: "nitelik", caption: "Nitelik", cellTemplate: 'nitelik' },
                { dataField: "section", caption: "Section", cellTemplate: 'section' },
                { dataField: "sourceOfError", caption: "Hata Kaynağı", cellTemplate: 'sourceOfError' }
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
            this.isMaster = true;
            this.$vs.loading.close();
        }
    },
    async created() {
        this.initData();
    }
};
</script>
