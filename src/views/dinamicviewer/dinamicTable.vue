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
        <template #crmStatus="{data}">
            <div>
                <vs-button v-if='data.data.SUREC_STATUSU==" "' color="#616161" style="width:100%" type="relief">Devam Ediyor</vs-button>
                <vs-button v-if='data.data.SUREC_STATUSU=="1"' color="success" style="width:100%" type="relief">Başarılı</vs-button>
                <vs-button v-if='data.data.SUREC_STATUSU=="2"' color="danger" style="width:100%" type="relief">Başarısız</vs-button>
                <vs-button v-if='data.data.SUREC_STATUSU=="3"' color="warning" style="width:100%" type="relief">Ertelendi</vs-button>
                <!-- <DxButton v-if='data.data.SUREC_STATUSU==" "' width="100%" text="Devam Ediyor" style="background: #ffc93c;color:white" type="normal" styling-mode="contained" />
                <DxButton v-if='data.data.SUREC_STATUSU=="1"' width="100%" text="Başarılı" type="success" styling-mode="contained" />
                <DxButton v-if='data.data.SUREC_STATUSU=="2"' width="100%" text="Başarısız" type="danger" styling-mode="contained" />
                <DxButton v-if='data.data.SUREC_STATUSU=="3"' width="100%" text="Ertelendi" style="background: #616161;color:white" type="normal" styling-mode="contained" /> -->
            </div>
        </template>
        <template #crmTemplate="{data}">
            <div v-if='data.data.SUREC_STATUSU!=" "'>
                <vs-button icon-pack="feather" icon="icon-home" color="rgb(62, 201, 214)" style="width:100%" type="relief" @click="openNew(data)">Ekle</vs-button>
                <!-- <DxButton icon="plus" text="Ekle" width="100%" @click="openNew(data)" /> -->
            </div>
            <div v-else class="buttongroups-container">
                <div class="btn-group" style="width:100%">
                    <vs-button style="width:50%" @click="endTask(data)" type="relief">Sonlandır</vs-button>
                    <vs-button style="width:50%" color="rgb(62, 201, 214)" @click="openNew(data)" type="relief">Ekle</vs-button>
                </div>
                <!-- <vs-button icon-pack="feather" icon="icon-home" color="rgb(62, 201, 214)" type="relief" @click="endTask(data)">Sonlandır</vs-button>
                    <vs-button icon-pack="feather" icon="icon-home" color="rgb(62, 201, 214)" type="relief" @click="openNew(data)">Ekle</vs-button> -->
            </div>
        </template>
    </DxDataGrid>
    <DxPopup :width="950" :height="600" :visible="openCustomer" :show-title="false" :close-on-outside-click="false">
        <template #content>
            <DxScrollView width="100%" height="100%">
                <div>
                    <DxButton style="float:right" icon="close" @click="openCustomer=false" />
                    <br />
                    <br />
                    <crm-added :mainActivityNo="selected" />
                </div>
            </DxScrollView>
        </template>
    </DxPopup>
    <DxPopup :width="350" :height="250" :visible="taskEndPopup" :show-title="false" :close-on-outside-click="false">
        <template #content>
            <div>
                <div class="vx-row">
                    <div class="vx-col sm:w-3/4 w-full">
                        <h4>Süreç Nasıl Tamamlandı?</h4>
                    </div>
                    <div class="vx-col sm:w-1/4 w-full">
                        <DxButton style="float:right" icon="close" @click="taskEndPopup=false" />
                    </div>
                </div>
                <div class="vx-row p-5">
                    <vs-button color="success" style="width:100%" type="filled">Başarılı</vs-button>
                </div>
                <div class="vx-row pr-5 pl-5 pb-5">
                    <vs-button color="primary" style="width:100%" type="filled">Başarısız</vs-button>
                </div>
                <div class="vx-row pr-5 pl-5 pb-5">
                    <vs-button color="warning" style="width:100%" type="filled">Ertelendi</vs-button>
                </div>
            </div>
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
            selected: '',
            taskEndPopup: false,
            selectedEndTask: [],
            status: [],
            sureC_STAT: ''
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
        },
        endTask(endTask) {
            this.taskEndPopup = true;
            this.selectedEndTask = endTask.data;
        },
        async getStatus() {
            var response = await this.$http.get("Dynamic/GetAll?queryKey=GetStats");
            this.status = JSON.parse(response.data.data.dataJson);
            console.log(this.status);
        },
    },
    async created() {
        this.$vs.loading();
        var response = await this.$http.get(this.url);
        this.columns = eval(response.data.data.userSetting);
        this.dataSource = JSON.parse(response.data.data.dataJson);
        if (this.dataSource[0].REFTEXT01.includes('MAIN') || this.dataSource[0].REFTEXT01.includes('SUB')) {
            this.dataSub = this.dataSource.filter(x => x.REFTEXT01.includes('SUB'));
            this.dataSource = this.dataSource.filter(x => x.REFTEXT01.includes('MAIN'));
            this.isMaster = true;
        }
        this.getStatus();
        this.$vs.loading.close();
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
