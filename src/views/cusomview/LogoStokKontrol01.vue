<template>
    <div class="hello">
        <div class="vx-row" style="margin-top: 10px">
            <div class="vx-col w-full">
                <div class="vx-row">
                    <div class="vx-col w-full">
                        <div class="vx-row" >
                            <div class="vx-col sm:w-5/6 w-full" style="float: right">

                            </div>
                            <div class="vx-col sm:w-1/6 w-full" style="float: right">
                                <div class="w-full">
                                    <span> . </span>
                                </div>
                                <vs-button width="100%" @click="listele()">LİSTELE</vs-button>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="vx-row w-full">
                    <div class="vx-col w-full">
                        <DxDataGrid :data-source="dataSource" height="650px" :word-wrap-enabled="false"
                            :show-borders="true" :show-row-lines="true" :row-alternation-enabled="true"
                            :allow-column-reordering="true" :allow-column-resizing="true" :column-auto-width="true"
                            :remote-operations="false" column-resizing-mode="widget" :column-min-width="50">
                            <DxPaging :enabled="false" />

                            <DxPager :show-page-size-selector="true" :allowed-page-sizes="pageSizes"
                                :show-info="true" />
                            <DxColumnFixing :enabled="true" />
                            <DxColumnChooser :enabled="true" />
                            <DxGroupPanel :visible="true" />
                            <DxHeaderFilter :visible="true" />
                            <DxFilterRow :visible="true" />
                            <DxFilterPanel :visible="true" />
                            <DxGrouping :auto-expand-all="true" />
                            <DxExport :enabled="true" :allow-export-selected-data="true" />

                            <DxColumn :width="100" data-field="KOD" caption="Stok Kodu" :allow-editing="false" />
                            <DxColumn :width="150" data-field="AD" caption="Stok Adı" :allow-editing="false" />
                            <DxColumn :width="90" data-field="TOPLAM_STOK" caption="Toplam Stok" alignment="right"
                                format="#,##0.###" dataType="number" :allow-editing="false">
                            </DxColumn>
                            <DxColumn :width="80" data-field="D0" caption="0" alignment="right" format="#,##0.###"
                                dataType="number" :allow-editing="false">
                            </DxColumn>
                            <DxColumn :width="80" data-field="D10" caption="10" alignment="right" format="#,##0.###"
                                dataType="number" :allow-editing="false">
                            </DxColumn>
                            <DxColumn :width="80" data-field="D11" caption="11" alignment="right" format="#,##0.###"
                                dataType="number" :allow-editing="false">
                            </DxColumn>
                            <DxColumn :width="80" data-field="D12" caption="12" alignment="right" format="#,##0.###"
                                dataType="number" :allow-editing="false">
                            </DxColumn>

                            <DxColumn :width="80" data-field="D20" caption="20" alignment="right" format="#,##0.###"
                                dataType="number" :allow-editing="false">
                            </DxColumn>

                            <DxColumn :width="80" data-field="D21" caption="21" alignment="right" format="#,##0.###"
                                dataType="number" :allow-editing="false">
                            </DxColumn>

                            <DxColumn :width="80" data-field="D30" caption="30" alignment="right" format="#,##0.###"
                                dataType="number" :allow-editing="false">
                            </DxColumn>

                            <DxColumn :width="80" data-field="D31" caption="31" alignment="right" format="#,##0.###"
                                dataType="number" :allow-editing="false">
                            </DxColumn>

                            <DxColumn :width="80" data-field="D40" caption="40" alignment="right" format="#,##0.###"
                                dataType="number" :allow-editing="false">
                            </DxColumn>

                            <DxColumn :width="80" data-field="D41" caption="41" alignment="right" format="#,##0.###"
                                dataType="number" :allow-editing="false">
                            </DxColumn>

                            <DxColumn :width="80" data-field="D42" caption="42" alignment="right" format="#,##0.###"
                                dataType="number" :allow-editing="false">
                            </DxColumn>

                            <DxColumn :width="80" data-field="D43" caption="43" alignment="right" format="#,##0.###"
                                dataType="number" :allow-editing="false">
                            </DxColumn>

                            <DxColumn :width="80" data-field="D50" caption="50" alignment="right" format="#,##0.###"
                                dataType="number" :allow-editing="false">
                            </DxColumn>

                            <DxColumn :width="80" data-field="D51" caption="51" alignment="right" format="#,##0.###"
                                dataType="number" :allow-editing="false">
                            </DxColumn>

                            <DxColumn :width="80" data-field="D52" caption="52" alignment="right" format="#,##0.###"
                                dataType="number" :allow-editing="false">
                            </DxColumn>

                            <DxColumn :width="80" data-field="D53" caption="53" alignment="right" format="#,##0.###"
                                dataType="number" :allow-editing="false">
                            </DxColumn>

                            <DxColumn :width="80" data-field="D54" caption="54" alignment="right" format="#,##0.###"
                                dataType="number" :allow-editing="false">
                            </DxColumn>

                            <DxColumn :width="80" data-field="D55" caption="55" alignment="right" format="#,##0.###"
                                dataType="number" :allow-editing="false">
                            </DxColumn>

                            <DxColumn :width="80" data-field="D60" caption="60" alignment="right" format="#,##0.###"
                                dataType="number" :allow-editing="false">
                            </DxColumn>

                            <DxColumn :width="80" data-field="D70" caption="70" alignment="right" format="#,##0.###"
                                dataType="number" :allow-editing="false">
                            </DxColumn>
                            <DxColumn :width="80" data-field="D71" caption="71" alignment="right" format="#,##0.###"
                                dataType="number" :allow-editing="false">
                            </DxColumn>

                            <DxColumn :width="80" data-field="D80" caption="80" alignment="right" format="#,##0.###"
                                dataType="number" :allow-editing="false">
                            </DxColumn>

                            <DxColumn :width="80" data-field="D90" caption="90" alignment="right" format="#,##0.###"
                                dataType="number" :allow-editing="false">
                            </DxColumn>

                            <DxColumn :width="80" data-field="D91" caption="91" alignment="right" format="#,##0.###"
                                dataType="number" :allow-editing="false">
                            </DxColumn>

                            <DxColumn :width="80" data-field="D100" caption="100" alignment="right" format="#,##0.###"
                                dataType="number" :allow-editing="false">
                            </DxColumn>

                            <DxColumn :width="80" data-field="D110" caption="110" alignment="right" format="#,##0.###"
                                dataType="number" :allow-editing="false">
                            </DxColumn>

                            <DxColumn :width="80" data-field="D120" caption="120" alignment="right" format="#,##0.###"
                                dataType="number" :allow-editing="false">
                            </DxColumn>

                            <DxColumn :width="80" data-field="D130" caption="130" alignment="right" format="#,##0.###"
                                dataType="number" :allow-editing="false">
                            </DxColumn>

                        </DxDataGrid>
                    </div>
                </div>
            </div>
        </div>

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
    DxStateStoring,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxEditing,
    DxLookup,
    DxForm,
    DxPaging,
    DxSearchPanel,
    DxFilterBuilderPopup,
    DxScrolling,
    DxRequiredRule,
    DxEmailRule,
    DxPatternRule,
    DxAsyncRule,
    DxTotalItem,
    DxSummary,
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import { DxItem } from "devextreme-vue/form";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import DatePicker from "vue2-datepicker";
import DxDateBox from "devextreme-vue/date-box";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";

