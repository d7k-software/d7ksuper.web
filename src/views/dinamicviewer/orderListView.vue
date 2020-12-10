<template>
<div id="profile-page">
    <!-- COL AREA -->
    <div class="vx-row">
        <div class="vx-col w-full lg:w-4/4">
            <!-- LATEST PHOTOS -->
            <vx-card title="Sipariş Listesi" class="mt-base">
                <div class="vx-row pt-2">
                    <div class="vx-col w-full">
                        <vs-table ref="table" width="100%" height="100%" single :data="pandingPricesDetails">
                            <template slot="thead">
                                <vs-th sort-key="name">Rev.Tarih</vs-th>
                                <vs-th sort-key="name">Kod</vs-th>
                                <vs-th sort-key="category">Ad</vs-th>
                                <vs-th sort-key="category">Fiyat</vs-th>
                                <vs-th sort-key="category">Miktar</vs-th>
                                <vs-th sort-key="category">İskonto Tutarı</vs-th>
                                <vs-th sort-key="category">Tutar</vs-th>
                                <vs-th sort-key="category">İskontolu Tutar</vs-th>
                            </template>

                            <template slot-scope="{ data }">
                                <tbody>
                                    <vs-tr :data="tr" :key="indextr" v-for="(tr, indextr) in data">
                                        <vs-td>
                                            <p class="product-name font-medium truncate">
                                                <span style="font-weight: bold">{{ tr.REV_RTESTARIH | moment("DD.MM.YYYY hh:mm")}}</span>
                                            </p>
                                        </vs-td>
                                        <vs-td>
                                            <p class="product-name font-medium truncate">
                                                <span style="font-weight: bold">{{ tr.KOD }}</span>
                                            </p>
                                        </vs-td>
                                        <vs-td>
                                            <p class="product-category">
                                                <span style="font-weight: bold">{{ tr.KOD_STOK00_AD }}</span>
                                            </p>
                                        </vs-td>
                                        <vs-td>
                                            <p class="product-category">
                                                <span style="font-weight: bold">
                                                    {{ tr.OR_FIYAT_FORMATED}} {{tr.PRICEUNIT_E}}
                                                </span>
                                            </p>
                                        </vs-td>
                                        <vs-td>
                                            <p class="product-category">
                                                <span style="font-weight: bold">
                                                    {{ tr.SF_MIKTAR_FORMATED }} {{ tr.SF_SF_UNIT }}
                                                </span>
                                            </p>
                                        </vs-td>
                                        <vs-td>
                                            <p class="product-category">
                                                <span style="font-weight: bold">
                                                    {{ tr.OR_XISKONTO_TUTARI_FORMATED}} {{tr.T_PRICEUNIT}}
                                                </span>
                                            </p>
                                        </vs-td>
                                        <vs-td>
                                            <p class="product-category">
                                                <span style="font-weight: bold">
                                                    {{ tr.OR_TUTAR_FORMATED}} {{tr.T_PRICEUNIT}}
                                                </span>
                                            </p>
                                        </vs-td>
                                        <vs-td>
                                            <p class="product-category">
                                                <span style="font-weight: bold">
                                                    {{ tr.OR_ISKONTOLU_TUTAR_FORMATED}} {{tr.T_PRICEUNIT}}
                                                </span>
                                            </p>
                                        </vs-td>
                                    </vs-tr>
                                </tbody>
                            </template>
                        </vs-table>
                    </div>
                </div>
                <div class="vx-row pt-2">
                    <vs-col vs-type="flex" vs-justify="center" vs-align="center" vs-w="6">
                        <div style="width:100%">
                            <vs-row>
                                <vs-col vs-type="flex" vs-justify="center" vs-align="center" vs-w="12">
                                    <vs-textarea v-model="msgText" />
                                </vs-col>
                            </vs-row>
                            <vs-row>
                                <vs-col vs-type="flex" vs-justify="center" vs-align="center" vs-w="12">
                                    <vs-button style="width: 100%" color="primary" type="filled" @click="sendMessages()">MESAJ GÖNDER</vs-button>
                                </vs-col>
                            </vs-row>
                        </div>
                    </vs-col>
                    <vs-col vs-type="flex" vs-justify="center" vs-align="center" vs-w="3">
                    </vs-col>
                    <vs-col vs-type="flex" vs-justify="center" vs-align="center" vs-w="3">
                        <vs-button style="width: 100%" color="primary" type="filled" @click="confirmedOrder()">ONAYLA</vs-button>
                    </vs-col>
                </div>
            </vx-card>
        </div>
    </div>
</div>
</template>

<script>
import { Tweet, Moment, Timeline } from "vue-tweet-embed";
import VxTimeline from "@/components/VxTimeline";
import notify from 'devextreme/ui/notify';
export default {
    data() {
        return {
            pandingPricesDetails: [],
            msgText: ''
        };
    },
    metaInfo() {
        return {
            title: "Fiyat Listesi",
        };
    },
    methods: {
        async getData() {
            this.$vs.loading();
            var response = await this.$http.get(
                "Purchasing/GetPendingOrderDetail?evrakNo=" + this.$route.query.Id
            );
            var v_data = eval(response.data.data.dataJson);
            this.pandingPricesDetails = v_data;
            this.$vs.loading.close();
        },
        async confirmedOrder() {
            this.$vs.loading();
            var response = await this.$http.post("Purchasing/OrderConfirmation", {
                evrakNo: this.$route.query.Id,
            });
            notify("Onaylandı", "success", 1500);
            this.$vs.loading.close();
            window.close();
        },
        async sendMessages() {
            this.$vs.loading();
            var response = await this.$http.post("Purchasing/OrderEdit", {
                evrakNo: this.$route.query.Id,
                message: this.msgText
            });
            notify("Mesaj Gönderildi.", "success", 1500);
            this.$vs.loading.close();
        },
    },
    mounted() {
        this.getData();
    },
    components: {
        Tweet,
        Moment,
        Timeline,
        VxTimeline,
    },
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
