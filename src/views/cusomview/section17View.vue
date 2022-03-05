<template>
<div>

    <div class="vx-row" v-if="comp.key=='UnsuitabilityQualification'">
        <div class="vx-col sm:w-1/4 w-full mb-2">
            <br />
            <vs-input class="w-full" label-placeholder="Nitelik Adı" v-model="addQualificationRequest.name" />
        </div>
        <div class="vx-col sm:w-1/4 w-full mb-2">
            <br />
            <br />
            <vs-button color="danger" style="margin-top: -1% !important; padding: 0.7rem 2rem !important" type="filled" @click="createApi()">Kaydet</vs-button>
        </div>
    </div>

    <div class="vx-row" v-if="comp.key=='UnsuitabilityCategory1'">
        <div class="vx-col sm:w-1/4 w-full mb-2">
            <br />
            <vs-input class="w-full" label-placeholder="Kategori Adı" v-model="addCategory1Request.name" />
        </div>
        <div class="vx-col sm:w-1/4 w-full mb-2">
            <br />
            <br />
            <vs-button color="danger" style="margin-top: -1% !important; padding: 0.7rem 2rem !important" type="filled" @click="createApi()">Kaydet</vs-button>
        </div>
    </div>

    <div class="vx-row" v-if="comp.key=='UnsuitabilityCategory2'">
        <div class="vx-col sm:w-1/4 w-full mb-0 mt-5">
            <br />
            <v-select label="name" label-placeholder="Kategori 1" :options="categoriesOne" :reduce="categori => categori.id" :dir="$vs.rtl ? 'rtl' : 'ltr'" v-model="addCategory2Request.categoryOneItemsId" />
        </div>
        <div class="vx-col sm:w-1/4 w-full mb-2">
            <br />
            <vs-input class="w-full" label-placeholder="Kategori Adı" v-model="addCategory2Request.name" />
        </div>
        <div class="vx-col sm:w-1/4 w-full mb-2">
            <br />
            <br />
            <vs-button color="danger" style="margin-top: -1% !important; padding: 0.7rem 2rem !important" type="filled" @click="createApi()">Kaydet</vs-button>
        </div>
    </div>

    <div class="vx-row" v-if="comp.key=='UnsuitabilitySection'">
        <div class="vx-col sm:w-1/4 w-full mb-2">
            <br />
            <vs-input class="w-full" label-placeholder="Kullanıcı Adı" v-model="addSectionRequest.fullName" />
        </div>
        <div class="vx-col sm:w-1/4 w-full mb-2">
            <br />
            <vs-input class="w-full" label-placeholder="Email Adres" v-model="addSectionRequest.emailAddress" />
        </div>
        <div class="vx-col sm:w-1/4 w-full mb-2">
            <br />
            <vs-input class="w-full" label-placeholder="Bölüm" v-model="addSectionRequest.sectionName" />
        </div>
        <div class="vx-col sm:w-1/4 w-full mb-2">
            <br />
            <br />
            <vs-button color="danger" style="margin-top: -1% !important; padding: 0.7rem 2rem !important" type="filled" @click="createApi()">Kaydet</vs-button>
        </div>
    </div>
    <div class="vx-row" v-if="comp.key=='UnsuitabilityError'">
        <div class="vx-col sm:w-1/4 w-full mb-2">
            <br />
            <vs-input class="w-full" label-placeholder="Hata Kaynağı" v-model="addSourceOfError.name" />
        </div>
        <div class="vx-col sm:w-1/4 w-full mb-2">
            <br />
            <br />
            <vs-button color="danger" style="margin-top: -1% !important; padding: 0.7rem 2rem !important" type="filled" @click="createApi()">Kaydet</vs-button>
        </div>
    </div>

    <vx-card class="mt-base">
        <DxDataGrid class="flex" :data-source="dataSource" 
        width="100%" :columns="columns" :show-borders="true" :show-row-lines="true" 
        :word-wrap-enabled="true" :row-alternation-enabled="true" 
        :allow-column-reordering="true" :allow-column-resizing="true" 
        :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
        :column-auto-width="true" @exporting="onExporting" key-expr="id">
            <DxPaging :page-size="10" />
            <DxPager :show-page-size-selector="true" allowed-page-sizes="10" :show-info="true" />
            <DxColumnFixing :enabled="true" />
            <DxColumnChooser :enabled="true" />
            <DxGroupPanel :visible="true" />
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxGrouping :auto-expand-all="true" />
            <DxExport :enabled="true" :allow-export-selected-data="true" />
            <template #actionCellTemplate="{ data }">
                <div class="flex flex-wrap">
                    <vs-chip color="primary">
                        <vs-avatar icon-pack="feather" icon="icon-edit" @click="selectDetails(data.data)" />
                        <span>Düzenle</span>
                    </vs-chip>
                    <vs-chip color="primary">
                        <vs-avatar icon-pack="feather" icon="icon-delete" @click="selectPopup(data.data.id)" />
                        <span>Sil</span>
                    </vs-chip>
                </div>
            </template>
        </DxDataGrid>
    </vx-card>

    <vs-popup class="holamundo" title="Tezgah Düzenle" height="auto" :active.sync="popupActivo">
        <div v-if="comp.key=='UnsuitabilityQualification'">
            <vs-input class="w-full" label-placeholder="Nitelik Adı" v-model="addQualificationRequest.name" />
            <br />
            <vs-button color="danger" type="filled" @click="createApi()">Güncelle</vs-button>
        </div>
        <div v-if="comp.key=='UnsuitabilityCategory1'">
            <vs-input class="w-full" label-placeholder="Kategori Adı" v-model="addCategory1Request.name" />
            <br />
            <vs-button color="danger" type="filled" @click="createApi()">Güncelle</vs-button>
        </div>
        <div v-if="comp.key=='UnsuitabilityCategory2'">
            <v-select label="name" label-placeholder="Kategori 1" :options="categoriesOne" :reduce="categori => categori.id" :dir="$vs.rtl ? 'rtl' : 'ltr'" v-model="addCategory2Request.categoryOneItemsId" />
            <br />
            <vs-input class="w-full" label-placeholder="Kategori Adı" v-model="addCategory2Request.name" />
            <br />
            <vs-button color="danger" type="filled" @click="createApi()">Güncelle</vs-button>
        </div>
        <div v-if="comp.key=='UnsuitabilitySection'">
            <vs-input class="w-full" label-placeholder="Kullanıcı Adı" v-model="addSectionRequest.fullName" />
            <br />
            <vs-input class="w-full" label-placeholder="Email Adres" v-model="addSectionRequest.emailAddress" />
            <br />
            <vs-input class="w-full" label-placeholder="Bölüm" v-model="addSectionRequest.sectionName" />
            <br />
            <vs-button color="danger" type="filled" @click="createApi()">Güncelle</vs-button>
        </div>
        <div v-if="comp.key=='UnsuitabilityError'">
            <vs-input class="w-full" label-placeholder="Hata Kaynağı" v-model="addSourceOfError.name" />
            <br />
            <vs-button color="danger" type="filled" @click="createApi()">Güncelle</vs-button>
        </div>
    </vs-popup>

    <vs-popup class="holamundo" title="Uyarı" height="auto" :active.sync="popupDeleteBench">
        <div class="text" style=" margin:5% !important;">
            <p style="text-align:center !important;"> <b> Silme İşlemi Yapmak İstediğinize Emin Misiniz?</b></p>
        </div>

        <div class="vx-row" style=" margin:5% !important;">
            <div class="vx-col sm:w-1/2 w-full">
                <vs-button color="success" type="border" class="w-full" @click="deteleApi()">Evet</vs-button>

            </div>
            <div class="vx-col sm:w-1/2 w-full">
                <vs-button class="w-full" color="danger" type="border" @click="()=>{popupDeleteBench=true}">Hayır</vs-button>
            </div>
        </div>

    </vs-popup>

