<template>
<div style="width:100%">
    <DxDataGrid :data-source="dataSource" :show-borders="true" :column-auto-width="true" :columns="columns">
        <template #crmStatus="{data}">
            <div>
                <vs-button v-if='data.data.SUREC_STATUSU==" "' color="#616161" style="width:100%" type="relief">Devam Ediyor</vs-button>
                <vs-button v-if='data.data.SUREC_STATUSU=="1"' color="success" style="width:100%" type="relief">Başarılı</vs-button>
                <vs-button v-if='data.data.SUREC_STATUSU=="2"' color="danger" style="width:100%" type="relief">Başarısız</vs-button>
                <vs-button v-if='data.data.SUREC_STATUSU=="3"' color="warning" style="width:100%" type="relief">Ertelendi</vs-button>
            </div>
        </template>
        <template #crmTemplate="{data}">
            <div v-if='data.data.SUREC_STATUSU==" "' class="buttongroups-container">
                <!-- <DxButton icon="showpanel" text="Sonlandır" width="100%" @click="openNew(data)" /> -->
                <vs-button color="danger" style="width:100%" type="relief">Sonlandır</vs-button>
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
