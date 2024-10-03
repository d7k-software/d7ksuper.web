<template lang="html">
    <div id="data-list-list-view">
        <div class="flex flex-wrap-reverse items-center flex-grow justify-between">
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
                    <vs-select autocomplete class="selectExample" label="Müşteri Durumu" width="100%" v-model="durum">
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
        <table class="w-full">
            <thead>
                <th>
                    <span @click="sorting == 2 ? sorting = 22 : sorting = 2">
                        Müşteri Adı
                    </span>
                </th>
                <th>
                    <span @click="sorting == 1 ? sorting = 11 : sorting = 1">
                        Müşteri Temsilcisi
                    </span>
                </th>
                <th>
                    <span @click="sorting == 3 ? sorting = 33 : sorting = 3">
                        Öncelik
                    </span>
                </th>
                <th>
                    <span @click="sorting == 5 ? sorting = 55 : sorting = 5">
                        Durumu
                    </span>
                </th>
                <th>
                    Ülke
                </th>
                <th>
                    Rakip
                </th>
            </thead>
            <tbody>
                <template v-for="(tr, indextr) in filteredCustomers">
                    <tr @click="handleExpand(tr.KOD)" :style="expand == tr.KOD ? {background:'#f4f4f4'} : ''">
                        <td :data="tr.DURUM" class="w-[100px]">
                            <div class="flex items-center">
                                <svg xmlns="http://www.w3.org/2000/svg"  width="24" height="24" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                    stroke-linejoin="round" class="lucide lucide-circle-plus mr-3 w-5 h-5 flex-shrink-0">
                                    <circle cx="12" cy="12" r="10" />
                                    <path d="M8 12h8" />
                                    <path d="M12 8v8" />
                                </svg>
                                {{ tr.AD }}
                            </div>
                        </td>
                        <td>
                            <div @click.stop @mousedown.stop>
                                <v-select :options="agents" v-validate="'required'" :filterable="true"
                                    style="width: 10rem" placeholder="Seçilmedi" :clearable="false"
                                    @input="updateStatus(tr.KOD, $event.KOD, 'MusteriAnalizTemsilciAta')">
                                    <template slot="selected-option" slot-scope="option">sdcsd</template>
                                    <template v-slot:option="option">
                                        {{ option.AD ? option.AD : '--' }}
                                    </template>
                                </v-select>
                            </div>
                        </td>
                        <td>
                            <div @click.stop @mousedown.stop>
                                <v-select :options="musteriOncelikleri" v-validate="'required'" :filterable="true"
                                    placeholder="Seçilmedi" style="width: 10rem;" :clearable="false"
                                    v-model="tr.ONCELIK"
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
                            </div>
                        </td>
                        <td>
                            <div @click.stop @mousedown.stop>
                                <v-select :options="musteriDurumlari" v-validate="'required'" :filterable="true"
                                    placeholder="Seçilmedi" style="width: 15rem" :clearable="false"
                                    v-model="tr.DURUM_AD"
                                    @input="updateStatus(tr.KOD, $event.KOD, 'MusteriAnalizDurumAta')">
                                    <template slot="selected-option" slot-scope="option">{{ option.AD ? option.AD :
                                        tr.DURUM_AD }}</template>
                                    <template v-slot:option="option">
                                        {{ option.AD }}
                                    </template>
                                </v-select>
                            </div>
                        </td>
                        <td>
                            <div @click.stop @mousedown.stop>
                                <v-select :options="countries" v-validate="'required'" :filterable="true"
                                    placeholder="Seçilmedi" style="width: 15rem" :clearable="false" v-model="tr.ULKE_AD"
                                    @input="updateStatus(tr.KOD, $event.KOD, 'MusteriAnalizUlkeAta')">
                                    <template slot="selected-option" slot-scope="option">{{ option.AD ? option.AD :
                                        tr.ULKE_AD }}</template>
                                    <template v-slot:option="option">
                                        {{ option.AD }}
                                    </template>
                                </v-select>
                            </div>
                        </td>
                        <td>
                            <div @click.stop @mousedown.stop>
                                <v-select :options="rakipler" v-validate="'required'" :filterable="true"
                                    placeholder="Seçilmedi" style="width: 15rem" :clearable="false"
                                    v-model="tr.RAKIP_AD"
                                    @input="updateStatus(tr.KOD, $event.KOD, 'MusteriAnalizRakipAta')">
                                    <template slot="selected-option" slot-scope="option">{{ option.AD ? option.AD :
                                        tr.RAKIP_AD }}</template>
                                    <template v-slot:option="option">
                                        {{ option.AD }}
                                    </template>
                                </v-select>
                            </div>
                        </td>
                    </tr>
                    <!-- row detail -->
                    <tr v-if="expand == tr.KOD" class="expand">
                        <td colspan="6">
                            <div class="w-full">
                                <div class="grid lg:grid-cols-12 gap-4">
                                    <div class="lg:col-span-4 gap-4">
                                        <div>
                                            <div>
                                                <p class="vs-select--label">Müşteri Hakkında Genel Bilgi</p>
                                                <textarea class="vs-textarea vs-con-textarea"
                                                    @keyup="updateText($event, KOD, 'ACIKLAMA')"
                                                    v-model="tr.ACIKLAMA"></textarea>
                                            </div>
                                            <div>
                                                <p class="vs-select--label">Müşteri ile Son Durumunuz</p>
                                                <textarea class="vs-textarea vs-con-textarea"
                                                    @keyup="updateText($event, KOD, 'SONDURUM')"
                                                    v-model="tr.SONDURUM"></textarea>
                                            </div>
                                            <div class="grid lg:grid-cols-2 gap-4">
                                                <div>
                                                    <p class="vs-select--label">Yıllık Alım Hacmi</p>
                                                    <div class="grid grid-cols-3 gap-4 mb-4">
                                                        <div class="col-span-2">
                                                            <input
                                                                class="normal vs-input--input vs-inputx w-full text-right"
                                                                @blur="formatPrice($event, tr.KOD, 'ALIMHACMI')"
                                                                v-model="tr.ALIMHACMI" />
                                                        </div>
                                                        <vs-select autocomplete class="w-full col-span-1"
                                                            :placeholder="tr.DEFAULTKUR" v-model="tr.DEFAULTKUR">
                                                            <vs-select-item value="USD" text="USD" />
                                                            <vs-select-item value="EUR" text="EUR" />
                                                        </vs-select>
                                                    </div>
                                                </div>
                                                <div>
                                                    <p class="vs-select--label">Açık Hesap Limiti</p>
                                                    <div class="grid grid-cols-3 gap-4 mb-4">
                                                        <div class="col-span-2">
                                                            <input
                                                                class="normal vs-input--input vs-inputx w-full text-right"
                                                                :value="tr.cari && tr.cari.ACIK_HESAP_LIMITI ? tr.cari.ACIK_HESAP_LIMITI : 0"
                                                                disabled />
                                                        </div>
                                                        <vs-select autocomplete class="w-full col-span-1"
                                                            :placeholder="tr.DEFAULTKUR" disabled>
                                                            <vs-select-item value="USD" text="USD" />
                                                            <vs-select-item value="EUR" text="EUR" />
                                                        </vs-select>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="grid lg:grid-cols-2 gap-4">
                                                <div class="mb-4">
                                                    <p class="vs-select--label">Açık Sipariş Tutarı</p>
                                                    <div class="grid grid-cols-3 gap-4 mb-4">
                                                        <vs-input disabled class="w-full col-span-2"
                                                            :value="tr.cari && tr.cari.ACIK_SIPARIS_TUTARI ? tr.cari.ACIK_SIPARIS_TUTARI : 0" />
                                                        <vs-select :placeholder="tr.DEFAULTKUR" autocomplete
                                                            class="w-full col-span-1" disabled>
                                                            <vs-select-item value="USD" text="USD" />
                                                            <vs-select-item value="EUR" text="EUR" />
                                                        </vs-select>
                                                    </div>
                                                </div>
                                                <div class="mb-4">
                                                    <p class="vs-select--label">Borç Bakiyesi</p>
                                                    <div class="grid grid-cols-3 gap-4 mb-4">
                                                        <vs-input disabled class="w-full col-span-2"
                                                            :value="tr.cari && tr.cari.BAKIYE ? tr.cari.BAKIYE : 0" />
                                                        <vs-select :placeholder="tr.DEFAULTKUR" autocomplete
                                                            class="w-full col-span-1" disabled>
                                                            <vs-select-item value="USD" text="USD" />
                                                            <vs-select-item value="EUR" text="EUR" />
                                                        </vs-select>
                                                    </div>
                                                </div>
                                            </div>
                                            <div>
                                                <p class="vs-select--label">&nbsp;</p>
                                                <!-- <vs-button class="mr-4" color="success" @click="updateCustomerDetail(tr.KOD)">
                                                    Kaydet
                                                </vs-button> -->
                                            </div>
                                        </div>
                                    </div>
                                    <div class="lg:col-span-8 lg:pl-10">
                                        <VueApexCharts width="100%" height="330" type="bar" :options="chart.options"
                                            :series="[{
                                                name: 'Satış Tutarı',
                                                data: tr['chart'] ? tr['chart'].reduce((acc, item) => {
                                                    acc.push(item['Data'])
                                                    return acc
                                                }, []) : []
                                            }]"></VueApexCharts>
                                    </div>
                                </div>
                            </div>
                        </td>
                    </tr>
                    <!-- row detail -->
                </template>
            </tbody>
        </table>
        <div class="flex items-center justify-between">
            <div>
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
            <!-- paginate -->
            <div class="vs-pagination--nav text-end mt-8 mb-4" v-if="totalPage > 1">
                <div class="inline-flex items-center bg-background gap-4 rounded-full p-4 ms-auto">
                <button @click="goToPage(currentPage - 1)" :disabled="currentPage === 1">
                    <ArrowLeftCircle />
                </button>
                <ul class="vs-pagination--ul flex *:block *:px-3.5 *:py-0.5 *:rounded-lg *:border *:border-transparent">
                    <li class="item-pagination vs-pagination--li is-current cursor-pointer"
                    v-for="page in totalPage"
                    :key="page"
                    @click="goToPage(page)"
                    :style="page === currentPage ? { background: 'rgba(var(--vs-primary))' } : ''"
                    >
                    {{ page }}
                    </li>
                </ul>
                <button @click="goToPage(currentPage + 1)" :disabled="currentPage === totalPage">
                    <ArrowRightCircle />
                </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
