<template>
<div>
    <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
            <span>Nitelik</span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
            <vs-select autocomplete class="selectExample" label="" v-model="addUnsuitabilityReques.nitelikId" width="100%">
                <vs-select-item :key="index" :value="item.id" :text="item.name" v-for="(item, index) in qualifications" />
            </vs-select>
            <div class="con-text-validation span-text-validation-danger vs-input--text-validation-span">
                <span class="span-text-validation">
                    *Zorunlu alan
                </span>
            </div>
        </div>
    </div>
    <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
            <span>Kategori 1</span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
            <vs-select autocomplete class="selectExample" label="" v-model="addUnsuitabilityReques.categoryOneItemsId" width="100%">
                <vs-select-item :key="index" :value="item.id" :text="item.name" v-for="(item, index) in categoryOne" />
            </vs-select>
            <div class="con-text-validation span-text-validation-danger vs-input--text-validation-span">
                <span class="span-text-validation">
                    *Zorunlu alan
                </span>
            </div>
        </div>
    </div>
    <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
            <span>Kategori 2</span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
            <vs-select autocomplete class="selectExample" label="" v-model="addUnsuitabilityReques.categoryTwoItemsId" width="100%">
                <vs-select-item :key="index" :value="item.id" :text="item.name" v-for="(item, index) in categoryTwo.filter(x=>x.categoryOneItemsId==addUnsuitabilityReques.categoryOneItemsId)" />
            </vs-select>
            <div class="con-text-validation span-text-validation-danger vs-input--text-validation-span">
                <span class="span-text-validation">
                    *Zorunlu alan
                </span>
            </div>
        </div>
    </div>
    <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
            <span>Firma</span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
            <vs-button width="100%" color="success" @click="openCustomerPopup()" type="relief">
                <span v-if="musterI_KOD == null"> MÜŞTERİ SEÇ</span>
                <span v-else>{{ musterI_KOD }} - {{ musterI_AD }}</span>
            </vs-button>
            <div class="con-text-validation span-text-validation-danger vs-input--text-validation-span">
                <span class="span-text-validation">
                    *Zorunlu alan
                </span>
            </div>
            <!-- <DxButton width="100%" :text="'MÜŞTERİ SEÇ'" type="success" styling-mode="contained" @click="openCustomerPopup()" /> -->
        </div>
    </div>
    <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
            <span>Bölüm</span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
            <vs-select autocomplete class="selectExample" label="" v-model="addUnsuitabilityReques.sectionId" width="100%">
                <vs-select-item :key="index" :value="item.id" :text="item.sectionName" v-for="(item, index) in sections" />
            </vs-select>
            <div class="con-text-validation span-text-validation-danger vs-input--text-validation-span">
                <span class="span-text-validation">
                    *Zorunlu alan
                </span>
            </div>
        </div>
    </div>
    <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
            <span>Sipariş Numarası</span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
            <DxTextBox :value.sync="addUnsuitabilityReques.orderNo">
                <DxValidator>
                    <DxRequiredRule message="Zorunlu Alan" />
                </DxValidator>
            </DxTextBox>
        </div>
    </div>
    <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
            <span>Sipariş Tarihi</span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
            <date-picker style="width:100%" format="DD-MM-YYYY" valueType="format" v-model="addUnsuitabilityReques.orderDate"></date-picker>
        </div>
    </div>
    <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
            <span>Ürün Adı</span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
            <v-select label="AD" :filterable="false" :options="options" @search="onSearch" v-model="selectProduct">
                <template slot="no-options">
                    Ürün ara..
                </template>
                <template slot="option" slot-scope="option">
                    <div class="d-center">
                        {{ option["AD"] }}
                    </div>
                </template>
                <template slot="selected-option" slot-scope="option">
                    <div class="selected d-center">
                        {{ option["AD"] }}
                    </div>
                </template>
            </v-select>
        </div>
    </div>
    <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
            <span>Hatanın Kayanğı</span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
            <vs-select autocomplete class="selectExample" label="" v-model="addUnsuitabilityReques.sourceOfErrorId" width="100%">
                <vs-select-item :key="index" :value="item.id" :text="item.name" v-for="(item, index) in sourceOfError" />
            </vs-select>
            <div class="con-text-validation span-text-validation-danger vs-input--text-validation-span">
                <span class="span-text-validation">
                    *Zorunlu alan
                </span>
            </div>
        </div>
    </div>
    <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
            <span>AÇIKLAMA</span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
            <DxTextArea :height="90" :value.sync="addUnsuitabilityReques.errorDefinition" />
            <div class="con-text-validation span-text-validation-danger vs-input--text-validation-span">
                <span class="span-text-validation">
                    *Zorunlu alan
                </span>
            </div>
        </div>
    </div>
    <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
            <span>Toplam Miktar</span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
            <DxTextBox :value.sync="addUnsuitabilityReques.amount" mode="number">
                <DxValidator>
                    <DxRequiredRule message="Zorunlu Alan" />
                </DxValidator>
            </DxTextBox>
        </div>
    </div>
    <div class="vx-row mb-6">
        <div class="vx-col sm:w-1/3 w-full">
            <span>Uygun Olmayan Miktar</span>
        </div>
        <div class="vx-col sm:w-2/3 w-full">
            <DxTextBox :value.sync="addUnsuitabilityReques.unsuitabilyAmount" mode="number">
                <DxValidator>
                    <DxRequiredRule message="Zorunlu Alan" />
                </DxValidator>
            </DxTextBox>
        </div>
    </div>
    <div class="vx-row">
        <div class="vx-col sm:w-1/4 w-full">
            <span>Eklenen Belgeler</span>
        </div>
        <div class="vx-col" style=margin-left:120px>
            <vs-upload ref="upload" :action="urlRequest" :show-upload-button="false" text="Belge Ekle" fileName="file" />
        </div>
    </div>

    <div class="vx-row">
        <div class="vx-col sm:w-2/3 w-full ml-auto">
            <vs-button class="mr-3 mb-2" width="100%" @click="saveCrm()">KAYDET</vs-button>
        </div>
    </div>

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
                                <p class="product-name font-medium truncate">{{ tr.KOD }}</p>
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
import DxDateBox from 'devextreme-vue/date-box';
import DatePicker from 'vue2-datepicker';
import 'vue2-datepicker/index.css';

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
import vSelect from 'vue-select'
import axios from "axios";

