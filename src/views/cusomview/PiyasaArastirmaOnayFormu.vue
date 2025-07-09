<template>
    <div>
        <div class="vx-row w-full">
            <div class="vx-col w-full lg:w-4/12">
                <!-- flex + gap ile butonlar -->
                <div class="flex flex-wrap items-center gap-4">
                    <vs-radio class="w-full sm:w-48" color="success" v-model="acikkapali" vs-value="A">
                        Onay Bekleyenler
                    </vs-radio>

                    <vs-radio class="w-full sm:w-44" color="danger" v-model="acikkapali" vs-value="OK">
                        Onaylananlar
                    </vs-radio>
                </div>
            </div>

            <div class="vx-col w-full lg:w-6/12"></div>

            <div class="vx-col w-full lg:w-2/12">
                <vs-button class="w-full lg:float-right lg:ml-1 -mt-3" @click="ListeleClick">
                    LİSTELE & YENİLE
                </vs-button>
            </div>
        </div>
        <div class="vx-row w-full" style="margin-top:10px">
            <div class="vx-col w-full">
                <DxDataGrid :data-source="dataSource" :columns="columns" :word-wrap-enabled="true" :show-borders="true"
                    :show-row-lines="true" :show-column-lines="true" :row-alternation-enabled="true"
                    :allow-column-reordering="true" :allow-column-resizing="true" :column-auto-width="true"
                    :remote-operations="false" column-resizing-mode="widget" :column-min-width="50" key-expr="ID"
                    @option-changed="onOptionChanged" :selected-row-keys="selectedItemKeys"
                    @selection-changed="selectionChanged" @context-menu-preparing="onContextMenuPreparing">

                    <DxSelection mode="single" />
                    <DxStateStoring :enabled="true" type="custom" :custom-load="loadLayout" :custom-save="saveLayout" />
                    <DxPaging :page-size="10" />
                    <DxPager :show-page-size-selector="true" allowed-page-sizes="30" :show-info="true" />
                    <DxColumnFixing :enabled="true" />
                    <DxColumnChooser :enabled="true" />
                    <DxGroupPanel :visible="true" />
                    <DxHeaderFilter :visible="true" />
                    <DxFilterRow :visible="true" />
                    <DxFilterPanel :visible="true" />
                    <DxGrouping :auto-expand-all="true" />
                    <DxExport :enabled="true" :allow-export-selected-data="true" />
                    <template #template1="{ data }">
                        <div class="flex flex-wrap" style="float: left">
                            <vs-button color="warning" style="padding: 0.1rem 1rem !important;width: 80px;"
                                @click="detayGit(data)">
                                <vs-avatar style="height: 100%" icon-pack="feather" icon="icon-edit" />Detay
                            </vs-button>
                        </div>
                    </template>
                    <template #template2="{ data }">
                        <div v-if="data.data.ONAYSUNUM === 0" class="flex flex-wrap" style="float: left">
                            <vs-button color="primary" style="padding: 0.1rem 1rem !important; width: 80px;"
                                @click="onayaGonder(data)">
                                <vs-avatar style="height: 100%" icon-pack="feather" icon="icon-send" />
                                Gönder
                            </vs-button>
                        </div>

                        <!-- ONAYSUNUM ≠ 0 ise hücre boş kalsın -->
                    </template>
                </DxDataGrid>
            </div>
        </div>
        <vs-popup fullscreen class="holamundo" title="Satınalma sipariş detayları" :active.sync="popupDetay"
            style="z-index: 10 !important">
            <div class="vx-row" style="margin: auto">
                <vs-table :data="detaySatirlar" class="table-dark-inverted col-borders">
                    <template slot="thead">
                        <vs-th>#</vs-th>
                        <vs-th>Malzeme</vs-th>
                        <vs-th>Miktar</vs-th>
                        <vs-th>Son Alım</vs-th>

                        <!-- 👇 Dinamik tedarikçi başlıkları -->
                        <!-- thead – düzeltilmiş dinamik başlık -->
                        <vs-th v-for="col in tedarikciCols" :key="'th' + col.idx"
                            :style="{ width: col.width || '140px' }" class="p-0 text-center">
                            <!-- Kök div tam genişlik, dikey hizalama -->
                            <div class="flex flex-col items-center w-full px-1 py-1">
                                <!-- 1) Tedarikçi adı -->
                                <span class="font-semibold text-xs truncate w-full">
                                    {{ col.header }}
                                </span>

                                <!-- 2) Alt bar: Birim | Toplam (eşit 2 sütun) -->
                                <div class="grid grid-cols-2 w-full text-[10px] text-gray-500
             border-t mt-1 pt-1">
                                    <span class="text-center">Birim</span>
                                    <span class="text-center">Toplam</span>
                                </div>
                            </div>
                        </vs-th>

                    </template>

                    <template slot-scope="{ data }">
                        <vs-tr :key="i" v-for="(row, i) in data">
                            <vs-td>{{ i + 1 }}</vs-td>

                            <!-- Kod + Ad -->
                            <vs-td>
                                <div class="leading-tight whitespace-normal">
                                    <div class="font-semibold">{{ row.KOD }}</div>
                                    <div class="text-xs text-gray-600">{{ row.AD }}</div>
                                </div>
                            </vs-td>

                            <!-- Miktar + Birim -->
                            <vs-td class="whitespace-nowrap">
                                {{ row.SF_MIKTAR }} {{ row.SF_SF_UNIT }}
                            </vs-td>

                            <!-- Son Alım -->
                            <vs-td class="whitespace-nowrap">
                                {{ row.SONALIM_OR_FIYAT }} {{ row.SONALIM_PRICEUNIT }}
                            </vs-td>

                            <!-- 🆕 4 tedarikçi kolonu -->
                            <vs-td v-for="col in tedarikciCols" :key="'td' + col.idx" :style="{ width: col.width }"
                                class="whitespace-nowrap px-1">

                                <!-- hücre içindeki mini-grid -->
                                <div v-if="row[col.fiyatKey] != null"
                                    class="grid grid-cols-2 gap-x-1 text-right leading-tight">

                                    <!-- ① Birim fiyat: hiç renk yok -->
                                    <span>
                                        {{ row[col.fiyatKey] }} {{ row[col.pbKey] }}
                                    </span>

                                    <!-- ② Toplam: sadece burada renklendiriyoruz -->
                                    <span :style="isBest(row, col) ? {
                                        background: '#d1fadf',
                                        color: '#065f46',
                                        fontWeight: 600,
                                        padding: '0 3px',
                                        borderRadius: '3px'
                                    } : {}">
                                        {{ (row[col.fiyatKey] * row.SF_MIKTAR).toLocaleString('tr-TR', {
                                            maximumFractionDigits: 2
                                        }) }}
                                        {{ row[col.pbKey] }}
                                    </span>

                                </div>

                                <!-- fiyat yoksa tire -->
                                <span v-else class="block w-full text-center text-gray-400">—</span>
                            </vs-td>
                        </vs-tr>

                        <vs-tr class="font-semibold bg-gray-50">
                            <!-- Boş bırakmak istediğiniz hücreler -->
                            <vs-td></vs-td> <!-- # sütunu -->
                            <vs-td colspan="3" class="text-right pr-2">Dip Toplam</vs-td>

                            <!-- Her tedarikçi için toplam -->
                            <vs-td v-for="col in tedarikciCols" :key="'tot' + col.idx" :style="{
                                width: col.width,
                                /* en ucuz kolonsa mavi arka plan + koyu mavi yazı */
                                ...(cheapestDipIdx === col.idx
                                    ? { background: '#e0f2fe', color: '#0369a1', fontWeight: '600' }
                                    : {})
                            }" class="text-right px-1">
                                <template v-if="dipToplamlar[col.idx].tutar">
                                    {{ dipToplamlar[col.idx].tutar.toLocaleString('tr-TR', { maximumFractionDigits: 2 })
                                    }}
                                    {{ dipToplamlar[col.idx].pb }}
                                </template>
                                <span v-else class="block w-full text-center text-gray-400">—</span>
                            </vs-td>
                        </vs-tr>

                        <vs-tr class="bg-gray-100" v-if="selectedRow && selectedRow.ONAYSUNUM !== 0">
                            <vs-td></vs-td>
                            <vs-td colspan="3" class="text-right pr-2">Tedarikçi seçin</vs-td>

                            <!-- her tedarikçi için bir buton -->
                            <vs-td v-for="col in tedarikciCols" :key="'sel' + col.idx" :style="{ width: col.width }"
                                class="text-center">
                                <vs-button size="small" color="primary" :disabled="!col.tedarikciKodu"
                                    @click="chooseTedarikci(col.tedarikciKodu)">
                                    Seç
                                </vs-button>
                            </vs-td>
                        </vs-tr>
                    </template>
                </vs-table>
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
    DxSummary
} from "devextreme-vue/data-grid";
import satinalmatalepDetailView from "./satinalmatalepDetailView.vue";
import moment from "moment";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";