export default {
    components: {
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
        DxStateStoring,
        DxHeaderFilter,
        DxFilterPanel,
        DxColumnChooser,
        DxPager,
        DxEditing,
        DxPopup,
        DxLookup,
        DxForm,
        DxPaging,
        DxSearchPanel,
        DxFilterBuilderPopup,
        DxScrolling,
        DxRequiredRule,
        DxEmailRule,
        DxPatternRule,
        DxAsyncRule,
        ArrayStore,
        DataSource,
        DxItem,
        DxButton,
        notify,
        moment,
        DxCheckBox,
        DxScrollView,
        DxDateBox,
        DxSummary,
        DxTotalItem,
        DatePicker,
    },
    data() {
        return {

            pageSizes: [50, 100, 200, 500],
            dataSource: new DataSource({
                store: new ArrayStore({
                    data: null,
                }),
            }),
            d7ksatirlari: [],
            logoSatirlari: []
        };
    },

    mounted() { },

    methods: {
        async listele() {
            this.$vs.loading();

            this.dataSource = new DataSource({
                store: new ArrayStore({
                    data: null,
                }),
            }),

                this.kriterler1 = {
                    queryKey: "UcantayStokRaporuTumDepolar",
                };
            await this.$http
                .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
                .then((response1) => {
                    this.$vs.loading.close();

                    if (response1.status == 200) {
                        this.$vs.notify({
                            title: "Başarılı",
                            text: "D7k İşlem Başarılı.",
                            color: "success",
                            position: "top-center",
                        });
                        this.d7ksatirlari = JSON.parse(response1.data.data.dataJson);
                    }
                });

            this.$vs.loading();
            this.kriterler2 = {
                queryKey: "UcantayStokRaporuTumDepolarLogo",
            };
            await this.$http
                .post("v1/Dynamic/GetQueryReplaceData", this.kriterler2)
                .then((response2) => {
                    this.$vs.loading.close();

                    if (response2.status == 200) {
                        this.$vs.notify({
                            title: "Başarılı",
                            text: "Logo İşlem Başarılı.",
                            color: "success",
                            position: "top-center",
                        });
                        this.logosatirlari = JSON.parse(response2.data.data.dataJson);

                       
                    }
                });

                this.d7ksatirlari.forEach((or) => {
                            var ldata = this.logosatirlari.filter((x) => x.KOD.trim() == or.KOD.trim());
                            if (ldata.length > 0) {
                                or.TOPLAM_STOK =Number(Number(or.TOPLAM_STOK) + Number(ldata[0].TOPLAM_STOK)).toFixed(3);
                                or.D0 = Number(or.D0) + Number(ldata[0].D0);
                                or.D10 = Number(or.D10) + Number(ldata[0].D10);
                                or.D11 = Number(or.D11) + Number(ldata[0].D11);
                                or.D12 = Number(or.D12) + Number(ldata[0].D12);
                                or.D20 = Number(or.D20) + Number(ldata[0].D20);
                                or.D21 = Number(or.D21) + Number(ldata[0].D21);
                                or.D30 = Number(or.D30) + Number(ldata[0].D30);
                                or.D31 = Number(or.D31) + Number(ldata[0].D31);
                                or.D40 = Number(or.D40) + Number(ldata[0].D40);
                                or.D41 = Number(or.D41) + Number(ldata[0].D41);
                                or.D42 = Number(or.D42) + Number(ldata[0].D42);
                                or.D43 = Number(or.D43) + Number(ldata[0].D43);
                                or.D50 = Number(or.D50) + Number(ldata[0].D50);
                                or.D51 = Number(or.D51) + Number(ldata[0].D51);
                                or.D52 = Number(or.D52) + Number(ldata[0].D52);
                                or.D53 = Number(or.D53) + Number(ldata[0].D53);
                                or.D54 = Number(or.D54) + Number(ldata[0].D54);
                                or.D55 = Number(or.D55) + Number(ldata[0].D55);
                                or.D60 = Number(or.D60) + Number(ldata[0].D60);
                                or.D70 = Number(or.D70) + Number(ldata[0].D70);
                                or.D71 = Number(or.D71) + Number(ldata[0].D71);
                                or.D80 = Number(or.D80) + Number(ldata[0].D80);
                                or.D90 = Number(or.D90) + Number(ldata[0].D90);
                                or.D91 = Number(or.D91) + Number(ldata[0].D91);
                                or.D100 = Number(or.D100) + Number(ldata[0].D100);
                                or.D110 = Number(or.D110) + Number(ldata[0].D110);
                                or.D120 = Number(or.D120) + Number(ldata[0].D120);
                                or.D130 = Number(or.D130) + Number(ldata[0].D130);
                                var rakam = 0;
                               
                                if (or.TOPLAM_STOK != 0) {
                                    this.dataSource
                                        .store()
                                        .insert(or)
                                        .then(() => this.dataSource.reload());
                                }
                            }
                            else { 

                                this.dataSource
                                    .store()
                                    .insert(or)
                                    .then(() => this.dataSource.reload());
                            }
                        });

                        this.logosatirlari.forEach((or) => {
                            var ddata = this.d7ksatirlari.filter((x) => x.KOD.trim() == or.KOD.trim());
                            if (ddata.length == 0) {

                                
                                this.dataSource
                                    .store()
                                    .insert(or)
                                    .then(() => this.dataSource.reload());
                            }
                        });
                        
        },
    },
};
</script>
</script>