export default {
    components: {
        DatePicker,
        vSelect,
        DxDateBox,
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
    data() {
        return {
            rules: {
                X: /[02-9]/,
            },
            sections: null,
            sourceOfError: null,
            categoryOne: null,
            categoryTwo: null,
            qualifications: null,
            types: null,
            users: null,
            aciklama: '',
            openCustomer: false,
            customer: null,
            musterI_KOD: "",
            musterI_AD: "",
            selected: "",
            products: "",
            options: [],
            addUnsuitabilityReques: {
                nitelikId: '',
                categoryOneItemsId: '',
                categoryTwoItemsId: '',
                customerName: '',
                customerCode: '',
                stockName: '',
                stockCode: '',
                sectionId: '',
                sourceOfErrorId: '',
                errorDefinition: '',
                amount: '',
                responsive: '',
                answer: '',
                userId: '',
                orderNo: '',
                orderDate: '',
                unsuitabilyAmount: ''
            },
            selectProduct: {},
            responseId: '',
            urlRequest: ''
        };
    },
    watch: {
        selected: function (val, old) {
            if (val != null) {
                this.openCustomer = false;
                this.musterI_KOD = val.KOD;
                this.musterI_AD = val.AD;
            }
        },
    },
    methods: {
        onSearch(search, loading) {
            if (search.length) {
                loading(true);
                this.search(loading, search, this);
            }
        },
        search(loading, search, vm) {
            var request = {
                queryKey: "UygunsuzlukStokAdiAraGetir",
                args: [{
                    key: '@kriter',
                    value: escape(search)
                }],
            };
            this.$http.post(
                "v1/Dynamic/GetAllWithParams",
                request
            ).then(res => {
                vm.options = JSON.parse(res.data.data.dataJson)
                loading(false);
            });
        },
        openCustomerPopup() {
            this.openCustomer = true;
        },
        async getCategoryOne() {
            var response = await this.$http.get("v2/Unsuitability/GetFirstCategories");
            this.categoryOne = response.data.data;
            console.log(this.categoryOne);
        },
        async getCategoryTwo() {
            var response = await this.$http.get("v2/Unsuitability/GetSecondCategories");
            this.categoryTwo = response.data.data;
        },
        async getSections() {
            var response = await this.$http.get("v2/Unsuitability/GetSections");
            this.sections = response.data.data;
        },
        async getSourceOfError() {
            var response = await this.$http.get("v2/Unsuitability/GetSourceOfError");
            this.sourceOfError = response.data.data;
        },
        async GetQualifications() {
            var response = await this.$http.get("v2/Unsuitability/GetQualifications");
            this.qualifications = response.data.data;
        },
        async getCustomers() {
            var response = await this.getDatawithServer("GetCustomers");
            this.customer = JSON.parse(response.data.data.dataJson);
        },
        async getProducts() {
            var response = await this.getDatawithServer("UygunsuzlukStokGetir");
            this.products = JSON.parse(response.data.data.dataJson);
            console.log(this.products);
        },
        async getDatawithServer(code) {
            var response = await this.$http.get("v1/Dynamic/GetAll?queryKey=" + code);
            return response;
        },
        async saveCrm() {
            var request = this.addUnsuitabilityReques;

            if (request.nitelikId == 0 || request.categoryOneItemsId == 0 || request.categoryTwoItemsId == 0 || this.selected == null || request.sectionId == 0 || request.sourceOfErrorId == 0 || request.errorDefinition == "") {
                notify(
                    "zorunlu alanların hepsini eksiksiz doldurun!",
                    "error",
                    1000
                );
                return;
            }

            this.$vs.loading();
            request.customerName = this.selected.AD;
            request.customerCode = this.selected.KOD;

            request.stockName = this.selectProduct.AD;
            request.stockCode = this.selectProduct.KOD;
            request.userId = parseInt(this.users.id);

            request.unsuitabilyAmount = parseFloat(request.unsuitabilyAmount);
            //request.orderDate=moment(request.orderDate).format("dd-MM-yyyy");
            var response = await this.$http.post("v2/Unsuitability/CreateUnsuitability", request);
            this.responseId = response.data.data.id;
            this.setUpload();
            console.log(response);
            notify(
                "Ekleme İşlemi Başarılı Bir Şekilde Gerçekleştirildi",
                "success",
                1000
            );
            this.$vs.loading.close();
        },
        async setUpload() {
            var firmSelected = this.users.firmSelected.split(' - ');
            this.urlRequest = `https://document.d7ksuper.com/api/ApiDocument/ekle?id=${this.responseId}&uygulamaAdi=Uygunsuzluk&firmaAdi=${firmSelected[1]}&UserId=${this.users.id}&documentName=asdasd`;
            console.log(this.$refs.upload.filesx);
            var files=this.$refs.upload.filesx;
            var request=new FormData();
            files.forEach(element => {
                request.append("file",element);
            });

            var response=await axios.post(this.urlRequest,request).then(resp=>console.log(resp));
            //this.$refs.upload.upload();
        }
    },
    created() {
        this.users = JSON.parse(localStorage.getItem("UserData"));
        this.GetQualifications();
        this.getCategoryOne();
        this.getCategoryTwo();
        this.getSections();
        this.getSourceOfError();
        this.getCustomers();
        this.getProducts();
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
