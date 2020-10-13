<template>
<DxPivotGrid id="sales" :allow-sorting-by-summary="true" :allow-sorting="true" :allow-filtering="true" :allow-expand-all="true" :height="440" :show-borders="true" :data-source="dataSource" :show-column-grand-totals="false" :show-row-grand-totals="false" :show-row-totals="false" :show-column-totals="false">
    <DxExport :enabled="true" file-name="Sales" />
    <DxFieldChooser :height="500" />
    <DxFieldPanel :show-column-fields="showColumnFields" :show-data-fields="showDataFields" :show-filter-fields="showFilterFields" :show-row-fields="showRowFields" :allow-field-dragging="true" :visible="true" />
</DxPivotGrid>
</template>

<script>
import DxPivotGrid, {
    DxExport,
    DxFieldChooser,
    DxFieldPanel
} from 'devextreme-vue/pivot-grid';
import PivotGridDataSource from 'devextreme/ui/pivot_grid/data_source';

export default {
    props: ["url"],
    components: {
        DxPivotGrid,
        DxExport,
        DxFieldChooser,
        DxFieldPanel
    },
    data() {
        return {
            url: "",
            dataSource: null
        }
    },
    async created() {
        var response = await this.$http.get(this.url);
        console.log(response.data);
        this.dataSource = new PivotGridDataSource({
            fields: eval(response.data.data.userSetting),
            store: JSON.parse(response.data.data.dataJson)
        });
    }
}
</script>
