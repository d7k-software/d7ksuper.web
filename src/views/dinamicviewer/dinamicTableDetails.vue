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
                        <vs-button color="primary" style="width:100%" type="filled">Sonlandır</vs-button>
                    </div>
                </div>
            </div>
        </template>
    </DxDataGrid>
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

export default {
    components: {
        DxDataGrid,
        DxColumn,
        DxButton
    },
    props: {
        templateData: {
            type: Object,
            default: () => {}
        },
        subData: "",
        columns: ""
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
            console.log(dat);
            return new DataSource({
                store: dat
            });
        }
    }
};
</script>

<style scoped>
.dx-visibility-change-handler {
    max-width: 100% !important;
}
</style>
