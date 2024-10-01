<template lang="html">
    <div id="data-list-list-view">
        <vs-table multiple2 v-model="selected" :data="filteredCustomers" ref="table" pagination
            :max-items="itemsPerPage">
            <div slot="header" class="flex flex-wrap-reverse items-center flex-grow justify-between">
                <div class="vx-row mb-4 w-full">
                    <div class="vx-col lg:w-2/12">
                        <vs-select autocomplete class="selectExample" label="Müşteri Temsilcisi" width="100%"
                            v-model="temsilci">
                            <vs-select-item value=" " text="Seçiniz" />
                            <vs-select-item :key="index" :value="item.KOD" :text="item.AD"
                                v-for="(item, index) in agents" />
                        </vs-select>
                    </div>

                    <div class="vx-col lg:w-2/12">
                        <vs-select autocomplete class="selectExample w-full" label="Ülkeler" v-model="ulke">
                            <vs-select-item value=" " text="Seçiniz" />
                            <vs-select-item :key="index" :value="country.KOD" :text="country.AD"
                                v-for="(country, index) in countries" />
                        </vs-select>
                    </div>

                    <div class="vx-col lg:w-2/12">
                        <vs-select autocomplete class="selectExample" label="Müşteri Durumu" width="100%"
                            v-model="durum">
                            <vs-select-item value=" " text="Seçiniz" />
                            <vs-select-item :key="index" :value="item.KOD" :text="item.AD"
                                v-for="(item, index) in musteriDurumlari" />
                        </vs-select>
                    </div>

                    <div class="vx-col lg:w-2/12">
                        <div>Öncelik</div>
                        <v-select :clearable="false" :options="musteriOncelikleri" v-validate="'required'" name="KOD"
                            value=" " :filterable="true" class="w-full" label="AD" v-model="oncelik">
                            <template slot="selected-option" slot-scope="option">
                                <span class="w-3 h-3 rounded-full mr-2"
                                    :style="{ display: 'inline-block', backgroundColor: oncelikRenkler(option.KOD) }"></span>
                                {{ option.AD }}
                            </template>
                            <template v-slot:option="option">
                                <span class="w-3 h-3 rounded-full mr-2"
                                    :style="{ display: 'inline-block', backgroundColor: oncelikRenkler(option.KOD) }"></span>
                                {{ option.AD }}
                            </template>
                        </v-select>
                    </div>

                    <div class="vx-col lg:w-4/12 pt-5 text-right flex justify-end">
                        <div>
                            <vs-button class="mr-4" @click="listeleHandle">
                                Listele
                            </vs-button>
                        </div>
                        <div>
                            <vs-input v-model="searchQuery" placeholder="Arama..." class="text-left w-full" />
                        </div>
                    </div>
                </div>
            </div>
            <template slot="thead">
                <vs-th>
                    <span @click="sorting == 2 ? sorting = 22 : sorting = 2">
                        Müşteri Adı
                    </span>
                </vs-th>
                <vs-th>
                    <span @click="sorting == 1 ? sorting = 11 : sorting = 1">
                        Müşteri Temsilcisi
                    </span>
                </vs-th>
                <vs-th>
                    <span @click="sorting == 3 ? sorting = 33 : sorting = 3">
                        Öncelik
                    </span>
                </vs-th>
                <vs-th>
                    <span @click="sorting == 5 ? sorting = 55 : sorting = 5">
                        Durumu
                    </span>
                </vs-th>
                <vs-th>
                    Ülke
                </vs-th>
                <vs-th>
                    Rakip
                </vs-th>
            </template>
            <template slot-scope="{data}">
                <vs-tr :data="tr" :key="indextr" v-for="(tr, indextr) in data">
                    <vs-td :data="tr.DURUM" class="asd w-[100px]">
                        {{ tr.AD }}
                    </vs-td>
                    <vs-td>
                        <div @click.stop @mousedown.stop>
                            <v-select :options="agents" v-validate="'required'" :filterable="true" style="width: 10rem"
                                v-model="tr.TEMSILCI_AD" :clearable="false"
                                @input="updateStatus(tr.KOD, $event.KOD, 'MusteriAnalizTemsilciAta')">
                                <template slot="selected-option" slot-scope="option">{{ option.AD ? option.AD : tr.TEMSILCI_AD }}</template>
                                <template v-slot:option="option">
                                    {{ option.AD }}
                                </template>
                            </v-select>
                        </div>
                    </vs-td>
                    <vs-td>
                        <div @click.stop @mousedown.stop>
                            <toggle-input @input-hidden="handleInputHide">
                                <template v-slot:text>{{ tr.ONCELIK_AD }}</template>
                                <template v-slot:input>
                                    <v-select :options="musteriOncelikleri" v-validate="'required'" :filterable="true" label="dcs"
                                        style="width: 10rem;" :clearable="false" v-model="tr.ONCELIK"
                                        @input="updateStatus(tr.KOD, $event.KOD, 'MusteriAnalizOncelikAta')">
                                        <template slot="selected-option" slot-scope="option">
                                            <span class="w-3 h-3 rounded-full mr-2"
                                                :style="{ display: 'inline-block', backgroundColor: oncelikRenkler(tr.ONCELIK) }"></span>
                                                {{ option.AD ? option.AD : tr.ONCELIK_AD }}
                                        </template>
                                        <template v-slot:option="option">
                                            <span class="w-3 h-3 rounded-full mr-2"
                                                :style="{ display: 'inline-block', backgroundColor: oncelikRenkler(option.KOD) }"></span>
                                            {{ option.AD }}
                                        </template>
                                    </v-select>
                                </template>
                            </toggle-input>
                        </div>
                    </vs-td>
                    <vs-td>
                        <div @click.stop @mousedown.stop>
                            <v-select :options="musteriDurumlari" v-validate="'required'" :filterable="true"
                                style="width: 15rem" :clearable="false" v-model="tr.DURUM_AD"
                                @input="updateStatus(tr.KOD, $event.KOD, 'MusteriAnalizDurumAta')">
                                <template slot="selected-option" slot-scope="option">{{ option.AD ? option.AD : tr.DURUM_AD }}</template>
                                <template v-slot:option="option">
                                    {{ option.AD }}
                                </template>
                            </v-select>
                        </div>
                    </vs-td>
                    <vs-td>
                        <div @click.stop @mousedown.stop>
                            <v-select :options="countries" v-validate="'required'" :filterable="true"
                                style="width: 15rem" :clearable="false" v-model="tr.ULKE_AD"
                                @input="updateStatus(tr.KOD, $event.KOD, 'MusteriAnalizUlkeAta')">
                                <template slot="selected-option" slot-scope="option">{{ option.AD ? option.AD : tr.ULKE_AD }}</template>
                                <template v-slot:option="option">
                                    {{ option.AD }}
                                </template>
                            </v-select>
                        </div>
                    </vs-td>
                    <vs-td>
                        <div @click.stop @mousedown.stop>
                            <v-select :options="rakipler" v-validate="'required'" :filterable="true"
                                style="width: 15rem" :clearable="false" v-model="tr.RAKIP_AD"
                                @input="updateStatus(tr.KOD, $event.KOD, 'MusteriAnalizRakipAta')">
                                <template slot="selected-option" slot-scope="option">{{ option.AD ? option.AD : tr.RAKIP_AD }}</template>
                                <template v-slot:option="option">
                                    {{ option.AD }}
                                </template>
                            </v-select>
                        </div>
                    </vs-td>

                    <!-- row detail -->
                    <template slot="expand" style="justify-content: start;">
                        <div class="w-full">
                            <div class="grid lg:grid-cols-12 gap-4">
                                <div class="col-span-6 gap-4">
                                    <div class="grid lg:grid-cols-2 gap-4">
                                        <div>
                                            <p class="vs-select--label">Müşteri Hakkında Genel Bilgi</p>
                                            <vs-textarea  class="w-full" />
                                        </div>
                                        <div>
                                            <p class="vs-select--label">Müşteri ile Son Durumunuz</p>
                                            <vs-textarea  class="w-full" />
                                        </div>
                                        <div>
                                            <p class="vs-select--label">Yillık Alım Hacmi</p>
                                            <div class="grid grid-cols-3 gap-4">
                                                <vs-input v-model="tr.ALIMHACMI" class="w-full col-span-2" />
                                                <vs-select autocomplete class="w-full col-span-1" v-model="tr.DEFAULTKUR">
                                                    <vs-select-item value="USD" text="USD" />
                                                    <vs-select-item value="EUR" text="EUR" />
                                                </vs-select>
                                            </div>
                                        </div>
                                        <div>
                                            <p class="vs-select--label">Açık Sipariş Tutarı</p>
                                            <div class="grid grid-cols-3 gap-4">
                                                <vs-input v-model="tr.ALIMHACMI" disabled class="w-full col-span-2" />
                                                <vs-select autocomplete class="w-full col-span-1" disabled v-model="tr.DEFAULTKUR">
                                                    <vs-select-item value="USD" text="USD" />
                                                    <vs-select-item value="EUR" text="EUR" />
                                                </vs-select>
                                            </div>
                                        </div>
                                        <div>
                                            <p class="vs-select--label">&nbsp;</p>
                                            <vs-button class="mr-4" color="success">
                                                Kaydet
                                            </vs-button>
                                        </div>
                                        <div>
                                            <p class="vs-select--label">Borç Bakiyesi</p>
                                            <div class="grid grid-cols-3 gap-4">
                                                <vs-input v-model="tr.ALIMHACMI" disabled class="w-full col-span-2" />
                                                <vs-select autocomplete class="w-full col-span-1" disabled v-model="tr.DEFAULTKUR">
                                                    <vs-select-item value="USD" text="USD" />
                                                    <vs-select-item value="EUR" text="EUR" />
                                                </vs-select>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="lg:pl-10">
                                    <VueApexCharts width="500" type="bar" :options="chart.options" :series="chart.series"></VueApexCharts>
                                </div>
                            </div>
                        </div>
                    </template>
                    <!-- row detail -->
                </vs-tr>
            </template>
        </vs-table>
        <div style="transform: translateY(-2.5rem);">
            <vs-dropdown vs-trigger-click class="cursor-pointer mb-4 mr-4 items-per-page-handler">
                <div
                    class="p-4 border border-solid d-theme-border-grey-light rounded-full d-theme-dark-bg cursor-pointer flex items-center justify-between font-medium">
                    <span class="mr-2">{{ currentPage * itemsPerPage - (itemsPerPage - 1) }} -
                        {{
                            customers.length - currentPage * itemsPerPage > 0
                                ? currentPage * itemsPerPage
                                : customers.length
                        }}
                        of {{ queriedItems }}</span>
                    <feather-icon icon="ChevronDownIcon" svgClasses="h-4 w-4" />
                </div>
                <vs-dropdown-menu>
                    <vs-dropdown-item @click="itemsPerPage = 4">
                        <span>4</span>
                    </vs-dropdown-item>
                    <vs-dropdown-item @click="itemsPerPage = 10">
                        <span>10</span>
                    </vs-dropdown-item>
                    <vs-dropdown-item @click="itemsPerPage = 15">
                        <span>15</span>
                    </vs-dropdown-item>
                    <vs-dropdown-item @click="itemsPerPage = 20">
                        <span>20</span>
                    </vs-dropdown-item>
                </vs-dropdown-menu>
            </vs-dropdown>
        </div>
    </div>
