<template>
<div>
    <DxDataGrid :data-source="dataSource" width="100%" :columns="columns" :show-borders="true" :show-row-lines="true" :row-alternation-enabled="true" @exporting="onExporting" key-expr="ID">
        <DxGroupPanel :visible="true" />
        <DxFilterRow :visible="true" />
        <DxGrouping :auto-expand-all="true" />
        <DxExport :enabled="true" :allow-export-selected-data="true" />
        <DxMasterDetail :enabled="isMaster" template="masterDetailTemplate" />
        <template #masterDetailTemplate="{ data: employee }" v-if="isMaster">
            <DetailTemplate :template-data="employee" :subData="dataSub" :columns="columns" />
        </template>
        <template #crmTemplate="{data}">
            <div>
                <!-- <DxButton icon="edit" width="50%" /> -->
                <!-- <span width="10%">&nbsp;</span> -->
                <DxButton icon="plus" width="100%" @click="openNew(data)" />
            </div>
        </template>
    </DxDataGrid>
    <DxPopup :width="750" :height="575" :visible="openCustomer" :show-title="false" :close-on-outside-click="false">
        <template #content>
            <DxScrollView width="100%" height="100%">
                <div>
                    <DxButton icon="close" @click="openCustomer=false" />
                    <br />
                    <crm-added :mainActivityNo="selected" />
                </div>
            </DxScrollView>
        </template>
    </DxPopup>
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
    DxMasterDetail
} from 'devextreme-vue/data-grid';
import {
    exportDataGrid
} from 'devextreme/excel_exporter';
import ExcelJS from 'exceljs';
import saveAs from 'file-saver';
import DetailTemplate from './dinamicTableDetails.vue';
import DxButton from 'devextreme-vue/button';
import CrmAdded from "../cusomview/crmAdded";
import {
    DxPopup
} from 'devextreme-vue/popup';
import {
    DxScrollView
} from 'devextreme-vue/scroll-view';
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
        DetailTemplate,
        DxMasterDetail,
        "crm-added": CrmAdded
    },
    data() {
        return {
            url: "",
            columns: null,
            dataSource: null,
            dataSub: null,
            isMaster: false,
            openCustomer: false,
            selected: ''
        }
    },
    methods: {
        onExporting(e) {
            const workbook = new ExcelJS.Workbook();
            const worksheet = workbook.addWorksheet('Data');
            exportDataGrid({
                component: e.component,
                worksheet: worksheet,
                autoFilterEnabled: true
            }).then(function () {
                workbook.xlsx.writeBuffer().then(function (buffer) {
                    saveAs(new Blob([buffer], {
                        type: 'application/octet-stream'
                    }), 'DataGrid.xlsx');
                });
            });
            e.cancel = true;
        },
        openNew(data) {
            this.openCustomer = true;
            this.selected = data.data.ID;
        }
    },
    async created() {
        var response = await this.$http.get(this.url);
        this.columns = eval(response.data.data.userSetting);
        this.dataSource = JSON.parse(response.data.data.dataJson);
        if (this.dataSource[0].REFTEXT01.includes('MAIN') || this.dataSource[0].REFTEXT01.includes('SUB')) {
            this.dataSub = this.dataSource.filter(x => x.REFTEXT01.includes('SUB'));
            this.dataSource = this.dataSource.filter(x => x.REFTEXT01.includes('MAIN'));
            this.isMaster = true;
        }
        // var keyNames = Object.keys(response.data[0]);
        // this.columns = [];
        // keyNames.forEach(colum => {
        //     this.columns.push(colum);
        // });
        // this.dataSource = response.data;
        // console.log(keyNames);
    }
}
</script>
