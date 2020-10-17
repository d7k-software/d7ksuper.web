<template>
<div>
    <DxDataGrid :data-source="dataSource" width="100%" :columns="columns" :show-borders="true" :show-row-lines="true" :row-alternation-enabled="true" :allow-column-reordering="true" :allow-column-resizing="true" :column-auto-width="true" @exporting="onExporting" key-expr="ID">
        <DxColumnFixing :enabled="true" />
        <DxStateStoring :enabled="true" type="custom" storage-key="storage" :customSave="saveLayout" />
        <DxGroupPanel :visible="true" />
        <DxFilterRow :visible="true" />
        <DxGrouping :auto-expand-all="true" />
        <DxExport :enabled="true" :allow-export-selected-data="true" />
        <DxMasterDetail :enabled="isMaster" template="masterDetailTemplate" />
        <template #masterDetailTemplate="{ data: employee }" v-if="isMaster">
            <DetailTemplate :template-data="employee" :subData="dataSub" :columns="columns" />
        </template>
        <template #crmStatus="{ data }">
            <div class="flex flex-wrap">
                <div class="btn-group flex-1">
                    <vs-button v-if='data.data.SUREC_STATUSU==" "' color="#616161" style="width:100%" type="filled">Devam Ediyor</vs-button>
                    <vs-button v-if='data.data.SUREC_STATUSU=="1"' color="success" style="width:100%" type="filled">Başarılı</vs-button>
                    <vs-button v-if='data.data.SUREC_STATUSU=="2"' color="danger" style="width:100%" type="filled">Başarısız</vs-button>
                    <vs-button v-if='data.data.SUREC_STATUSU=="3"' color="warning" style="width:100%" type="filled">Ertelendi</vs-button>
                </div>
                <!-- <DxButton v-if="data.data.SUREC_STATUSU == ' '" width="100%" text="Devam Ediyor" style="background: #ffc93c; color: white" type="normal" styling-mode="contained" />
                <DxButton v-if="data.data.SUREC_STATUSU == '1'" width="100%" text="Başarılı" type="success" styling-mode="contained" />
                <DxButton v-if="data.data.SUREC_STATUSU == '2'" width="100%" text="Başarısız" type="danger" styling-mode="contained" />
                <DxButton v-if="data.data.SUREC_STATUSU == '3'" width="100%" text="Ertelendi" style="background: #616161; color: white" type="normal" styling-mode="contained" /> -->
            </div>
        </template>
        <template #crmTemplate="{ data }">
            <div v-if="data.data.SUREC_STATUSU != ' '">
                <div class="flex flex-wrap">
                    <div class="btn-group flex-1">
                        <vs-button color="primary" style="width:100%" type="filled" icon-pack="feather" icon="icon-plus" @click="openNew(data)">Ekle</vs-button>
                    </div>
                </div>
                <!-- <DxButton icon="plus" text="Ekle"  @click="openNew(data)" /> -->
            </div>
            <div v-else>
                <div class="flex flex-wrap">
                    <div class="btn-group w-1/2">
                        <vs-button color="primary" style="width:95%" type="filled" icon-pack="feather" icon="icon-plus" @click="openNew(data)">Ekle</vs-button>
                    </div>
                    <div class="btn-group w-1/2">
                        <vs-button color="primary" style="width:98%" type="filled" icon-pack="feather" icon="icon-send" @click="endTask(data)">Sonlandır</vs-button>
                    </div>
                </div>
                <!-- <DxButton icon="showpanel" text="Sonlandır" width="50%" style="margin-right: 1%" @click="endTask(data)" />
                    <DxButton icon="plus" text="Ekle" width="48%" style="margin-left: 1%" @click="openNew(data)" /> -->
            </div>
        </template>
    </DxDataGrid>
    <DxPopup :width="950" :height="600" :visible="openCustomer" :show-title="false" :close-on-outside-click="false">
        <template #content>
            <DxScrollView width="100%" height="100%">
                <div>
                    <DxButton style="float: right" icon="close" @click="openCustomer = false" />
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
                        <DxButton style="float: right" icon="close" @click="taskEndPopup = false" />
                    </div>
                </div>
                <div class="vx-row p-5">
                    <vs-button color="success" style="width: 100%" type="filled" @click="statusChanged('1')">Başarılı</vs-button>
                </div>
                <div class="vx-row pr-5 pl-5 pb-5">
                    <vs-button color="danger" style="width: 100%" type="filled" @click="statusChanged('2')">Başarısız</vs-button>
                </div>
                <div class="vx-row pr-5 pl-5 pb-5">
                    <vs-button color="warning" style="width: 100%" type="filled" @click="statusChanged('3')">Ertelendi</vs-button>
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
    DxMasterDetail,
    DxColumnFixing,
    DxStateStoring
} from "devextreme-vue/data-grid";
import {
    exportDataGrid
} from "devextreme/excel_exporter";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
import DetailTemplate from "./dinamicTableDetails.vue";
import DxButton from "devextreme-vue/button";
import CrmAdded from "../cusomview/crmAdded";
import {
    DxPopup
} from "devextreme-vue/popup";
import {
    DxScrollView
} from "devextreme-vue/scroll-view";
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
        "crm-added": CrmAdded,
        DxColumnFixing,
        DxStateStoring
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
            taskEndPopup: false,
            selectedEndTask: [],
            status: [],
            sureC_STAT: "",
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
        openNew(data) {
            this.openCustomer = true;
            this.selected = data.data.ID;
        },
        endTask(endTask) {
            this.taskEndPopup = true;
            this.selectedEndTask = endTask.data;
        },
        async statusChanged(newStatus) {
            this.$vs.loading();
            var request = {
                "erpFolder": "",
                "id": this.selectedEndTask.ID,
                "sureC_STAT": newStatus
            }
            var response = await this.$http.post("Crm/FinishSalesActivity", request);
            console.log(response);
            if (response.data.data) {
                this.$vs.notify({
                    title: 'Crm Modülü',
                    text: 'İşlem Başarıyla Sonlandırıldı',
                    color: "success"
                })
            } else {
                this.$vs.notify({
                    title: 'Crm Modülü',
                    text: 'Bir hata oluştu,Lütfen daha sonra tekrar deneyin.',
                    color: "error"
                })
            }
            this.taskEndPopup = false;
            this.$vs.loading.close();
        },
        async getStatus() {
            var response = await this.$http.get("Dynamic/GetAll?queryKey=GetStats");
            this.status = JSON.parse(response.data.data.dataJson);
        },
        async saveLayout(state) {
            state.columns.forEach(element => {
                var column_custom_ref = this.columns.filter(x => x.dataField == element.dataField)[0];
                if (column_custom_ref.cellTemplate != null)
                    element.cellTemplate = column_custom_ref.cellTemplate;
            });
            var compId = this.url.split('=');
            var request = {
                "userId": "0",
                "componentId": compId[1],
                "settingText": JSON.stringify(state.columns)
            };
            var response = await this.$http.post("UserSetting/AddSettingByComponent", request);
        }
    },
    async created() {
        this.$vs.loading();
        var response = await this.$http.get(this.url);
        this.columns = eval(response.data.data.userSetting);
        this.dataSource = JSON.parse(response.data.data.dataJson);
        if (
            this.dataSource[0].REFTEXT01.includes("MAIN") ||
            this.dataSource[0].REFTEXT01.includes("SUB")
        ) {
            this.dataSub = this.dataSource.filter((x) => x.REFTEXT01.includes("SUB"));
            this.dataSource = this.dataSource.filter((x) =>
                x.REFTEXT01.includes("MAIN")
            );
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
    },
};
</script>