/* eslint-enable vue/no-multiple-template-root */
import { mapGetters } from "vuex";
import notify from "devextreme/ui/notify";
import vSelect from "vue-select";
import VueApexCharts from 'vue-apexcharts'

export default {
    components: {
        "v-select": vSelect,
        VueApexCharts,

    },
    data: () => ({
        expand: null,
        countries: [],
        customers: [],
        rakipler: [],
        currentPage: 1,
        totalPage: 0,
        agents: [],
        musteriDurumlari: [],
        musteriOncelikleri: [{ AD: 'Seçiniz', KOD: ' ' }],
        itemsPerPage: 8,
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
                plotOptions: {
                    bar: {
                        columnWidth: '90%',
                    }
                },
                dataLabels: {
                    enabled: true,
                    formatter: function (val, opt) {
                        return val ? new Intl.NumberFormat("tr-TR").format(val).replace(',', '.'): 0
                    },
                },
                xaxis: {

                    categories: ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"]
                },
                tooltip: {
                    enabled: true,
                    fillSeriesColor: false,
                    y: {
                        formatter: function (val) {
                            return val ? new Intl.NumberFormat("tr-TR").format(val).replace(',', '.') + ' USD' : 0
                        }
                    }
                }
            },
            series: []
        },
    }),
    computed: {
        filteredCustomers() {
            const start = (this.currentPage - 1) * this.itemsPerPage
            const end = start + this.itemsPerPage

            const searchLowerCase = this.searchQuery ? this.searchQuery.toLowerCase() : '';

            if (searchLowerCase) {
                return this.customers.filter((customer) => {
                    return (
                        customer.AD.toLowerCase().includes(searchLowerCase)
                    );
                });
            }

            
            this.totalPage = Math.ceil(this.customers.length / this.itemsPerPage)

            return this.customers.slice(start, end);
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
        goToPage(page) {
            if (page > 0 && page <= this.totalPage) {
                this.currentPage = page
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                this.expand = null
            }
        },
        handleExpand(row) {
            this.expand = row
        },
        updateText(event, KOD, key) {
            const customer = this.customers.find(m => m.KOD == KOD)
            customer[key] = event.target.value
        },
        formattedPrice(price) {
            var formatter = new Intl.NumberFormat("tr-TR");

            var formattedTotal = formatter.format(event.target.value);

            if (formattedTotal == "NaN") {
                formattedTotal = 0;
            }

            return formattedTotal
        },
        formatPrice(event, KOD, key) {
            const customer = this.customers.find(m => m.KOD == KOD)

            var formatter = new Intl.NumberFormat("tr-TR");

            var formattedTotal = formatter.format(event.target.value);

            if (formattedTotal == "NaN") {
                formattedTotal = 0;
            }

            customer[key] = formattedTotal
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
            this.$http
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
                });
        },
        async updateCustomerDetail(rowID) {
            var jsonmodel = {
                KOD: rowID,
                ACIKLAMA: this.customers.find(m => m.KOD == rowID)['ACIKLAMA'],
                SONDURUM: this.customers.find(m => m.KOD == rowID)['SONDURUM'],
                ALIMHACMI: this.customers.find(m => m.KOD == rowID)['ALIMHACMI'],
                DEFAULTKUR: this.customers.find(m => m.KOD == rowID)['DEFAULTKUR'],
            };

            var jsonconvert = JSON.stringify(jsonmodel);

            var request = {
                FunctionName: "d7kRun",
                MacroName: "D7KSUP007",
                JsonParams: jsonconvert,
                MacroKey: "MusteriAnaliziKaydet",
            };

            this.$vs.loading();
            var response0 = await this.$http.post("Com/RunMacroWithAuth", request);
            this.$vs.loading.close();
            var response = JSON.parse(response0.data.data);
            this.$vs.loading.close();
            if (response == null) {
                this.$vs.loading.close();
                this.$vs.dialog({
                    color: "danger",
                    title: "Hata",
                    text: "Cari Kart Kayıt Esnasında bir hata oluştu",
                    acceptText: "Kapat",
                    accept: null,
                });
                return;
            }

            if (response.result == false) {
                this.$vs.loading.close();
                this.$vs.dialog({
                    color: "danger",
                    title: "Hata",
                    text: response.message,
                    acceptText: "Kapat",
                    accept: null,
                });
            } else {
                this.$vs.loading.close();
                this.$vs.dialog({
                    color: "success",
                    title: "Başarılı",
                    text: "İşlem Başarılı Bir Şekilde Gerçekleştirildi",
                    acceptText: "Kapat",
                    accept: null,
                });
                this.EvrakYukle(response.data, "");
            }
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
            this.expand = null
            this.currentPage = 1

        },
        async getCustomerDetail(KOD) {
            const response = await this.$http.post(
                "v1/Dynamic/GetQueryReplaceData",
                {
                    metin1: KOD,
                    queryKey: "CrmMusteriAlanizCariBilgileriGetir",
                }
            );
            /* this.customerDetails = {
                [KOD]: { 'cari': JSON.parse(response.data.data.dataJson)[0] }
            } */
            this.customers = this.customers.map(customer => {
                if (customer.KOD == KOD) {
                    customer['cari'] = JSON.parse(response.data.data.dataJson)[0]
                }
                return customer
            })
        },
        async getCustomerDetailChartData(KOD) {
            const response = await this.$http.post(
                "v1/Dynamic/GetQueryReplaceData",
                {
                    metin1: KOD,
                    queryKey: "CrmMusteriAnalizAylikGerceklesen",
                }
            );
            this.customers = this.customers.map(customer => {
                if (customer.KOD == KOD) {
                    customer['chart'] = JSON.parse(response.data.data.dataJson)
                }
                return customer
            })
            /*  if (this.customerDetails[KOD]) {
                 this.customerDetails[KOD]['chart'] = JSON.parse(response.data.data.dataJson)
             } else {
                 this.customerDetails = {
                     [KOD]: {
                         'chart': JSON.parse(response.data.data.dataJson)[0]
                     }
                 }
             } */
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
    watch: {
        expand(KOD) {
            this.getCustomerDetail(KOD);
            this.getCustomerDetailChartData(KOD);
        },
    }
};
</script>
<style lang="scss">
.vs__dropdown-menu {
    z-index: 10030 !important;
}

#data-list-list-view {

    table {
        .v-select {
            .vs__dropdown-toggle {
                border-color: transparent !important;
                background: none !important;
            }

            .vs__actions {
                display: none;
            }

            &.vs--open {
                border-color: transparent !important;

                .vs__dropdown-toggle {
                    border-color: black !important;
                    overflow: hidden;
                    background: white !important;
                }

                .vs__actions {
                    display: inline-block;
                }
            }
        }
    }

    .vs-table-primary .is-selected {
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
    }

    table {
        border-collapse: separate;
        border-spacing: 0 1.3rem;
        padding: 0 1rem;

        tr {
            box-shadow: 0 4px 20px 0 rgba(0, 0, 0, 0.05);
            &:not(.expand):hover {
                transform: none;
                background-color: #f4f4f4;
            }

            td {
                padding: 20px;

                &:first-child {
                    border-top-left-radius: 0.5rem;
                    border-bottom-left-radius: 0.5rem;
                    cursor: pointer;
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

    thead {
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
</style>