<template>
    <div style="margin-top:15px">

        <div class="vx-row mb-3 ">
            <div class="vx-col w-full lg:w-8/12">
                <div class="vx-row items-end">

                    <!-- Talep No (Entry) -->
                    <div class="vx-col w-full lg:w-4/12">
                        <div class="field-label">Talep No</div>
                        <vs-input disabled class="w-full" style="width:100% !important" v-model="talepNo" />
                    </div>

                    <!-- İşyeri (Picker - iconsuz) -->
                    <div class="vx-col w-full lg:w-4/12">
                        <div class="field-label text-danger">İşyeri</div>
                        <v-select :getOptionLabel="(x) => x.AD" :options="isyeriList" v-model="selectedIsyeri"
                            autocomplete class="selectExample w-full" width="100%" @search="IsyeriTextChange">
                            <template slot="no-options">İşyeri ara..</template>
                            <template slot="option" slot-scope="option">
                                <div class="d-center m-0">
                                    {{ option["KOD"] + " - " + option["AD"] }}
                                </div>
                            </template>
                            <template slot="selected-option" slot-scope="option">
                                <div class="selected d-center m-0">
                                    {{ option["KOD"] + " - " + option["AD"] }}
                                </div>
                            </template>
                        </v-select>
                    </div>

                    <!-- Bölüm (Picker - iconsuz) -->
                    <div class="vx-col w-full lg:w-4/12">
                        <div class="field-label text-danger">Bölüm</div>
                        <v-select :getOptionLabel="(x) => x.AD" :options="bolumList" v-model="selectedBolum"
                            autocomplete class="selectExample w-full" width="100%" @search="BolumTextChange">
                            <template slot="no-options">Bölüm ara..</template>
                            <template slot="option" slot-scope="option">
                                <div class="d-center m-0">
                                    {{ option["KOD"] + " - " + option["AD"] }}
                                </div>
                            </template>
                            <template slot="selected-option" slot-scope="option">
                                <div class="selected d-center m-0">
                                    {{ option["KOD"] + " - " + option["AD"] }}
                                </div>
                            </template>
                        </v-select>
                    </div>

                    <!-- Fabrika (Picker) -->
                    <div class="vx-col w-full lg:w-4/12 mt-2">
                        <div class="field-label text-danger">Fabrika</div>
                        <v-select :getOptionLabel="(x) => x.AD" :options="fabrikaList" v-model="selectedFabrika"
                            autocomplete class="selectExample w-full" width="100%" @search="FabrikaTextChange">
                            <template slot="no-options">Fabrika ara..</template>
                            <template slot="option" slot-scope="option">
                                <div class="d-center m-0">{{ option['KOD'] + ' - ' + option['AD'] }}</div>
                            </template>
                            <template slot="selected-option" slot-scope="option">
                                <div class="selected d-center m-0">{{ option['KOD'] + ' - ' + option['AD'] }}</div>
                            </template>
                        </v-select>
                    </div>

                    <!-- Ambar (Picker) -->
                    <div class="vx-col w-full lg:w-4/12 mt-2">
                        <div class="field-label text-danger">Ambar</div>
                        <v-select :getOptionLabel="(x) => x.AD" :options="ambarList" v-model="selectedAmbar"
                            autocomplete class="selectExample w-full" width="100%" @search="AmbarTextChange">
                            <template slot="no-options">Ambar ara..</template>
                            <template slot="option" slot-scope="option">
                                <div class="d-center m-0">{{ option['KOD'] + ' - ' + option['AD'] }}</div>
                            </template>
                            <template slot="selected-option" slot-scope="option">
                                <div class="selected d-center m-0">{{ option['KOD'] + ' - ' + option['AD'] }}</div>
                            </template>
                        </v-select>
                    </div>

                    <!-- Özel Kod (Picker) -->
                    <div class="vx-col w-full lg:w-4/12 mt-2">
                        <div class="field-label">Özel Kod</div>
                        <v-select :getOptionLabel="(x) => x.AD" :options="ozelKodList" v-model="selectedOzelKod"
                            autocomplete class="selectExample w-full" width="100%" @search="OzelKodTextChange">
                            <template slot="no-options">Özel kod ara..</template>
                            <template slot="option" slot-scope="option">
                                <div class="d-center m-0">{{ option['KOD'] + ' - ' + option['AD'] }}</div>
                            </template>
                            <template slot="selected-option" slot-scope="option">
                                <div class="selected d-center m-0">{{ option['KOD'] + ' - ' + option['AD'] }}</div>
                            </template>
                        </v-select>
                    </div>

                    <!-- Talep Eden (Picker) -->
                    <div class="vx-col w-full lg:w-4/12 mt-2">
                        <div class="field-label text-danger">Personel</div>
                        <v-select :getOptionLabel="(x) => x.AD" :options="personelList" v-model="selectedPersonel"
                            autocomplete class="selectExample w-full" width="100%" @search="PersonelTextChange">
                            <template slot="no-options">Personel ara..</template>
                            <template slot="option" slot-scope="option">
                                <div class="d-center m-0">{{ option['KOD'] + ' - ' + option['AD'] }}</div>
                            </template>
                            <template slot="selected-option" slot-scope="option">
                                <div class="selected d-center m-0">{{ option['KOD'] + ' - ' + option['AD'] }}</div>
                            </template>
                        </v-select>
                    </div>

                    <!-- Acıklama (Entry) -->
                    <div class="vx-col w-full lg:w-8/12">
                        <div class="field-label">Açıklama</div>
                        <vs-input class="w-full" style="width:100% !important" v-model="aciklama" />
                    </div>
                </div>
            </div>

            <div class="vx-col w-full lg:w-4/12 flex flex-col justify-center mt-4 lg:mt-0">
                <div class="vx-row ">

                    <!-- SATIR 1 -->
                    <div class="vx-col w-6/12 mb-2">
                        <vs-button color="warning" class="w-full flex items-center justify-center" @click="TalepSec()">
                            <div class="flex items-center justify-center w-full">
                                <feather-icon icon="SearchIcon" size="12" class="mr-2" svgClasses="w-6 h-6" />
                                <span>Talep Seç</span>
                            </div>
                        </vs-button>
                    </div>

                    <div class="vx-col w-6/12 mb-2">
                        <vs-button color="danger" class="w-full flex items-center justify-center" @click="Sil()">
                            <div class="flex items-center justify-center w-full">
                                <feather-icon icon="Trash2Icon" size="12" class="mr-2" svgClasses="w-6 h-6" />
                                <span>Sil</span>
                            </div>
                        </vs-button>
                    </div>

                    <!-- SATIR 2 -->
                    <div class="vx-col w-6/12 mb-2">
                        <vs-button color="success" class="w-full flex items-center justify-center" @click="YeniTalep()">
                            <div class="flex items-center justify-center w-full">
                                <feather-icon icon="PlusCircleIcon" size="12" class="mr-2" svgClasses="w-6 h-6" />
                                <span>Yeni Talep</span>
                            </div>
                        </vs-button>
                    </div>

                    <div class="vx-col w-6/12 mb-2">
                        <vs-button color="success" class="w-full flex items-center justify-center" @click="Kaydet()">
                            <div class="flex items-center justify-center w-full">
                                <feather-icon icon="SaveIcon" size="12" class="mr-2" svgClasses="w-6 h-6" />
                                <span>Kaydet</span>
                            </div>
                        </vs-button>
                    </div>

                    <!-- SATIR 3 -->
                    <div class="vx-col w-6/12">
                        <vs-button color="primary" class="w-full flex items-center justify-center" @click="SatirEkle()">
                            <div class="flex items-center justify-center w-full">
                                <feather-icon icon="PlusIcon" size="12" class="mr-2" svgClasses="w-6 h-6" />
                                <span>Satır Ekle</span>
                            </div>
                        </vs-button>
                    </div>


                </div>
            </div>
        </div>
        <div class="vx-row">
            <div class="vx-col w-full">
                <DxDataGrid :data-source="talepSatirlariSource" :remote-operations="false" :allow-column-resizing="true"
                    :allow-column-reordering="true" column-resizing-mode="widget" :column-min-width="100"
                    :row-alternation-enabled="false" :show-borders="true" :show-row-lines="true"
                    :show-column-headers="true" :word-wrap-enabled="true" height="550px">
                    <DxEditing :allow-updating="true" :allow-adding="false" :allow-deleting="false"
                        :allow-editing="false" mode="cell"></DxEditing>
                    <DxFilterRow :visible="true" />
                    <DxFilterPanel :visible="true" />
                    <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
                    <DxHeaderFilter :visible="true" />

                    <DxColumnFixing :enabled="true" />
                    <DxColumn data-field="TUR" :width="160" caption="Tür" :visible="true" :allow-editing="false" />
                    <DxColumn data-field="KOD" :width="160" caption="Kod" :visible="true" :allow-editing="false" />

                    <DxColumn data-field="AD" caption="Ad" :allow-editing="false" />

                    <DxColumn data-field="ACIKLAMA" caption="Açıklama" :visible="true" :allow-editing="true"
                        cssClass="ColumnsAutomatic" />

                    <DxColumn :width="120" data-field="MIKTAR" caption="Miktar" alignment="right" format="#,##0.###"
                        data-type="number" cssClass="ColumnsAutomatic" />

                    <DxColumn :visible="true" :width="160" data-field="BIRIM" caption="Birim" :allow-editing="true"
                        cssClass="ColumnsAutomatic">
                        <DxLookup style="z-index: 35" :data-source="birimListesi" value-expr="KOD" display-expr="AD"
                            :drop-down-options="{ container: 'body' }" />
                    </DxColumn>

                    <DxColumn :width="160" data-field="TESLIMTARIHI" caption="Teslim Tarihi" data-type="date"
                        alignment="right" format="dd/MM/yyyy" :allow-editing="true" :visible="true"
                        cssClass="ColumnsAutomatic" />

                    <DxColumn caption="İşlemler" :width="80" cell-template="activity"></DxColumn>
                    <template #activity="{ data }">
                        <div class="vx-row">
                            <div class="vx-col mx-auto text-center">
                                <vx-tooltip text="Sil">
                                    <vs-button radius size="small" color="danger" @click="TalepSatirSil(data.data)"
                                        type="filled" icon-pack="feather" icon="icon-trash"></vs-button>
                                </vx-tooltip>
                            </div>
                        </div>
                    </template>


                    <DxColumnFixing :enabled="true" />

                    <DxGroupPanel :visible="false" />
                    <DxSearchPanel :visible="false" :highlight-case-sensitive="true" />
                    <DxGrouping :auto-expand-all="false" />
                    <DxPager :allowed-page-sizes="pageSizes" :show-page-size-selector="true" />
                    <DxPaging :page-size="20" />
                </DxDataGrid>
            </div>
        </div>

        <vs-popup class="holamundo" title="Talepler" :active.sync="taleplerimiGoruntulePopupVisible">

            <div class="vx-row">
                <div class="vx-col w-full">
                    <DxDataGrid :data-source="talepSource" :remote-operations="false" :allow-column-resizing="true"
                        :allow-column-reordering="true" column-resizing-mode="widget" :column-min-width="100"
                        :row-alternation-enabled="false" :show-borders="true" :show-row-lines="true"
                        :show-column-headers="true" :word-wrap-enabled="true" height="550px">
                        <DxEditing :allow-updating="false" :allow-adding="false" :allow-deleting="false"
                            :allow-editing="false" mode="cell"></DxEditing>
                        <DxFilterRow :visible="true" />
                        <DxFilterPanel :visible="true" />
                        <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
                        <DxHeaderFilter :visible="true" />

                        <DxColumnFixing :enabled="true" />
                        <DxColumn data-field="FICHENO" :width="120" caption="Fişno" :visible="true" />
                        <DxColumn data-field="TARIH" :width="160" caption="Tarih" :allow-editing="false"
                            data-type="datetime" sort-order="desc" />

                        <DxColumn :width="160" data-field="STATUS" caption="Durum" :allow-editing="false"
                            cell-template="statusTemplate" />

                        <template #statusTemplate="{ data }">
                            <span :class="{
                                'badge badge-warning': data.data.STATUS == 0,
                                'badge badge-info': data.data.STATUS == 1 || data.data.STATUS == 2,
                                'badge badge-success': data.data.STATUS == 3
                            }">
                                {{ statusDisplay(data.data) }}
                            </span>
                        </template>
                        <DxColumn :width="160" data-field="OLUSTURAN_AD" caption="Oluşturan Kullanıcı"
                            :allow-editing="false" />
                        <DxColumn data-field="ACIKLAMA" caption="Açıklama" cssClass="ColumnsColor"
                            :allow-editing="true" />

                        <DxColumn caption="İşlemler" :width="80" cell-template="activity"></DxColumn>
                        <template #activity="{ data }">
                            <div class="vx-row">
                                <div class="vx-col mx-auto text-center">
                                    <vx-tooltip text="Detayı Gör">
                                        <vs-button radius size="small" color="success"
                                            @click="TalepDetayiGoruntule(data.data)" type="filled" icon-pack="feather"
                                            icon="icon-eye"></vs-button>
                                    </vx-tooltip>
                                </div>
                            </div>
                        </template>

                        <DxColumnFixing :enabled="true" />
                        <DxGroupPanel :visible="false" />
                        <DxSearchPanel :visible="false" :highlight-case-sensitive="true" />
                        <DxGrouping :auto-expand-all="false" />
                        <DxPager :allowed-page-sizes="pageSizes" :show-page-size-selector="true" />
                        <DxPaging :page-size="20" />
                    </DxDataGrid>
                </div>
            </div>
        </vs-popup>

        <vs-popup class="holamundo" title="Satır Türü Seçin" height="auto" :active.sync="satirTuruSecmePopupVisible">

            <div style="display:flex; justify-content:center;">
                <div style="display:inline-flex; gap:12px; padding:20px 0;">

                    <vs-button color="primary" size="medium" style="min-width:140px" @click="malzemeEkle">
                        Malzeme Ekle
                    </vs-button>

                    <vs-button color="success" size="medium" style="min-width:140px" @click="hizmetEkle">
                        Hizmet Ekle
                    </vs-button>

                </div>
            </div>

        </vs-popup>

        <vs-popup class="holamundo" :title="satirSecimTitle" :active.sync="satirEklePopupVisible">

            <div class="vx-col mt-3">
                <div class="field-label mb-1">{{ satirSecimSearchTitle }}</div>

                <div class="vx-row ">
                    <div class="vx-col w-full lg:w-8/12">
                        <vs-input class="w-full" v-model="UrunSearchInput" :placeholder="satirSecimSearchTitle" />
                    </div>

                    <div class="vx-col w-full lg:w-4/12 mt-4 lg:mt-0">
                        <vs-button color="success" icon-pack="feather" class="w-full" style="height: 44px;"
                            @click="UrunEkle">
                            Ekle
                        </vs-button>
                    </div>
                </div>
            </div>
            <div class="vx-row mt-3">
                <div class="vx-col w-full">
                    <DxDataGrid id="gridContainer" :data-source="urunler" :show-borders="true" :show-row-lines="true"
                        :remote-operations="false" :column-min-width="80" :row-alternation-enabled="true"
                        :allow-column-resizing="true" :column-auto-width="true" column-resizing-mode="widget"
                        @selection-changed="UrunSelectionChange" height="65vh">
                        <DxEditing :allow-updating="false" :allow-adding="false" :allow-deleting="false" mode="cell" />
                        <DxSelection mode="multiple" :allowSelectAll="true" :width="40" />
                        <DxPaging :enabled="true" />
                        <DxHeaderFilter :visible="false" />
                        <DxFilterRow :visible="true" />
                        <DxPager :show-page-size-selector="true" :allowed-page-sizes="pageSizes" :show-info="true" />
                        <DxColumn data-field="ID" caption="ID" :visible="false" />

                        <DxColumnFixing :enabled="true" />
                        <DxColumn :width="80" data-field="PICTURE" caption="Resim" :allow-editing="false"
                            cellTemplate="pictureTemplate" :visible="true"></DxColumn>
                        <template #pictureTemplate="{ data }">
                            <div class="row">
                                <div class="vx-col w-full d-flex justify-content-center">
                                    <!-- :src="data.data.PICTURE" -->
                                    <img :src="GetImageUrl(data.data.PICTURE)" style="height: 50px; float: center"
                                        @error="SetDefaultImage" @click="ViewImage(data.data.PICTURE)" />
                                </div>
                            </div>
                        </template>

                        <DxColumn cssClass="ColumnsColor" :width="110" data-field="KOD" caption="Kod" alignment="right">
                        </DxColumn>

                        <DxColumn :width="200" data-field="AD" caption="Ad" :allow-editing="false" />
                        <DxColumn data-field="AD2" caption="Ad2" :allow-editing="false" />
                        <DxColumn :width="90" data-field="IUNIT" :allow-editing="false" caption="Birim"></DxColumn>

                        <DxColumn :width="90" data-field="GK_4_AD" :allow-editing="false" caption="GK4"></DxColumn>
                        <DxColumn :width="90" data-field="GK_1_AD" :allow-editing="false" caption="GK1"></DxColumn>
                        <DxColumn :width="90" data-field="GK_2_AD" :allow-editing="false" caption="GK2"></DxColumn>
                        <DxColumn :width="90" data-field="GK_3_AD" :allow-editing="false" caption="GK3"></DxColumn>
                    </DxDataGrid>
                </div>
            </div>
        </vs-popup>

        <vs-popup class="holamundo" title="Ürün Resmi" height="auto" :active.sync="ImagePopupVisible">
            <div class="vx-row">
                <div class="vx-col sm:w-3/12 w-full"></div>
                <div class="vx-col sm:w-6/12 w-full flex justify-center">
                    <img :src="GetImageUrl(Image)" @error="SetDefaultImage" style="height: auto; max-height: 600px" />
                </div>
                <div class="vx-col sm:w-3/12 w-full"></div>
            </div>
        </vs-popup>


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
    DxSummary,
    DxTotalItem,
    DxKeyboardNavigation
} from "devextreme-vue/data-grid";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import * as lang from "vuejs-datepicker/src/locale";
import moment from "moment";
import vSelect from "vue-select";
import notify from "devextreme/ui/notify";
import DxSelectBox from "devextreme-vue/select-box";
export default
    {
        props: ["comp"],
        components:
        {
            DxSelectBox,
            moment,
            vSelect,
            lang,
            ArrayStore,
            DataSource,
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
            DxSummary,
            DxTotalItem,
            DxKeyboardNavigation
        },
        data() {
            return {
                talepSource: new DataSource({
                    store: new ArrayStore({
                        data: null,
                        key: "ID"
                    })
                }),
                talepSatirlariSource: new DataSource({
                    store: new ArrayStore({
                        data: null,
                        key: "ID"
                    })
                }),
                urunler: new DataSource({
                    store: new ArrayStore({
                        data: null,
                        key: "ID",
                    }),
                }),

                talepNo: "",
                talepStatus: "0",
                aciklama: "",
                isyeriList: [],
                bolumList: [],
                fabrikaList: [],
                ambarList: [],
                ozelKodList: [],
                personelList: [],
                birimListesi: [],

                selectedIsyeri: "",
                selectedBolum: "",
                selectedFabrika: "",
                selectedAmbar: "",
                selectedOzelKod: "",
                selectedPersonel: "",

                taleplerimiGoruntulePopupVisible: false,
                satirEklePopupVisible: false,
                ImagePopupVisible: false,
                satirTuruSecmePopupVisible: false,

                satirTuru: "Malzeme",
                satirSecimTitle: "",
                satirSecimSearchTitle: "",

                seciliTalep: "",
                UrunSearchInput: "",
                selectedRows: [],
                Image: "",
                pageSizes: [20, 50, 100, 500],
                filterBuilderPopupPosition: {
                    of: window,
                    at: "top",
                    my: "top",
                    offset: { y: 10 }
                },


            }
        },
        watch:
        {
            UrunSearchInput(newVal) {
                if (!newVal || newVal.length <= 3) return;

                // grid reset
                this.urunler = new DataSource({
                    store: new ArrayStore({ data: [], key: "ID" }),
                });

                this.$vs.loading();

                const queryKey =
                    this.satirTuru === "Hizmet"
                        ? "LogoHizmetkodAdSource"   // senin hizmet sorgu key'in
                        : "LogoMalzemeKodAdSearch";    // malzeme sorgu key'in

                this.kriterler1 = {
                    metin1: newVal,
                    queryKey,
                };

                this.$http
                    .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
                    .then((res) => {
                        this.$vs.loading.close();

                        const satirlar = JSON.parse(res.data.data.dataJson) || [];
                        const list = satirlar.map((x, i) => ({
                            ID: i,
                            KDV: x.KDV || 0,
                            KOD: x.KOD,
                            PICTURE: x.PICTURE,
                            KOD2: x.KOD2,
                            AD: x.AD,
                            AD2: x.AD2,
                            SON_KUL: x.SON_KUL,
                            IUNIT: x.IUNIT,
                            GK_1_AD: x.GK_1_AD,
                            GK_2_AD: x.GK_2_AD,
                            GK_3_AD: x.GK_3_AD,
                            GK_4_AD: x.GK_4_AD,
                            GK_5_AD: x.GK_5_AD,
                            ORT_GUN: x.ORT_GUN,
                        }));

                        this.urunler = new DataSource({
                            store: new ArrayStore({ data: list, key: "ID" }),
                        });
                    })
                    .catch(() => this.$vs.loading.close());
            },

        },
        methods:
        {
            async YeniTalep() {
                this.talepSource = new DataSource({
                    store: new ArrayStore({
                        data: null,
                        key: "ID"
                    })
                });
                this.talepSatirlariSource = new DataSource({
                    store: new ArrayStore({
                        data: null,
                        key: "ID"
                    })
                }); this.urunler = new DataSource({
                    store: new ArrayStore({
                        data: null,
                        key: "ID"
                    })
                });
                this.talepNo = "";
                this.aciklama = "";
                this.talepStatus = "0";
                this.selectedIsyeri = "";
                this.selectedFabrika = "";
                this.selectedAmbar = "";
                this.selectedOzelKod = "";
                this.selectedPersonel = "";
                this.seciliTalep = "";
                this.selectedBolum = "";
            },
            async TalepSec() {
                this.talepSource = new DataSource({
                    store: new ArrayStore({
                        data: null,
                        key: "ID"
                    })
                });
                this.kriterler1 = {
                    queryKey: "LogoIcSatinalmaTalepleriniGetir"
                };
                await this.$http
                    .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
                    .then(response => {
                        var evraklar = JSON.parse(response.data.data.dataJson);
                        if (evraklar.length > 0) {
                            this.taleplerimiGoruntulePopupVisible = true;
                        } else {
                            this.$vs.notify({
                                title: "Hata",
                                text: "Talep Bulunamadı..",
                                color: "danger",
                                position: "bottom-right"
                            });
                            return;
                        }
                        evraklar.forEach(or => {
                            this.talepSource
                                .store()
                                .insert(or)
                                .then(() => this.talepSource.reload());
                        });
                    });

            },
            async TalepDetayiGoruntule(data) {

                this.seciliTalep = data;
                this.talepSatirlariSource = new DataSource({
                    store: new ArrayStore({
                        data: null,
                        key: "ID"
                    })
                });

                this.kriterler1 = {
                    metin1: data.LOGICALREF.toString(),
                    queryKey: "LogoIcSatinalmaTalepSatirlariGetir"
                };
                await this.$http
                    .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
                    .then(response => {
                        var satirlar = JSON.parse(response.data.data.dataJson);
                        satirlar.forEach(or => {
                            this.talepSatirlariSource
                                .store()
                                .insert(or)
                                .then(() => this.talepSatirlariSource.reload());
                        });
                        console.log(satirlar);
                        this.taleplerimiGoruntulePopupVisible = false;

                    });
                this.talepNo = data.FICHENO;
                this.aciklama = data.ACIKLAMA;
                this.talepStatus = data.STATUS;
                const validValue = v => v !== null && v !== undefined && v !== "";

                if (data && validValue(data.OLUSTURAN_KOD)) {
                    this.selectedPersonel = { KOD: data.OLUSTURAN_KOD, AD: data.OLUSTURAN_AD };
                }

                if (data && validValue(data.ISYERI_KOD)) {
                    this.selectedIsyeri = { KOD: data.ISYERI_KOD, AD: data.ISYERI_AD };
                }

                if (data && validValue(data.BOLUM_KOD)) {
                    this.selectedBolum = { KOD: data.BOLUM_KOD, AD: data.BOLUM_AD };
                }

                if (data && validValue(data.FABRIKA_KOD)) {
                    this.selectedFabrika = { KOD: data.FABRIKA_KOD, AD: data.FABRIKA_AD };
                }

                if (data && validValue(data.DEPO_KOD)) {
                    this.selectedAmbar = { KOD: data.DEPO_KOD, AD: data.DEPO_AD };
                }

                if (data && validValue(data.OZELKOD_KOD)) {
                    this.selectedOzelKod = { KOD: data.OZELKOD_KOD, AD: data.OZELKOD_AD };
                }


            },
            async TalepSatirSil(data) {
                this.$vs.dialog({
                    type: "confirm",
                    color: "danger",
                    title: `Satır Sil`,
                    text: "Seçili satırı silmek istediğinizden eminmisiniz.?",
                    acceptText: "Evet",
                    cancelText: "Vazgeç",
                    accept: async () => {
                        this.talepSatirlariSource.store().remove(data.ID);
                        this.talepSatirlariSource.reload();
                    }
                });
            },
            async SatirEkle() {

                this.satirTuruSecmePopupVisible = true;

            },
            async UrunEkle() {

                var satirlar = this.selectedRows;
                for (var i = 0; i < satirlar.length; i++) {
                    var or = satirlar[i];

                    this.talepSatirlariSource.store().insert({
                        KOD: or.KOD,
                        AD: or.AD,                   // <-- burası önemli
                        MIKTAR: 0,                   // <-- burası önemli
                        BIRIM: or.IUNIT,             // <-- burası önemli
                        TUR: this.satirTuru,
                        TESLIMTARIHI: new Date()
                    });
                }
                this.talepSatirlariSource.reload();
                this.selectedRows = [];
                this.satirEklePopupVisible = false;

            },
            async hizmetEkle() {
                this.satirSecimTitle = "Hizmet Seçin";
                this.satirSecimSearchTitle = "Hizmet Ara";
                this.satirTuru = "Hizmet";
                this.satirTuruSecmePopupVisible = false;

                this.urunler = new DataSource({
                    store: new ArrayStore({
                        data: null,
                        key: "ID",
                    }),
                });
                this.UrunSearchInput = "";
                this.selectedRows = [];
                this.satirEklePopupVisible = true;

            },
            async malzemeEkle() {

                this.satirSecimTitle = "Malzeme Seçin";
                this.satirSecimSearchTitle = "Malzeme Ara";
                this.satirTuru = "Malzeme";

                this.satirTuruSecmePopupVisible = false;
                this.urunler = new DataSource({
                    store: new ArrayStore({
                        data: null,
                        key: "ID",
                    }),
                });
                this.UrunSearchInput = "";
                this.selectedRows = [];
                this.satirEklePopupVisible = true;

            },
            async UrunSelectionChange(e) {
                var satirlar = e.selectedRowsData;
                for (var i = 0; i < satirlar.length; i++) {
                    var satir = this.selectedRows.filter((s) => s.ID == satirlar[i].ID);
                    if (satir.length == 0) {
                        this.selectedRows.push(satirlar[i]);
                    }
                }
            },
            GetImageUrl(imagePath) {
                const timestamp = new Date().getTime(); // Zaman damgası
                return `${imagePath}?t=${timestamp}`;
            },
            async ViewImage(image) {
                this.ImagePopupVisible = true;
                this.Image = image;
            },
            SetDefaultImage(event) {
                event.target.src = "https://link.d7ksuper.com/linkal/noimage.png"; // Varsayılan ikon yolu burada
            },
            formatDate(newDate) {
                return moment(newDate).format("YYYY/MM/DD");
            },
            addDays(date, days) {
                const result = new Date(date);
                result.setDate(result.getDate() + days);
                return result;
            },
            statusDisplay(rowData) {
                switch (rowData.STATUS) {
                    case 0:
                        return "Öneri";
                    case 1:
                    case 2:
                        return "Karşılanıyor";
                    case 3:
                        return "Karşılandı";
                    default:
                        return "";
                }
            },
            PersonelTextChange(search, loading) {
                if (search.length >= 3) {
                    loading(true);
                    search = search.toUpperCase();
                    var kriterler = {
                        metin1: search,
                        queryKey: "LogoPersonelGetir" /* personel sorgu getir sorgusu */,
                    };
                    this.$http
                        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
                        .then((res) => {
                            this.personelList = JSON.parse(res.data.data.dataJson);
                        });
                    loading(false);

                }

            },
            FabrikaTextChange(search, loading) {
                if (search.length >= 3) {
                    loading(true);
                    search = search.toUpperCase();
                    var kriterler = {
                        metin1: search,
                        queryKey: "LogoFabrikaGetir" /* fabrika sorgu getir sorgusu */,
                    };
                    this.$http
                        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
                        .then((res) => {
                            this.fabrikaList = JSON.parse(res.data.data.dataJson);
                        });
                    loading(false);

                }

            },
            AmbarTextChange(search, loading) {
                if (search.length >= 3) {
                    loading(true);
                    search = search.toUpperCase();
                    var kriterler = {
                        metin1: search,
                        queryKey: "LogoAmbarGetir" /* ambar sorgu getir sorgusu */,
                    };
                    this.$http
                        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
                        .then((res) => {
                            this.ambarList = JSON.parse(res.data.data.dataJson);
                        });
                    loading(false);

                }

            },
            OzelKodTextChange(search, loading) {
                if (search.length >= 3) {
                    loading(true);
                    search = search.toUpperCase();
                    var kriterler = {
                        metin1: search,
                        queryKey: "LogoOzelKodGetir" /* özel kod sorgu getir sorgusu */,
                    };
                    this.$http
                        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
                        .then((res) => {
                            this.ozelKodList = JSON.parse(res.data.data.dataJson);
                        });
                    loading(false);

                }
            },
            BolumTextChange(search, loading) {
                if (search.length >= 3) {
                    loading(true);
                    search = search.toUpperCase();
                    var kriterler = {
                        metin1: search,
                        queryKey: "LogoBolumGetir" /* bölüm sorgu getir sorgusu */,
                    };
                    this.$http
                        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
                        .then((res) => {
                            this.bolumList = JSON.parse(res.data.data.dataJson);
                        });
                    loading(false);

                }
            },
            IsyeriTextChange(search, loading) {
                if (search.length >= 3) {
                    loading(true);
                    search = search.toUpperCase();
                    var kriterler = {
                        metin1: search,
                        queryKey: "LogoIsyeriGetir" /* isyeri sorgu getir sorgusu */,
                    };
                    this.$http
                        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
                        .then((res) => {
                            this.isyeriList = JSON.parse(res.data.data.dataJson);
                        });
                    loading(false);

                }
            },
            async Kaydet() {

                var satirdata = this.talepSatirlariSource.store()._array;
                const newList = [];
                satirdata.forEach((or) => {
                    const reqItem = {
                        ID: or.ID,
                        KOD: or.KOD,
                        AD: or.AD,
                        ACIKLAMA: or.ACIKLAMA,
                        MIKTAR: or.MIKTAR,
                        BIRIM: or.IUNIT,
                        TUR: or.TUR == "Hizmet" ? "4" : "0",
                        TESLIMTARIHI: this.formatDate(or.TESLIMTARIHI),
                    };
                    newList.push(reqItem);
                });

                if (newList.length == 0 || newList == null) {
                    notify("Devam etmek için satır eklemesi yapınız", "error", 2000);
                    return;
                }
                if (this.talepStatus != "0") {
                    notify("Öneri dışındaki asamalarda evrak düzenlemesi yapılamaz.", "error", 2000);
                    return;
                }
                if (this.selectedPersonel == null) {
                    notify("Lütfen Personel Seçiniz", "error", 2000);
                    return;
                }
                if (this.selectedIsyeri == null) {
                    notify("Lütfen İşyeri Seçiniz", "error", 2000);
                    return;
                }
                if (this.selectedBolum == null) {
                    notify("Lütfen Bölüm Seçiniz", "error", 2000);
                    return;
                }
                if (this.selectedFabrika == null) {
                    notify("Lütfen Fabrika Seçiniz", "error", 2000);
                    return;
                }
                if (this.selectedAmbar == null) {
                    notify("Lütfen Ambar Seçiniz", "error", 2000);
                    return;
                }

                this.$vs.loading();
                var json = {
                    TALEPNO: this.talepNo,
                    STATUS: this.talepStatus,
                    PERSONEL: this.selectedPersonel,
                    ISYERI: this.selectedIsyeri,
                    BOLUM: this.selectedBolum,
                    FABRIKA: this.selectedFabrika,
                    AMBAR: this.selectedAmbar,
                    OZELKOD: this.selectedOzelKod,
                    ACIKLAMA: this.aciklama,
                    Items: newList
                };
                var jsonconvert = JSON.stringify(json);
                var request = {
                    FunctionName: "d7kRun",
                    MacroName: "D7KSUP007",
                    JsonParams: jsonconvert,
                    MacroKey: "IcMalzemeTalebiOlustur"
                };
                try {
                    await this.$http
                        .post("Com/RunMacroWithAuth", request)
                        .then(response => {
                            if (response.status == 200) {
                                if (response.data.succeeded == false) {
                                    this.$vs.loading.close();
                                    this.$vs.dialog({
                                        color: "danger",
                                        title: "Makro Hatası",
                                        text: response.data.message,
                                        acceptText: "Kapat",
                                        accept: null
                                    });
                                    return;
                                } else {
                                    this.$vs.loading.close();

                                    for (var i = 0; i < this.selectedUretilecekler.length; i++) {
                                        this.uretilecekler
                                            .store()
                                            .remove(this.selectedUretilecekler[i].ID);
                                    }
                                    this.uretilecekler.reload();

                                    notify("İşlem Başarılı..", "success", 2000);
                                }
                            } else {
                                // Api dönüş hatasına bakıcam
                                this.$vs.loading.close();
                                this.$vs.dialog({
                                    color: "danger",
                                    title: "Api Hatası",
                                    text: response.data.message,
                                    position: "top-center"
                                });
                            }
                        });
                } catch {
                    this.$vs.loading.close();
                    this.$vs.dialog({
                        color: "danger",
                        title: "Web Hatası",
                        text:
                            "Web tarafın bir sorun oluştu sistem yöneticiniz ile görüşünüz.!",
                        acceptText: "Kapat",
                        accept: null
                    });
                }

            },
        },
        mounted() {
            var kriterler = {
                queryKey: "LogoBirimlerGetir"
            };

            this.$http
                .post("v1/Dynamic/GetQueryReplaceData", kriterler)
                .then((res) => {

                    this.birimListesi = JSON.parse(res.data.data.dataJson) || [];
                });


        }
    };
</script>
<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
<style type="text/css">
.ColumnsAutomatic {
    background-color: aliceblue;
}

.ColumnsAutomatic2 {
    color: #303030;
}
</style>
<style>
#selectMethod {
    font-size: 11px;
    padding: 0px;
    margin: 0px;
}

#vsselectMethod {
    font-size: 11px;
}

#vsinputMethod {
    font-size: 14px !important;
    padding: 7px !important;
}
</style>