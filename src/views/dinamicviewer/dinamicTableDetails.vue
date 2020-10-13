<template>
<div>
    <DxDataGrid :data-source="dataSource" :show-borders="true" :column-auto-width="true" :columns="columns">

    </DxDataGrid>
</div>
</template>

<script>
import {
    DxDataGrid,
    DxColumn
} from 'devextreme-vue/data-grid';

import ArrayStore from 'devextreme/data/array_store';
import DataSource from 'devextreme/data/data_source';

export default {
    components: {
        DxDataGrid,
        DxColumn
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