export default {
    props: ["comp"],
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
        moment,
        notify,
        DataSource,
        ArrayStore,
        satinalmatalepDetailView
    },
    data() {
        return {
            tedarikciCols: [
                { idx: 1, width: '180px', header: '', kodKey: '', fiyatKey: '', pbKey: '' },
                { idx: 2, width: '180px', header: '', kodKey: '', fiyatKey: '', pbKey: '' },
                { idx: 3, width: '180px', header: '', kodKey: '', fiyatKey: '', pbKey: '' },
                { idx: 4, width: '180px', header: '', kodKey: '', fiyatKey: '', pbKey: '' },
            ],
            dataSource: new DataSource({
                store: new ArrayStore({
                    data: null,
                    key: "ID"
                })
            }),
            selectedItemKeys: [],
            pageSizes: [50, 100, 200, 500],
            filterBuilderPopupPosition: {
                of: window,
                at: "top",
                my: "top",
                offset: { y: 10 }
            },
            acikkapali: "A",
            selectedRow: "",
            popupDetay: false,
            columns: [
                {
                    visibleIndex: 0,
                    caption: "ID",
                    dataField: "ID",
                    visible: false
                },
                {
                    visibleIndex: 0,
                    caption: "ONAY SUNUM",
                    dataField: "ONAYSUNUM",
                    visible: false
                },

                {
                    visibleIndex: 1,
                    caption: "Talep No",
                    dataField: "EVRAKNO",
                    visible: true,
                    width: "110px"
                },
                {
                    visibleIndex: 2,
                    caption: "Tarih",
                    dataField: "TARIH",
                    dataType: "date",
                    format: "dd/MM/yyyy",
                    visible: true,
                    width: "110px"
                },
                {
                    visibleIndex: 3,
                    caption: "Grup",
                    dataField: "GRUP",
                    visible: true,
                    width: "110px"
                },
                {
                    visibleIndex: 4,
                    caption: "Bölüm",
                    dataField: "CODEDBOLUM",
                    visible: true,
                    width: "150px"
                },
                {
                    visibleIndex: 5,
                    caption: "Talep Eden",
                    dataField: "CODEDKISI",
                    visible: true,
                    width: "150px"
                },

                {
                    visibleIndex: 6,
                    caption: "Not 1",
                    dataField: "NOTE0",
                    visible: true,
                    width: "130px"
                },
                {
                    visibleIndex: 7,
                    caption: "Not 2",
                    dataField: "NOTE1",
                    visible: true,
                    width: "130px"
                },
                {
                    visibleIndex: 8,
                    dataField: "ACTION_CARIKART",
                    caption: "İşlem",
                    dataType: "string",
                    visible: true,
                    fixed: true,
                    fixedPosition: "right",
                    cellTemplate: "template1",
                    width: "90px"
                },
                {
                    visibleIndex: 9,
                    dataField: "ACTION_CARIKART2",
                    caption: "İşlem",
                    dataType: "string",
                    visible: true,
                    fixed: true,
                    fixedPosition: "right",
                    cellTemplate: "template2",
                    width: "90px"
                }
            ],
            detaySatirlar: [],
            sonAlimlar: [],
            sonTeklifler: [],
            detayId: [],
            inputOnay: "",
            inputRed: "",
            activePromptRed: false,
            activePromptOnay: false,
            evrakStatu: ""
        };
    },
    created() {
        this.ListeleClick();
    },
    computed: {
        dipToplamlar() {
            // { 1: { tutar: 0, pb: '' }, 2: … }
            const sums = {}
            this.tedarikciCols.forEach(c => {
                sums[c.idx] = { tutar: 0, pb: '' }
            })

            this.detaySatirlar.forEach(row => {
                this.tedarikciCols.forEach(c => {
                    const birim = row[c.fiyatKey]
                    if (birim != null) {
                        sums[c.idx].tutar += birim * row.SF_MIKTAR
                        // para birimini ilk gördüğümüzde kaydet
                        if (!sums[c.idx].pb) sums[c.idx].pb = row[c.pbKey]
                    }
                })
            })
            return sums      // örn. {1:{tutar:4250,pb:'TL'}, 2:{tutar:4750,pb:'TL'}, …}
        },
        cheapestDipIdx() {
            // dipToplamlar içinden en küçük tutarın idx’ini seç
            let min = Infinity
            let best = null          // örn. 2  => TEDARIKCI2 kolonu
            this.tedarikciCols.forEach(c => {
                const t = this.dipToplamlar[c.idx].tutar
                if (t && t < min) { min = t; best = c.idx }
            })
            return best               // null => hepsi boş
        }


    },
    methods: {
        async chooseTedarikci(kod) {
            if (!kod) return

            var userData = JSON.parse(localStorage.getItem("UserData"));
            console.log(userData.email);


            this.$vs.loading();
            var jsonmodel = {
                EVRAKNO: this.selectedRow.EVRAKNO,
                KOD: kod,
                USERMAIL: userData.email,
            };
            var jsonconvert = JSON.stringify(jsonmodel);

            var request = {
                FunctionName: "d7kRun",
                MacroName: "D7KSUP007",
                JsonParams: jsonconvert,
                MacroKey: "STOK47_OnayUpdate",
            };

            await this.$http
                .post("Com/RunMacroWithAuth", request)
                .then((response0) => {
                    var response = JSON.parse(response0.data.data);
                    if (response.result == true) {
                        this.$vs.notify({
                            title: "Başarılı",
                            text: "İşlem Başarılı.",
                            color: "success",
                            position: "top-center",
                        });
                        this.popupDetay = false;
                        this.ListeleClick();
                        this.$vs.loading.close();
                    } else {
                        this.$vs.loading.close();
                        this.$vs.notify({
                            title: "Hata",
                            text:
                                "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" + response.message,
                            color: "danger",
                            position: "top-center",
                        });

                        return;
                    }
                })
                .catch((response) => {
                    this.$vs.loading.close();
                    this.$vs.notify({
                        title: "Hata",
                        text: "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
                        color: "danger",
                        position: "top-center",
                    });
                });


        },
        isBest(row, col) {
            let min = Infinity, minIdx = null
            this.tedarikciCols.forEach(c => {
                const birim = parseFloat(row[c.fiyatKey])
                if (!isNaN(birim)) {
                    const tot = birim * row.SF_MIKTAR
                    if (tot < min) { min = tot; minIdx = c.idx }
                }
            })
            return minIdx === col.idx
        },
        prepareTedarikciHeaders() {
            for (const col of this.tedarikciCols) {
                const base = `TEDARIKCI${col.idx}_TEKLIF_`
                const adiKey = base + 'TEDARIKCIADI'
                const kodKey = base + 'TEDARIKCIKODU'
                const fiyatKey = base + 'FIYAT'
                const pbKey = base + 'PARABIRIMI'

                const firstRow = this.detaySatirlar.find(
                    r => r[adiKey] && r[adiKey].trim()
                )

                this.$set(col, 'header', firstRow ? firstRow[adiKey] : `Tedarikçi ${col.idx}`)
                this.$set(col, 'tedarikciKodu', firstRow ? firstRow[kodKey] : null)
                this.$set(col, 'kodKey', kodKey)
                this.$set(col, 'fiyatKey', fiyatKey)
                this.$set(col, 'pbKey', pbKey)
            }
        },
        selectionChanged(e) { this.selectedItemKeys = e.selectedRowKeys; },
        onContextMenuPreparing(e) {
            // örnek: sağ tıklamada “Kopyala Talep No” seçeneği ekleyelim
            if (e.row && e.row.rowType === "data") {
                e.items = e.items || [];
                e.items.push({
                    text: "Talep No'yu Kopyala",
                    onItemClick: () => navigator.clipboard.writeText(e.row.data.EVRAKNO)
                });
            }
        },
        async onOptionChanged(e) {
            const keysToTrack = [
                "columns", "grouping", "sorting", "paging", "filterValue",
                "columnChooser", "columnFixing"
            ];

            if (keysToTrack.includes(e.name)) {
                // DevExtreme grid objesine erişip state al:
                const grid = e.component;
                const state = grid.state();
                await this.saveLayout(state);
            }
        },
        async saveLayout(state) {
            const json = JSON.stringify(state);
            var user = JSON.parse(localStorage.getItem("UserData"));

            const request = {
                userId: user.id,
                componentKey: this.comp.key,
                settingText: json
            };

            await this.$http.post("v1/UserSetting/AddSettingByComponent", request);
        },
        async loadLayout() {
            console.log("cagri1")
            const response = await this.$http.get(
                `v1/UserSetting/GetSettingByComponentKey?componentKey=${this.comp.key}`
            );

            const json = response.data.data.settingText;
            if (!json) return null;

            const parsedState = JSON.parse(json);
            return parsedState;
        },

        formatDate(newDate) {
            return moment(newDate).format("DD/MM/YYYY");
        },
        async ListeleClick() {
            this.$vs.loading();
            this.dataSource = new DataSource({
                store: new ArrayStore({
                    data: null,
                    key: "ID"
                })
            });

            this.kriterler1 = {
                metin1: this.acikkapali,
                queryKey: "STOK47_EvraklariGetir"
            };
            await this.$http
                .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
                .then(response => {
                    if (response.status == 200) {

                        var satirlar = JSON.parse(response.data.data.dataJson);

                        satirlar.forEach(or => {
                            this.dataSource
                                .store()
                                .insert(or)
                                .then(() => this.dataSource.reload());
                        });
                    }
                })
                .catch(error => {
                    this.$vs.loading.close();
                    this.$vs.notify({
                        title: "Hata",
                        text: error.response.data.Message,
                        color: "red",
                        position: "top-center"
                    });
                });

            this.$vs.loading.close();
        },



        async onayaGonder(data) {
            this.selectedRow = data.data;

            this.$vs.dialog({
                type: 'confirm',
                color: 'primary',
                title: 'Onaya Gönder',
                text: `Bu talebi onaya göndermek istediğinize emin misiniz?\nTalep No: ${this.selectedRow.EVRAKNO}`,
                acceptText: 'Evet, Gönder',
                cancelText: 'Vazgeç',
                accept: async () => {
                    console.log("girdi");
                    this.$vs.loading();

                    const jsonmodel = {
                        EVRAKNO: this.selectedRow.EVRAKNO,
                    };
                    const jsonconvert = JSON.stringify(jsonmodel);

                    const request = {
                        FunctionName: "d7kRun",
                        MacroName: "D7KSUP007",
                        JsonParams: jsonconvert,
                        MacroKey: "STOK47_OnayGonderUpdate",
                    };

                    try {
                        const response0 = await this.$http.post("Com/RunMacroWithAuth", request);
                        const response = JSON.parse(response0.data.data);

                        if (response.result === true) {
                            this.$vs.notify({
                                title: "Başarılı",
                                text: "İşlem Başarılı.",
                                color: "success",
                                position: "top-center",
                            });
                            this.ListeleClick();
                        } else {
                            this.$vs.notify({
                                title: "Hata",
                                text: "İşlem Hatalı: " + response.message,
                                color: "danger",
                                position: "top-center",
                            });
                        }
                    } catch (err) {
                        this.$vs.notify({
                            title: "Hata",
                            text: "Sunucu hatası: " + err.message,
                            color: "danger",
                            position: "top-center",
                        });
                    }

                    this.$vs.loading.close();
                }
            });
        },

        async detayGit(data) {

            this.popupDetay = true;

            //this.tedarikciCols.forEach(c => Object.assign(c, { header: '', kodKey: '', fiyatKey: '', pbKey: '' }))

            this.selectedRow = data.data;

            this.$vs.loading();

            this.kriterler1 = {
                metin1: this.selectedRow.EVRAKNO,
                queryKey: "STOK47_SatirlariGetir"
            };
            await this.$http
                .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
                .then(response => {
                    if (response.status == 200) {
                        this.detaySatirlar = JSON.parse(response.data.data.dataJson);

                    }
                })
                .catch(error => {
                    this.$vs.loading.close();
                    this.$vs.notify({
                        title: "Hata",
                        text: error.response.data.Message,
                        color: "red",
                        position: "top-center"
                    });
                });

            this.$vs.loading.close();

            await this.$nextTick();   // grid veriyi işlesin
            this.prepareTedarikciHeaders();



            // var sonUcAlimParametresi = this.selectedRow.EVRAKNO;
            // var sonUcTeklifParametresi = this.selectedRow.EVRAKNO;

            // this.kriterler1 = {
            //     metin1: sonUcAlimParametresi,
            //     queryKey: "STOK47_Son3AlimGetir"
            // };
            // var ucAlimResponse = await this.$http.post(
            //     "v1/Dynamic/GetQueryReplaceData",
            //     this.kriterler1
            // );

            // this.kriterler1 = {
            //     metin1: sonUcTeklifParametresi,
            //     queryKey: "STOK47_TeklifGetir"
            // };
            // var ucTeklifResponse = await this.$http.post(
            //     "v1/Dynamic/GetQueryReplaceData",
            //     this.kriterler1
            // );

            // this.sonAlimlar = JSON.parse(ucAlimResponse.data.data.dataJson);
            // this.sonTeklifler = JSON.parse(ucTeklifResponse.data.data.dataJson);



        },

    }
};
</script>

<style scoped>
/* ▼ Vue 2 (vue-loader) */
::v-deep .col-borders .vs-table--thead th,
::v-deep .col-borders .vs-table--tbody td {
    border-right: 1px solid rgba(17, 17, 17, 0.15);
    /* çizginin rengi */
}

::v-deep .col-borders .vs-table--thead th:last-child,
::v-deep .col-borders .vs-table--tbody td:last-child {
    border-right: none;
    /* son sütunda çizgi yok */
}
</style>