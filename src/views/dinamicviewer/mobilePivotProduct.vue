<template>
<div>
    <DxPivotGrid id="sales" :allow-sorting-by-summary="true" :allow-sorting="true" :allow-filtering="true" :allow-expand-all="true" height="100vh" :word-wrap-enabled="true" :show-borders="true" :data-source="dataSource" :show-totals-prior="showTotalsPrior" :data-field-area="dataFieldArea" :row-header-layout="rowHeaderLayout">
        <DxStateStoring :enabled="true" type="custom" storage-key="storage" :customSave="saveLayout" />
        <DxExport :enabled="false" file-name="Sales" />
        <DxFieldChooser :height="500" :enabled="false" />
        <DxFieldPanel :show-column-fields="true" :show-data-fields="true" :show-filter-fields="false" :show-row-fields="true" :allow-field-dragging="false" :visible="true" />
    </DxPivotGrid>
    <!-- <div class="options">
        <div class="caption">Seçenekler</div>
        <div class="option">
            <DxCheckBox id="show-totals-prior" :value="true" :on-value-changed="onShowTotalsPriorChanged" text="Önceki Toplamları Göster" />
        </div>
        <div class="option">
            <DxCheckBox id="data-field-area" :value="true" :on-value-changed="onDataFieldAreaChanged" text="Satırlardaki Veri Alanı Başlıkları" />
        </div>
        <div class="option">
            <DxCheckBox id="row-header-layout" :value="true" :on-value-changed="onRowHeaderLayoutChanged" text="Ağaç Satırı Başlık Düzeni" />
        </div>
    </div> -->
</div>
</template>

<script>
import DxPivotGrid, {
    DxExport,
    DxFieldChooser,
    DxFieldPanel,
    DxStateStoring,
} from "devextreme-vue/pivot-grid";
import PivotGridDataSource from "devextreme/ui/pivot_grid/data_source";
import DxCheckBox from "devextreme-vue/check-box";
export default {
    components: {
        DxPivotGrid,
        DxExport,
        DxFieldChooser,
        DxFieldPanel,
        DxStateStoring,
        DxCheckBox,
    },
    data() {
        return {
            url: "https://dev-api.d7ksuper.com/api/v1/Dynamic/GetAll?queryKey=GetMonthlyProductSales",
            columns: [],
            dataSource: null,
            showTotalsPrior: "both",
            dataFieldArea: "row",
            rowHeaderLayout: "tree",
        };
    },
    methods: {
        async saveLayout(state) {
            var compId = this.$route.query.Query;
            state.fields.forEach((element) => {
                var column_custom_ref = this.columns.filter(
                    (x) => x.dataField == element.dataField
                )[0];
                if (column_custom_ref.summaryType != null)
                    element.summaryType = column_custom_ref.summaryType;
                if (column_custom_ref.format != null)
                    element.format = column_custom_ref.format;
                if (column_custom_ref.caption != null)
                    element.caption = column_custom_ref.caption;
            });
            var request = {
                userId: "0",
                componentKey: compId,
                settingText: JSON.stringify(state.fields),
            };
            var response = await this.$http.post(
                "v1/UserSetting/AddSettingByComponent",
                request
            );
        },
        onShowTotalsPriorChanged(data) {
            this.showTotalsPrior = data.value ? "both" : "none";
        },

        onDataFieldAreaChanged(data) {
            this.dataFieldArea = data.value ? "row" : "column";
        },

        onRowHeaderLayoutChanged(data) {
            this.rowHeaderLayout = data.value ? "tree" : "standard";
        },
    },
    async created() {
        this.$vs.loading();
        console.log(this.$route);
        this.url = "v1/Dynamic/GetAll?queryKey=" + this.$route.query.Query;

        localStorage.setItem("UserToken", this.$route.query.Token);

        var response = await this.$http.get(this.url);
        console.log(response.data);
        var data = JSON.parse(response.data.data.dataJson);
        if (response.data.data.userSetting == null) {
            var keyNames = Object.keys(data[0]);
            this.columns = [];
            keyNames.forEach((colum) => {
                this.columns.push({
                    caption: colum,
                    dataField: colum,
                    expanded: true,
                    area: "filter",
                });
            });
            this.dataSource = new PivotGridDataSource({
                fields: this.columns,
                store: JSON.parse(response.data.data.dataJson),
            });
        } else {
            this.columns = eval(response.data.data.userSetting);
            this.dataSource = new PivotGridDataSource({
                fields: this.columns,
                store: JSON.parse(response.data.data.dataJson),
            });
        }
        this.$vs.loading.close();
    },
};
</script>

<style scoped>
.options {
    padding: 20px;
    margin-top: 20px;
    background-color: rgba(191, 191, 191, 0.15);
}

.caption {
    font-size: 18px;
    font-weight: 500;
}

.option {
    width: 33%;
    display: inline-block;
    margin-top: 10px;
}
</style>
