<template>
<div v-if="requestGraphic">
    <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
            <span>MÜŞTERİ </span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
            <vs-button width="100%" color="success" @click="openCustomerPopup()" type="relief">
                <span v-if="requestGraphic == null || requestGraphic.customerName == ''">
                    MÜŞTERİ SEÇ</span>
                <span v-else>{{ requestGraphic.customerName }}</span>
            </vs-button>
        </div>
    </div>
    <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
            <span>İşin Adı</span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
            <vs-input class="w-full" v-model="requestGraphic.productName" />
        </div>
    </div>
    <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
            <span>Baskı Ebadı</span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
            <vs-input class="w-full" v-model="requestGraphic.printSize" />
        </div>
    </div>
    <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
            <span>Baskı Alırı</span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
            <vs-input class="w-full" v-model="requestGraphic.printRate" />
        </div>
    </div>
    <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
            <span>Renk Adedi</span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
            <vs-input class="w-full" v-model="requestGraphic.colorQuantity" />
        </div>
    </div>
    <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
            <span>Bıçak Kodu</span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
            <vs-input class="w-full" v-model="requestGraphic.blaceCode" />
        </div>
    </div>
    <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
            <span>Müşteri Kalıp Kodu</span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
            <vs-input class="w-full" v-model="requestGraphic.customerMoldCode" />
        </div>
    </div>
    <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
            <span>Renkler</span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
            <vs-checkbox class="inline-flex" v-model="requestGraphic.colorC">C</vs-checkbox>
            <vs-checkbox class="inline-flex" v-model="requestGraphic.colorM">M</vs-checkbox>
            <vs-checkbox class="inline-flex" v-model="requestGraphic.colorY">Y</vs-checkbox>
            <vs-checkbox class="inline-flex" v-model="requestGraphic.colorK">K</vs-checkbox>
            <vs-input class="w-full" v-model="requestGraphic.colors" />
        </div>
    </div>
    <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
            <span>NOTLAR</span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
            <DxTextArea :height="90" :value.sync="requestGraphic.notes" />
        </div>
    </div>
    <vs-row v-if="this.requestGraphic.id != null">
        <vs-col vs-type="flex" vs-justify="center" vs-align="center" vs-w="6">
            <vs-button class="mr-3 mb-2" width="100%" @click="saveCrm()">KAYDET</vs-button>
        </vs-col>
        <vs-col vs-type="flex" vs-justify="center" vs-align="center" vs-w="6">
            <vs-button class="mr-3 mb-2" width="100%" @click="saveAsCrm()">FARKLI KAYDET</vs-button>
        </vs-col>
    </vs-row>
    <vs-row v-if="this.requestGraphic.id == null">
        <vs-col vs-type="flex" vs-justify="center" vs-align="center" vs-w="12">
            <vs-button class="mr-3 mb-2" width="100%" @click="saveCrm()">KAYDET</vs-button>
        </vs-col>
    </vs-row>
    <vs-popup class="holamundo" title="MÜŞTERİ SEÇ" :active.sync="openCustomer">
        <div id="data-list-list-view" class="data-list-container">
            <vs-table ref="table" width="100%" height="100%" single v-model="selected" max-items="6" pagination search :data="customer">
                <template slot="thead">
                    <vs-th sort-key="name">Kod</vs-th>
                    <vs-th sort-key="category">Ad</vs-th>
                </template>

                <template slot-scope="{ data }">
                    <tbody>
                        <vs-tr :data="tr" :key="indextr" v-for="(tr, indextr) in data">
                            <vs-td>
                                <p class="product-name font-medium truncate">
                                    {{ tr.KOD }}
                                </p>
                            </vs-td>

                            <vs-td>
                                <p class="product-category">{{ tr.AD }}</p>
                            </vs-td>
                        </vs-tr>
                    </tbody>
                </template>
            </vs-table>
        </div>
    </vs-popup>

    <!-- <DxPopup :width="750" :height="600" :visible.sync="openCustomer" :show-title="true" title="MÜŞTERİ SEÇ" :close-on-outside-click="true">
        <template #content>
            <DxScrollView width="100%" height="100%">
                <div id="data-list-list-view" class="data-list-container">
                    <vs-table ref="table" width="100%" height="100%" single v-model="selected" max-items="6" pagination search :data="customer">
                        <template slot="thead">
                            <vs-th sort-key="name">Kod</vs-th>
                            <vs-th sort-key="category">Ad</vs-th>
                        </template>

                        <template slot-scope="{ data }">
                            <tbody>
                                <vs-tr :data="tr" :key="indextr" v-for="(tr, indextr) in data">
                                    <vs-td>
                                        <p class="product-name font-medium truncate">
                                            {{ tr.KOD }}
                                        </p>
                                    </vs-td>

                                    <vs-td>
                                        <p class="product-category">{{ tr.AD }}</p>
                                    </vs-td>
                                </vs-tr>
                            </tbody>
                        </template>
                    </vs-table>
                </div>
            </DxScrollView>
        </template>
    </DxPopup> -->
</div>
</template>

