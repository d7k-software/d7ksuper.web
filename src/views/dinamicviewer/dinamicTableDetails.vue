<template>
<div style="width:100%">
    <DxDataGrid :data-source="dataSource" :show-borders="true" :column-auto-width="true" :columns="columns">
        <template #crmStatus="{data}">
            <div class="flex flex-wrap">
                <div class="btn-group flex-1">
                    <!-- <DxButton v-if='data.data.SUREC_STATUSU==" "' width="100%" text="Devam Ediyor" style="background: #ffc93c;color:white" type="normal" styling-mode="contained" />
                <DxButton v-if='data.data.SUREC_STATUSU=="1"' width="100%" text="Başarılı" type="success" styling-mode="contained" />
                <DxButton v-if='data.data.SUREC_STATUSU=="2"' width="100%" text="Başarısız" type="danger" styling-mode="contained" />
                <DxButton v-if='data.data.SUREC_STATUSU=="3"' width="100%" text="Ertelendi" style="background: #616161;color:white" type="normal" styling-mode="contained" /> -->
                    <vs-button v-if='data.data.SUREC_STATUSU==" "' color="#616161" style="width:100%" type="filled">Devam Ediyor</vs-button>
                    <vs-button v-if='data.data.SUREC_STATUSU=="1"' color="success" style="width:100%" type="filled">Başarılı</vs-button>
                    <vs-button v-if='data.data.SUREC_STATUSU=="2"' color="danger" style="width:100%" type="filled">Başarısız</vs-button>
                    <vs-button v-if='data.data.SUREC_STATUSU=="3"' color="warning" style="width:100%" type="filled">Ertelendi</vs-button>
                </div>
            </div>
        </template>
        <template #crmTemplate="{data}">
            <div v-if='data.data.SUREC_STATUSU==" "'>
                <div class="flex flex-wrap">
                    <div class="btn-group flex-1">
                        <!-- <DxButton icon="showpanel" text="Sonlandır" width="100%" @click="openNew(data)" /> -->
                        <vs-button color="primary" style="width:100%" type="filled" @click="endTask(data)">Sonlandır</vs-button>
                    </div>
                </div>
            </div>
        </template>
    </DxDataGrid>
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
    DxColumn
} from 'devextreme-vue/data-grid';

import DxButton from 'devextreme-vue/button';

import ArrayStore from 'devextreme/data/array_store';
import DataSource from 'devextreme/data/data_source';
import {
    DxPopup
} from "devextreme-vue/popup";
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
    }
};
</script>

<style scoped>
.dx-visibility-change-handler {
    max-width: 100% !important;
}
</style>