</template>

<script>
/* eslint-enable vue/no-multiple-template-root */
import { mapGetters } from "vuex";
import notify from "devextreme/ui/notify";
import vSelect from "vue-select";
import VueApexCharts from 'vue-apexcharts'
import ToggleInput from '@/components/ToggleInput'

export default {
    components: {
        "v-select": vSelect,
        ToggleInput,
        VueApexCharts,
         
    },
    data: () => ({
        selected: [],
        countries: [],
        customers: [],
        rakipler: [],
        agents: [],
        musteriDurumlari: [],
        musteriOncelikleri: [{ AD: 'Seçiniz', KOD: ' ' }],
        itemsPerPage: 10,
        isMounted: false,
        searchQuery: '',
        ulke: ' ',
        temsilci: ' ',
        durum: ' ',
        oncelik: ' ',
        chart: {
            options: {
                chart: {
                    id: 'vuechart-example'
                },
                xaxis: {
                    categories: [2022, 2023, 2024]
                }
            },
            series: [{
                name: 'series-1',
                data: [1260, 2170, 3391]
            }]
        }
    }),
    computed: {
        currentPage() {
            if (this.isMounted) {
                return this.$refs.table.currentx;
            }
            return 0;
        },
        filteredCustomers() {
            console.log(1)
            const searchLowerCase = this.searchQuery ? this.searchQuery.toLowerCase() : '';

            if (searchLowerCase) {
                return this.customers.filter((customer) => {
                    return (
                        customer.AD.toLowerCase().includes(searchLowerCase)
                    );
                });
            }

            return this.customers;
        },
        queriedItems() {
            return this.$refs.table
                ? this.$refs.table.queriedResults.length
                : this.customers.length;
        },
        isChecked() {
            return (checked) => (checked ? true : false);
        },
    },
    methods: {
        handleInputHide() {
            console.log(1)
            this.isViewInput = false
        },
        oncelikRenkler(value) {

            if (typeof value === 'object') {
                value = value.KOD
            }

            switch (value) {
                case "1":
                    return '#ff8282'
                    break;
                case "2":
                    return 'orange'
                    break;
                case "3":
                    return '#d6d931'
                    break;
                case "4":
                    return '#a4e96f'
                    break;
                case "5":
                    return '#bfbfbf'
                    break;

                default:
                    break;
            }
        },
        updateStatus(rowID, value, queryKey) {
            /* this.$http
                .post("v1/Dynamic/GetQueryReplaceData", {
                    'metin1': rowID,
                    'metin2': value,
                    queryKey
                })
                .then(response => {
                    this.$vs.loading.close();
                    if (response.status == 200) {
                        this.$vs.notify({
                            title: "Başarılı",
                            text: "İşlem Başarılı.",
                            color: "success",
                            position: "top-center"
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
                }); */
                this.$emit('hide-input');
        },
        async listele() {
            this.kriterler1 = {
                'metin1': this.temsilci,
                'metin2': this.ulke,
                'metin3': this.durum,
                'metin4': this.oncelik.KOD,
                queryKey: "MusteriAnalizMusterileriGetir"
            };
            await this.$http
                .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
                .then(response => {
                    this.$vs.loading.close();
                    if (response.status == 200) {
                        this.$vs.notify({
                            title: "Başarılı",
                            text: "İşlem Başarılı.",
                            color: "success",
                            position: "top-center"
                        });
                        var satirlar = JSON.parse(response.data.data.dataJson);
                        this.customers = satirlar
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
        },
        handleCheckboxChange(event, tr) {
            event.stopPropagation();
            this.$store.dispatch(
                "musteriYonetimiStore/updateDefaultAgent",
                tr.d7K_ID
            );
        },
        async getAllAgents() {
            if (!this.agents.length) {
                var response = await this.$http.post(
                    "v1/Dynamic/GetQueryReplaceData",
                    {
                        metin1: "GECOUST",
                        metin2: "CARSK",
                        queryKey: "DinamikGrupDataGetir",
                    }
                );

                if (response !== null) {
                    this.agents = JSON.parse(response.data.data.dataJson);
                }
            }
        },
        async getCountries() {
            if (!this.countries.length) {
                var response = await this.$http.post(
                    "v1/Dynamic/GetQueryReplaceData",
                    {
                        metin1: "GECOUST",
                        metin2: "CARBK",
                        queryKey: "DinamikGrupDataGetir",
                    }
                );

                if (response !== null) {
                    this.countries = JSON.parse(response.data.data.dataJson);
                }
            }
        },
        async musteriDurumlariListe() {
            if (!this.musteriDurumlari.length) {
                var response = await this.$http.post(
                    "v1/Dynamic/GetQueryReplaceData",
                    {
                        metin1: "GECOUST",
                        metin2: "CARGK1",
                        queryKey: "DinamikGrupDataGetir",
                    }
                );

                if (response !== null) {
                    this.musteriDurumlari = JSON.parse(response.data.data.dataJson);
                }
            }
        },
        async rakiplerListe() {
            if (!this.musteriDurumlari.length) {
                var response = await this.$http.post(
                    "v1/Dynamic/GetQueryReplaceData",
                    {
                        metin1: "GECOUST",
                        metin2: "CARGK3",
                        queryKey: "DinamikGrupDataGetir",
                    }
                );

                if (response !== null) {
                    this.rakipler = JSON.parse(response.data.data.dataJson);
                }
            }
        },
        async musteriOncelikleriListe() {
            if (!this.musteriDurumlari.length) {
                var response = await this.$http.post(
                    "v1/Dynamic/GetQueryReplaceData",
                    {
                        metin1: "GECOUST",
                        metin2: "CARGK2",
                        queryKey: "DinamikGrupDataGetir",
                    }
                );

                if (response !== null) {
                    this.musteriOncelikleri = [...this.musteriOncelikleri, ...JSON.parse(response.data.data.dataJson)]
                }
            }
        },
        listeleHandle() {
            this.listele();
        }
    },
    mounted() {
        this.isMounted = true;
        this.getCountries();
        this.musteriDurumlariListe();
        this.musteriOncelikleriListe();
        this.getAllAgents();
        this.rakiplerListe();
    },
};
</script>
<style lang="scss">
.vs__dropdown-menu {
    z-index:10030 !important;
}

.vs__dropdown-toggle {
    overflow: hidden;
}

#data-list-list-view {

    .vs-table-primary.is-selected {
        transform: none !important
    }

    .vs-con-table {

        /*
        Below media-queries is fix for responsiveness of action buttons
        Note: If you change action buttons or layout of this page, Please remove below style
      */
        @media (max-width: 689px) {
            .vs-table--search {
                margin-left: 0;
                max-width: unset;
                width: 100%;

                .vs-table--search-input {
                    width: 100%;
                }
            }
        }

        @media (max-width: 461px) {
            .items-per-page-handler {
                display: none;
            }
        }

        @media (max-width: 341px) {
            .data-list-btn-container {
                width: 100%;

                .dd-actions,
                .btn-add-new {
                    width: 100%;
                    margin-right: 0 !important;
                }
            }
        }

        .product-name {
            max-width: 23rem;
        }

        .vs-table--header {
            display: flex;
            flex-wrap: wrap;
            margin-left: 1.5rem;
            margin-right: 1.5rem;

            >span {
                display: flex;
                flex-grow: 1;
            }

            .vs-table--search {
                padding-top: 0;

                .vs-table--search-input {
                    padding: 0.9rem 2.5rem;
                    font-size: 1rem;

                    &+i {
                        left: 1rem;
                    }

                    &:focus+i {
                        left: 1rem;
                    }
                }
            }
        }

        .vs-table {
            border-collapse: separate;
            border-spacing: 0 1.3rem;
            padding: 0 1rem;

            tr {
                box-shadow: 0 4px 20px 0 rgba(0, 0, 0, 0.05);
                &:hover {
                    transform: none;
                }

                td {
                    padding: 20px;

                    &:first-child {
                        border-top-left-radius: 0.5rem;
                        border-bottom-left-radius: 0.5rem;
                    }

                    &:last-child {
                        border-top-right-radius: 0.5rem;
                        border-bottom-right-radius: 0.5rem;
                    }

                    .fullName {
                        display: flex;
                        align-items: center;
                        column-gap: 5px;
                    }
                }

                td.td-check {
                    padding: 20px !important;
                }
            }
        }

        .vs-table--thead {
            th {
                padding-top: 0;
                padding-bottom: 0;

                .vs-table-text {
                    font-weight: 600;
                }
            }

            th.td-check {
                padding: 0 15px !important;
            }

            tr {
                background: none;
                box-shadow: none;
            }
        }

        .vs-table--pagination {
            justify-content: center;
        }
    }
}
</style>