<script>
import notify from "devextreme/ui/notify";
import DxSelectBox from "devextreme-vue/select-box";
import Field from "./customSelect/Field";
import Item from "./customSelect/Item";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import DxTextArea from "devextreme-vue/text-area";
import DxTextBox from "devextreme-vue/text-box";
import {
    DxValidator,
    DxRequiredRule,
    DxCompareRule,
    DxEmailRule,
    DxPatternRule,
    DxStringLengthRule,
    DxRangeRule,
    DxAsyncRule,
} from "devextreme-vue/validator";
export default {
    components: {
        DxSelectBox,
        Field,
        Item,
        DxPopup,
        DxScrollView,
        DxTextArea,
        DxTextBox,
        DxValidator,
        DxRequiredRule,
        DxCompareRule,
        DxEmailRule,
        DxPatternRule,
        DxStringLengthRule,
        DxRangeRule,
        DxAsyncRule,
    },
    props: {
        requestGraphic: {
            type: Object,
            default: () => ({
                id: 0,
                secondaryId: 0,
                customerName: "",
                printSize: "",
                printRate: "",
                colorQuantity: 0,
                blaceCode: "",
                colors: "",
                colorC: false,
                colorM: false,
                colorY: false,
                colorK: false,
                notes: "",
                productName: "",
                customerMoldCode: "",
                modifiedUser: "",
            }),
        },
        mainActivityNo: {
            type: String,
            default: () => null,
        },
        selected: {
            type: Object,
            default: () => null,
        },
    },
    data() {
        return {
            rules: {
                X: /[02-9]/,
            },
            dacs: null,
            types: null,
            users: null,
            customer: null,
            musterI_AD: null,
            musterI_KOD: null,
            openUserModel: false,
            openCustomer: false,
        };
    },
    watch: {
        selected: function (val, old) {
            if (val != null && this.requestGraphic) {
                this.openCustomer = false;
                this.requestGraphic.customerName = val.AD;
            }
        },
        "requestGraphic.id": function (val, old) {
            this.getCustomers();
        },
    },
    methods: {
        openCustomerPopup() {
            this.openCustomer = true;
        },
        async getCustomers() {
              this.$vs.loading();
            var response = await this.getDatawithServer("GetCustomers");
            this.customer = JSON.parse(response.data.data.dataJson);
             this.$vs.loading.close();
        },
        async getDatawithServer(code) {
            var response = await this.$http.get("v1/Dynamic/GetAll?queryKey=" + code);
            return response;
        },
        async saveCrm() {
            if (this.requestGraphic.id == 0) {
                this.$vs.loading();
                this.requestGraphic.colorQuantity = parseInt(
                    this.requestGraphic.colorQuantity
                );
                var response = await this.$http.post(
                    "v1/Graphic/Create",
                    this.requestGraphic
                );
                notify(
                    "Ekleme İşlemi Başarılı Bir Şekilde Gerçekleştirildi",
                    "success",
                    1000
                );
                this.$emit("addedCrmEvent", "Added");
                this.$vs.loading.close();
            } else {
                this.$vs.loading();
                this.requestGraphic.colorQuantity = parseInt(
                    this.requestGraphic.colorQuantity
                );
                var response = await this.$http.post(
                    "v1/Graphic/Update/" + this.requestGraphic.id,
                    this.requestGraphic
                );
                notify(
                    "Güncelleme İşlemi Başarılı Bir Şekilde Gerçekleştirildi",
                    "success",
                    1000
                );
                this.$emit("addedCrmEvent", "Added");
                this.$vs.loading.close();
            }
        },
        async saveAsCrm() {
            this.$vs.loading();
            this.requestGraphic.colorQuantity = parseInt(
                this.requestGraphic.colorQuantity
            );
            var response = await this.$http.post(
                "v1/Graphic/UpdateAs/" + this.requestGraphic.id,
                this.requestGraphic
            );
            notify(
                "Güncelleme İşlemi Başarılı Bir Şekilde Gerçekleştirildi",
                "success",
                1000
            );
            this.$emit("addedCrmEvent", "Added");
            this.$vs.loading.close();
        },
        async getDatawithServerParams(code, params) {
            var request = {
                queryKey: code,
                args: params,
            };
            var response = await this.$http.post("v1/Dynamic/GetAllWithParams", request);
            return response;
        },
    },
    created() {
        this.users = JSON.parse(localStorage.getItem("UserData"));
        if (this.requestGraphic) {
            this.requestGraphic.modifiedUser = this.users.erpUserName;
        }
        this.getCustomers();
    },
};
</script>

<style lang="scss" scoped>
button {
    width: 100%;
}

#data-list-list-view {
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
                    text-transform: uppercase;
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

.widget-container {
    margin-right: 320px;
    padding: 20px;
    max-width: 550px;
    min-width: 300px;
}

#form {
    margin-top: 25px;
}

.options {
    padding: 20px;
    position: absolute;
    bottom: 0;
    right: 0;
    width: 260px;
    top: 0;
    background-color: rgba(191, 191, 191, 0.15);
}

.caption {
    font-size: 18px;
    font-weight: 500;
}

.option {
    margin-top: 10px;
}

#textBlock {
    padding-left: 20px;
    padding-right: 20px;
    line-height: 1.6em;
}

.center {
    display: block;
    margin-left: auto;
    margin-right: auto;
    padding-top: 20px;
    width: 300px;
}
</style>
