<template>
<DxPivotGrid id="sales" :allow-sorting-by-summary="true" :allow-sorting="true" :allow-filtering="true" :allow-expand-all="true" :height="440" :show-borders="true" :data-source="dataSource" :show-column-grand-totals="false" :show-row-grand-totals="false" :show-row-totals="false" :show-column-totals="false">
    <DxStateStoring :enabled="true" type="custom" storage-key="storage" :customSave="saveLayout" />
    <DxExport :enabled="true" file-name="Sales" />
    <DxFieldChooser :height="500" />
    <DxFieldPanel :show-column-fields="true" :show-data-fields="true" :show-filter-fields="true" :show-row-fields="true" :allow-field-dragging="true" :visible="true" />
</DxPivotGrid>
</template>

<script>
import DxPivotGrid, {
    DxExport,
    DxFieldChooser,
    DxFieldPanel,
    DxStateStoring
} from 'devextreme-vue/pivot-grid';
import PivotGridDataSource from 'devextreme/ui/pivot_grid/data_source';

export default {
    props: ["url"],
    components: {
        DxPivotGrid,
        DxExport,
        DxFieldChooser,
        DxFieldPanel,
        DxStateStoring
    },
    data() {
        return {
            url: "",
            dataSource: null
        }
    },
    methods: {
        async saveLayout(state) {
            var compId = this.url.split('=');
            var request = {
                "userId": "0",
                "componentId": compId[1],
                "settingText": JSON.stringify(state.fields)
            };
            var response = await this.$http.post("UserSetting/AddSettingByComponent", request);
        }
    },
    async created() {
        this.$vs.loading();
        var response = await this.$http.get(this.url);
        console.log(response.data);
        var data = JSON.parse(response.data.data.dataJson);
        if (response.data.data.userSetting == null) {
            var keyNames = Object.keys(data[0]);
            var columns = [];
            keyNames.forEach(colum => {
                columns.push({
                    caption: colum,
                    dataField: colum,
                    expanded: true,
                    area: 'filter'
                });
            });
            this.dataSource = new PivotGridDataSource({
                fields: columns,
                store: JSON.parse(response.data.data.dataJson)
            });
        } else {
            this.dataSource = new PivotGridDataSource({
                fields: eval(response.data.data.userSetting),
                store: JSON.parse(response.data.data.dataJson)
            });
        }
        this.$vs.loading.close();
    }
}
</script>
