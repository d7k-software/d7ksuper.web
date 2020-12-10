<template>
<div id="profile-page">
    <!-- COL AREA -->
    <div class="vx-row">
        <div class="vx-col w-full lg:w-4/4">
            <!-- LATEST PHOTOS -->
            <vx-card title="Fiyat Listesi" class="mt-base">
                <div class="vx-row pt-2">
                    <vs-col vs-type="flex" vs-justify="center" vs-align="center" vs-w="3"></vs-col>
                    <vs-col vs-type="flex" vs-justify="center" vs-align="center" vs-w="3">
                    </vs-col>
                    <vs-col vs-type="flex" vs-justify="center" vs-align="center" vs-w="3">
                    </vs-col>
                    <vs-col vs-type="flex" vs-justify="center" vs-align="center" vs-w="3">
                        <vs-button style="width: 100%" color="primary" type="filled" @click="closePage()">ONAYLA</vs-button>
                    </vs-col>
                </div>
                <div class="vx-row pt-2">
                    <div class="vx-col w-full">
                        <vs-table ref="table" width="100%" height="100%" single :data="pandingPricesDetails">
                            <template slot="thead">
                                <vs-th sort-key="name">Kod</vs-th>
                                <vs-th sort-key="category">Ad</vs-th>
                                <vs-th sort-key="category">Önceki Fiyat</vs-th>
                                <vs-th sort-key="category">Yeni Fiyat</vs-th>
                            </template>

                            <template slot-scope="{ data }">
                                <tbody>
                                    <vs-tr :data="tr" :key="indextr" v-for="(tr, indextr) in data" :state="tr.GK_1 == 'E' ? 'success' : 'danger'">
                                        <vs-td>
                                            <p class="product-name font-medium truncate">
                                                <span style="font-weight: bold">{{ tr.KOD }}</span>
                                            </p>
                                        </vs-td>
                                        <vs-td>
                                            <p class="product-category">
                                                <span style="font-weight: bold">{{ tr.AD }}</span>
                                            </p>
                                        </vs-td>
                                        <vs-td>
                                            <p class="product-category">
                                                <span style="font-weight: bold">
                                                    {{
                                                        tr.PRICE == tr.REF_NUMBER_1
                                                        ? "0,00 " + tr.PRICEUNIT2
                                                        : tr.REF_NUMBER_1_FORMATED + " " + tr.PRICEUNIT2
                                                    }}
                                                </span>
                                            </p>
                                        </vs-td>
                                        <vs-td>
                                            <p class="product-category">
                                                <span style="font-weight: bold">
                                                    {{ tr.PRICE_FORMATED }} {{ tr.PRICEUNIT2 }}
                                                </span>
                                            </p>
                                        </vs-td>
                                    </vs-tr>
                                </tbody>
                            </template>
                        </vs-table>
                    </div>
                </div>
            </vx-card>
        </div>
    </div>
</div>
</template>

<script>
import { Tweet, Moment, Timeline } from "vue-tweet-embed";
import VxTimeline from "@/components/VxTimeline";
export default {
    data() {
        return {
            pandingPricesDetails: [],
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
                "Purchasing/GetPendingPriceDetail?evrakNo=" + this.$route.query.Id
            );
            var v_data = eval(response.data.data.dataJson);
            this.pandingPricesDetails = v_data;
            this.$vs.loading.close();
        },
        async closePage() {
            this.$vs.loading();
            var response = await this.$http.post("Purchasing/PriceConfirmation", {
                evrakNo: this.$route.query.Id,
            });
            this.$vs.notify("Onaylandı", "success", 1500);
            this.$vs.loading.close();
            window.close();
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
