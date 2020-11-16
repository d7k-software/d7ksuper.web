<template>
<div style="width:100%">
    <DxDataGrid :data-source="dataSource" :show-borders="true" :show-row-lines="true" :column-auto-width="true" :columns="columns">
        <template #crmStatus="{data}">
            <div class="flex flex-wrap">
                <div class="btn-group flex-1">
                    <span v-if='data.data.SUREC_STATUSU==" "' class="flex items-center px-2 py-1 rounded">
                        <div class="h-3 w-3 rounded-full mr-2 bg-dark"></div>DEVAM EDİYOR
                    </span>
                    <span v-if='data.data.SUREC_STATUSU=="1"' class="flex items-center px-2 py-1 rounded">
                        <div class="h-3 w-3 rounded-full mr-2 bg-success"></div>BAŞARILI
                    </span>
                    <span v-if='data.data.SUREC_STATUSU=="2"' class="flex items-center px-2 py-1 rounded">
                        <div class="h-3 w-3 rounded-full mr-2 bg-danger"></div>BAŞARISIZ
                    </span>
                    <span v-if='data.data.SUREC_STATUSU=="3"' class="flex items-center px-2 py-1 rounded">
                        <div class="h-3 w-3 rounded-full mr-2 bg-warning"></div>ERTELENDİ
                    </span>
                </div>
            </div>
        </template>
        <template #crmTemplate="{data}">
            <div v-if='data.data.SUREC_STATUSU==" "'>
                <div class="flex flex-wrap">
                    <vs-chip color="primary">
                        <vs-avatar icon-pack="feather" icon="icon-send" @click="endTask(data)"/>
                        <span>Sonlandır</span>
                    </vs-chip>
                </div>
            </div>
        </template>
    </DxDataGrid>
    <DxPopup :width="350" :height="250" :visible.sync="taskEndPopup" title="SÜREÇ DURUMU" :show-title="false" :close-on-outside-click="true">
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
    DxColumn
} from 'devextreme-vue/data-grid';

import DxButton from 'devextreme-vue/button';

import ArrayStore from 'devextreme/data/array_store';
import DataSource from 'devextreme/data/data_source';
import {
    DxPopup
} from "devextreme-vue/popup";

import notify from 'devextreme/ui/notify';

export default {
    components: {
        DxDataGrid,
        DxColumn,
        DxButton,
        DxPopup
    },
    props: {
        templateData: {
            type: Object,
            default: () => {}
        },
        subData: "",
        columns: "",
        taskEndPopup: false,
        selectedEndTask: []
    },
    data() {
        return {
            dataSource: this.getTasks(this.templateData.key)
        };
    },
    methods: {
        completedValue(rowData) {
            return rowData.Status === 'Completed';
        },
        getTasks(key) {
            var dat = this.subData.filter(x => x.REFTEXT02.trim() == key.trim());
            console.log(this.columns);
            return new DataSource({
                store: dat
            });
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
                notify("İşlem Başarıyla Sonlandırıldı", "success", 1500);
                this.selectedEndTask.SUREC_STATUSU = newStatus;
            } else {
                notify("Bir hata oluştu,Lütfen daha sonra tekrar deneyin.", "error", 1500);
            }
            this.taskEndPopup = false;
            this.$vs.loading.close();
        },
    }
};
</script>

<style scoped>
.dx-visibility-change-handler {
    max-width: 100% !important;
}
</style>