</div>
</template>

<style scoped>
.right {
    float: right;
}
</style>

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
    DxSorting,
    DxPaging
} from "devextreme-vue/data-grid";
import { exportDataGrid } from "devextreme/excel_exporter";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
import DxButton from "devextreme-vue/button";
import CrmAdded from "../cusomview/crmAdded";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import vSelect from 'vue-select'
import unsibilityImageView from './unsibilityImageView';
export default {
    props: ["url", "comp"],
    components: {
        vSelect,
        unsibilityImageView,
        DxPopup,
        DxScrollView,
        DxSorting,
        DxButton,
        DxDataGrid,
        DxColumn,
        DxExport,
        DxSelection,
        DxGroupPanel,
        DxGrouping,
        DxFilterRow,
        DxLoadPanel,
        DxMasterDetail,
        "crm-added": CrmAdded,
        DxColumnFixing,
        DxStateStoring,
        DxHeaderFilter,
        DxFilterPanel,
        DxColumnChooser,
        DxPager,
        DxPaging
    },
    data() {
        return {
            popupDeleteBench: false,
            url: "",
            columns: [
                { dataField: "id", caption: "Referans" },
                { dataField: "orderDate", caption: "Sipariş Tarihi" },
                { dataField: "orderNo", caption: "Sipariş Numarası" },
                { dataField: "customerCode", caption: "Müşteri Kodu" },
                { dataField: "customerName", caption: "Müşteri Adı" },
                { dataField: "stockCode", caption: "Ürün Kodu" },
                { dataField: "stockName", caption: "Ürün Adı" },
                { dataField: "errorDefinition", caption: "Hata Açıklaması" },
                { dataField: "categoryOneItems", caption: "Kategori", cellTemplate: 'categoryOneItems' },
                { dataField: "categoryTwoItems", caption: "Kategori 2", cellTemplate: 'categoryTwoItems' },
                { dataField: "nitelik", caption: "Nitelik", cellTemplate: 'nitelik' },
                { dataField: "section", caption: "Section", cellTemplate: 'section' },
                { dataField: "sourceOfError", caption: "Hata Kaynağı", cellTemplate: 'sourceOfError' }
            ],
            categoriesOne: [],
            dataSource: null,
            isMaster: false,
            addQualificationRequest: {
                name: ''
            },
            addCategory1Request: {
                name: ''
            },
            addCategory2Request: {
                name: '',
                categoryOneItemsId: ''
            },
            addSectionRequest: {
                sectionName: '',
                fullName: '',
                emailAddress: ''
            },
            addSourceOfError: {
                name: ''
            },
            popupActivo: false,
            removeItem: ''
        };
    },
    methods: {
        onExporting(e) {
            const workbook = new ExcelJS.Workbook();
            const worksheet = workbook.addWorksheet("Data");
            exportDataGrid({
                component: e.component,
                worksheet: worksheet,
                autoFilterEnabled: true
            }).then(function () {
                workbook.xlsx.writeBuffer().then(function (buffer) {
                    saveAs(
                        new Blob([buffer], {
                            type: "application/octet-stream"
                        }),
                        "DataGrid.xlsx"
                    );
                });
            });
            e.cancel = true;
        },
        async initData() {
            this.$vs.loading();
            var response = await this.$http.get(this.url);
            this.dataSource = response.data.data;
            this.$vs.loading.close();
        },
        async createApi() {
            this.$vs.loading();
            if (this.comp.key == 'UnsuitabilityQualification') {
                if (this.addQualificationRequest.name != "") {
                    await this.$http.post("v2/Unsuitability/CreateQualifications", this.addQualificationRequest);
                }
            }
            if (this.comp.key == 'UnsuitabilityCategory1') {
                if (this.addCategory1Request.name != "")
                    await this.$http.post("v2/Unsuitability/CreateFirstCategories", this.addCategory1Request);
            }
            if (this.comp.key == 'UnsuitabilityCategory2') {
                if (this.addCategory2Request.categoryOneItemsId != 0 && this.addCategory2Request.name != "")
                    await this.$http.post("v2/Unsuitability/CreateSecondCategories", this.addCategory2Request);
            }
            if (this.comp.key == 'UnsuitabilitySection') {
                if (this.addSectionRequest.sectionName != "" && this.addSectionRequest.fullName != "" && this.addSectionRequest.emailAddress != "")
                    await this.$http.post("v2/Unsuitability/CreateSections", this.addSectionRequest);
            }
            if (this.comp.key == 'UnsuitabilityError') {
                if (this.addSourceOfError.name != "")
                    await this.$http.post("v2/Unsuitability/CreateSourceOfError", this.addSourceOfError);
            }
            this.popupActivo = false;
            this.initData();
            this.$vs.loading.close();
        },
        selectDetails(item) {
            console.log(item);
            if (this.comp.key == 'UnsuitabilityQualification') {
                this.addQualificationRequest = item;
            }
            if (this.comp.key == 'UnsuitabilityCategory1') {
                this.addCategory1Request = item;
            }
            if (this.comp.key == 'UnsuitabilityCategory2') {
                this.addCategory2Request = item;
                this.addCategory2Request.categoryOneItemsId = item.categoryOneItemsId;
            }
            if (this.comp.key == 'UnsuitabilitySection') {
                this.addSectionRequest = item;
            }
            if (this.comp.key == 'UnsuitabilityError') {
                this.addSourceOfError = item;
            }
            this.popupActivo = true;
        },
        selectPopup(item) {
            this.removeItem = item;
            this.popupDeleteBench = true;
        },
        async deteleApi() {
            this.$vs.loading();
            if (this.comp.key == 'UnsuitabilityQualification') {
                await this.$http.get("v2/Unsuitability/DeleteQualifications?id=" + this.removeItem);
            }
            if (this.comp.key == 'UnsuitabilityCategory1') {
                await this.$http.get("v2/Unsuitability/DeleteFirstCategories?id=" + this.removeItem);
            }
            if (this.comp.key == 'UnsuitabilityCategory2') {
                await this.$http.get("v2/Unsuitability/DeleteSecondCategories?id=" + this.removeItem);
            }
            if (this.comp.key == 'UnsuitabilitySection') {
                await this.$http.get("v2/Unsuitability/DeleteSections?id=" + this.removeItem);
            }
            if (this.comp.key == 'UnsuitabilityError') {
                await this.$http.get("v2/Unsuitability/DeleteSourceOfError?id=" + this.removeItem);
            }
            this.popupDeleteBench = false;
            this.initData();
            this.$vs.loading.close();
        }
    },
    async created() {
        console.log(this.comp);
        if (this.comp.key == 'UnsuitabilityQualification') {
            this.columns = [
                { dataField: "id", caption: "Referans", width: 100 },
                { dataField: "name", caption: "Nitelik Adı" },
                { dataField: "action", caption: "İşlemler", cellTemplate: 'actionCellTemplate', width: 200 }
            ];
        }
        if (this.comp.key == 'UnsuitabilityCategory1') {
            this.columns = [
                { dataField: "id", caption: "Referans", width: 100 },
                { dataField: "name", caption: "Kategori Adı" },
                { dataField: "action", caption: "İşlemler", cellTemplate: 'actionCellTemplate', width: 200 }
            ];
        }
        if (this.comp.key == 'UnsuitabilityCategory2') {
            this.columns = [
                { dataField: "id", caption: "Referans", width: 100 },
                { dataField: "categoryOneItems.name", caption: "Kategori 1 Adı" },
                { dataField: "name", caption: "Kategori Adı" },
                { dataField: "action", caption: "İşlemler", cellTemplate: 'actionCellTemplate', width: 200 }
            ];
            var response = await this.$http.get("v2/Unsuitability/GetFirstCategories");
            this.categoriesOne = response.data.data;
        }
        if (this.comp.key == 'UnsuitabilitySection') {
            this.columns = [
                { dataField: "id", caption: "Referans", width: 100 },
                { dataField: "fullName", caption: "Kullanıcı Adı" },
                { dataField: "emailAddress", caption: "Email Adres" },
                { dataField: "sectionName", caption: "Bölüm" },
                { dataField: "action", caption: "İşlemler", cellTemplate: 'actionCellTemplate', width: 200 }
            ];
        }
        if (this.comp.key == 'UnsuitabilityError') {
            this.columns = [
                { dataField: "id", caption: "Referans", width: 100 },
                { dataField: "name", caption: "Hata Kaynağı" },
                { dataField: "action", caption: "İşlemler", cellTemplate: 'actionCellTemplate', width: 200 }
            ];
        }
        this.initData();
    }
};
</script>
