<template>
    <div style="margin-top:15px">

        <div class="vx-row mb-3 ">
            <div class="vx-col w-full lg:w-8/12">
                <div class="vx-row items-end">

                    <div class="vx-col w-full lg:w-4/12">
                        <div class="field-label">Talep No</div>
                        <vs-input disabled class="w-full" style="width:100% !important" v-model="talepNo" />
                    </div>

                    <div class="vx-col w-full lg:w-4/12 ">
                        <div class="field-label text-danger">Talep Eden Bölüm</div>
                        <vx-input-group prependClasses="border border-solid border-grey border-r-0" class="w-full">
                            <template slot="prepend">
                                <div class="prepend-text">
                                    <a href="#" @click="
                                        popupAc(
                                            'Talep Edilen Bölümler',
                                            'GECOUST',
                                            'DEPT',
                                            talepEdenBolum
                                        )
                                        " class="flex items-center text-sm">
                                        <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                                    </a>
                                </div>
                            </template>
                            <v-select :getOptionLabel="(talepEdenBolumList) => talepEdenBolumList.AD"
                                :options="talepEdenBolumList" v-model="selectedBolum" autocomplete
                                class="selectExample w-full" width="100%" @search="TalepEdenBolumTextChange">
                                <template slot="no-options">bölüm ara..</template>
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
                                <v-select-item v-for="(item, index) in talepEdenPersonelList" :key="index"
                                    :value="item.KOD" :text="item.AD" />
                            </v-select>
                        </vx-input-group>
                    </div>

                    <div class="vx-col w-full lg:w-4/12">
                        <div class="field-label text-danger">Talep Eden Personel</div>
                        <vx-input-group prependClasses="border border-solid border-grey border-r-0" class="w-full">
                            <template slot="prepend">
                                <div class="prepend-text">
                                    <a href="#" @click="
                                        popupAc(
                                            'Talep Edilen Bölümler',
                                            'GECOUST',
                                            'DEPT',
                                            talepEdenBolum
                                        )
                                        " class="flex items-center text-sm">
                                        <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                                    </a>
                                </div>
                            </template>
                            <v-select :getOptionLabel="(talepEdenPersonelList) => talepEdenPersonelList.AD"
                                :options="talepEdenPersonelList" v-model="selectedPersonel" autocomplete
                                class="selectExample w-full" width="100%" @search="PersonelTextChange">
                                <template slot="no-options">Personel ara..</template>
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
                                <v-select-item v-for="(item, index) in talepEdenPersonelList" :key="index"
                                    :value="item.KOD" :text="item.AD" />
                            </v-select>
                        </vx-input-group>
                    </div>

                    <div class="vx-col w-full mt-2">
                        <div class="field-label">Açıklama</div>
                        <vs-input class="w-full" style="width:100% !important" v-model="aciklama" />
                    </div>

                </div>
            </div>

            <div class="vx-col w-full lg:w-4/12 flex flex-col justify-end mt-4 lg:mt-0">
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

                    <DxColumn data-field="KOD" :width="160" caption="Stok Kodu" :visible="true"
                        :allow-editing="false" />

                    <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false" />
                    <DxColumn :width="120" data-field="MIKTAR" caption="Miktar" alignment="right" format="#,##0.###"
                        data-type="number" cssClass="ColumnsAutomatic" />
                    <DxColumn :width="160" data-field="BIRIM" caption="Birim" :allow-editing="false" />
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

        <vs-popup style="z-index: 5 !important" class="holamundo" title="Talepler"
            :active.sync="taleplerimiGoruntulePopupVisible">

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

                        <DxColumn :width="160" data-field="DEPO_KOD" caption="Depo Kod" :allow-editing="false" />
                        <DxColumn :width="160" data-field="STATUS" caption="Durum" :allow-editing="false" />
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

        <vs-popup style="z-index: 10 !important" class="holamundo" title="Stok Kartı Seç"
            :active.sync="satirEklePopupVisible">

            <div class="vx-col mt-3">
                <div class="field-label mb-1">Ürün Ara</div>

                <div class="vx-row ">
                    <div class="vx-col w-full lg:w-8/12">
                        <vs-input class="w-full" v-model="UrunSearchInput" placeholder="Ürün ara..." />
                    </div>

                    <div class="vx-col w-full lg:w-4/12 mt-4 lg:mt-0">
                        <vs-button color="success" icon-pack="feather" class="w-full" style="height: 44px;"
                            @click="UrunEkle">
                            Seçilen Ürünleri Ekle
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

        <vs-popup style="z-index: 15 !important" class="holamundo" title="Ürün Resmi" height="auto"
            :active.sync="ImagePopupVisible">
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
                talepEdenBolumList: [],
                talepEdenPersonelList: [],
                selectedBolum: null,
                selectedPersonel: null,
                talepNo: "",
                aciklama: "",

                taleplerimiGoruntulePopupVisible: false,
                satirEklePopupVisible: false,
                ImagePopupVisible: false,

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
                if (newVal.length > 3) {
                    this.urunler = new DataSource({
                        store: new ArrayStore({
                            data: null,
                            key: "ID",
                        }),
                    });
                    this.$vs.loading();
                    this.kriterler1 = {
                        metin1: newVal,
                        queryKey: "UrunkodAdSource",
                    };
                    this.$http
                        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
                        .then((res) => {
                            this.$vs.loading.close();
                            var satirlar = JSON.parse(res.data.data.dataJson);
                            var list = [];
                            for (var i = 0; i < satirlar.length; i++) {
                                var satir = {
                                    ID: i,
                                    KDV: satirlar[i].KDV || 0,
                                    KOD: satirlar[i].KOD,
                                    PICTURE: satirlar[i].PICTURE,
                                    KOD2: satirlar[i].KOD2,
                                    AD: satirlar[i].AD,
                                    AD2: satirlar[i].AD2,
                                    SON_KUL: satirlar[i].SON_KUL,
                                    IUNIT: satirlar[i].IUNIT,
                                    GK_1_AD: satirlar[i].GK_1_AD,
                                    GK_2_AD: satirlar[i].GK_2_AD,
                                    GK_3_AD: satirlar[i].GK_3_AD,
                                    GK_4_AD: satirlar[i].GK_4_AD,
                                    GK_5_AD: satirlar[i].GK_5_AD,
                                    ORT_GUN: satirlar[i].ORT_GUN,
                                };
                                list.push(satir);
                            }

                            this.urunler = new DataSource({
                                store: new ArrayStore({
                                    data: list,
                                }),
                            });
                        });
                }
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
                this.selectedBolum = null;
                this.selectedPersonel = null;
                this.seciliTalep = null;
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
                console.log(data);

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
                        this.taleplerimiGoruntulePopupVisible = false;

                    });
                this.talepNo = data.FICHENO;
                this.aciklama = data.ACIKLAMA;
                this.selectedBolum = new Object({
                    KOD: data.BOLUM_KOD,
                    AD: data.BOLUM_AD
                });
                this.selectedPersonel = new Object({
                    KOD: data.OLUSTURAN_KOD,
                    AD: data.OLUSTURAN_AD
                });
            },
            async TalepSatirSil(data) {
                console.log(data.ID);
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
            async UrunEkle() {
                var satirlar = this.selectedRows;
                for (var i = 0; i < satirlar.length; i++) {
                    var or = satirlar[i];
                    // console.log(or);
                    if (or.ORT_GUN == 0) {
                        or.ORT_GUN = 3;
                    }

                    const newDate = this.addDays(new Date(), or.ORT_GUN);
                    this.today = newDate;
                    this.talepSatirlariSource.store().insert({
                        KOD: or.KOD,
                        AD: or.AD,                   // <-- burası önemli
                        MIKTAR: 0,                   // <-- burası önemli
                        BIRIM: or.IUNIT,             // <-- burası önemli
                        ORT_GUN: or.ORT_GUN,
                        RTALEPEDILENTESTARIH: this.formatDate(newDate),
                    });
                }
                this.talepSatirlariSource.reload();
                this.selectedRows = [];
                this.satirEklePopupVisible = false;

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
            PersonelTextChange(search, loading) {
                if (search.length >= 4) {
                    loading(true);
                    search = search.toUpperCase();
                    var kriterler = {
                        metin1: search,
                        queryKey: "LogoPersonelGetir" /* personel sorgu getir sorgusu */,
                    };
                    this.$http
                        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
                        .then((res) => {
                            this.talepEdenPersonelList = JSON.parse(res.data.data.dataJson);
                        });
                    loading(false);

                }

            },
            TalepEdenBolumTextChange(search, loading) {
                if (search.length >= 4) {
                    loading(true);
                    search = search.toUpperCase();
                    var kriterler = {
                        metin1: search,
                        queryKey: "LogoTalepEdenBolumGetir" /* personel sorgu getir sorgusu */,
                    };
                    this.$http
                        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
                        .then((res) => {
                            this.talepEdenBolumList = JSON.parse(res.data.data.dataJson);
                        });
                    loading(false);

                }

            },
        },
        async Kaydet() {

        },
        mounted() {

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