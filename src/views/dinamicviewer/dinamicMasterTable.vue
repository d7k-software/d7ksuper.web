<template>
<div>
    <div class="flex flex-wrap right" v-if="1 == 2">
        <div class="btn-group">
            <vs-button type="filled" @click="pagination(30)">30 GÜN</vs-button>
            <vs-button type="filled" @click="pagination(90)">3 AY</vs-button>
            <vs-button type="filled" @click="pagination(365)">1 YIL</vs-button>
            <vs-button type="filled" @click="pagination(0)">TÜMÜ</vs-button>
        </div>
    </div>
    <DxDataGrid :data-source="dataSource" width="100%" 
    :columns="columns" :show-borders="true" :show-row-lines="true" 
    :word-wrap-enabled="true" :row-alternation-enabled="true"
    :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50" 
    :allow-column-reordering="true" :allow-column-resizing="true" 
    :column-auto-width="true" @exporting="onExporting" key-expr="ID">
        <DxPaging :page-size="10" />
        <DxPager :show-page-size-selector="true" allowed-page-sizes="10" :show-info="true" />
        <DxColumnFixing :enabled="true" />
        <DxStateStoring :enabled="true" type="custom" storage-key="storage" :customSave="saveLayout" />
        <DxColumnChooser :enabled="true" />
        <DxGroupPanel :visible="true" />
        <DxHeaderFilter :visible="true" />
        <DxFilterRow :visible="true" />
        <DxFilterPanel :visible="true" />
        <DxGrouping :auto-expand-all="true" />
        <DxExport :enabled="true" :allow-export-selected-data="true" />
        <DxMasterDetail :enabled="isMaster" template="masterDetailTemplate" />
        <template #masterDetailTemplate="{ data: employee }" v-if="isMaster">
            <DetailTemplate :template-data="employee" :subData="dataSub" :columns="columns" />
        </template>
        <template #ppriceTemplate="{ data }">
            <div class="flex flex-wrap">
                <vs-chip color="primary">
                    <vs-avatar icon-pack="feather" icon="icon-clipboard" @click="openPendingPrice(data)" />
                    <span>DETAY</span>
                </vs-chip>
            </div>
        </template>
        <template #purchaseRequisitionTemplate="{ data }">
            <div class="flex flex-wrap">
                <vs-chip color="primary">
                    <vs-avatar icon-pack="feather" icon="icon-clipboard" @click="openPurchaseRequisitionDetail(data)" />
                    <span>DETAY</span>
                </vs-chip>
            </div>
        </template>
        <template #pOrderTemplate="{ data }">
            <div class="flex flex-wrap">
                <vs-chip color="primary">
                    <vs-avatar icon-pack="feather" icon="icon-clipboard" @click="openOrderPrice(data)" />
                    <span>DETAY</span>
                </vs-chip>
            </div>
        </template>
        <template #stlmTemplate="{ data }">
            <div class="flex flex-wrap">
                <vs-chip color="primary">
                    <vs-avatar icon-pack="feather" icon="icon-clipboard" @click="openPandingPurchases(data)" />
                    <span>DETAY</span>
                </vs-chip>
            </div>
        </template>
        <template #chbStatus="{ data }">
            <div>
                <span v-if="data.data.DURUM == 'Borçlu Hesap'" class="flex items-center px-2 py-1 rounded">
                    <div class="h-3 w-3 rounded-full mr-2 bg-danger"></div>
                    BORÇLU HESAP
                </span>
                <span v-if="data.data.DURUM == 'Alacaklı Hesap'" class="flex items-center px-2 py-1 rounded">
                    <div class="h-3 w-3 rounded-full mr-2 bg-success"></div>
                    ALACAKLI HESAP
                </span>
            </div>
        </template>
        <template #crmStatus="{ data }">
            <div class="flex flex-wrap">
                <div class="btn-group flex-1">
                    <span v-if="data.data.SUREC_STATUSU == ' '" class="flex items-center px-2 py-1 rounded">
                        <div class="h-3 w-3 rounded-full mr-2 bg-dark"></div>
                        DEVAM EDİYOR
                    </span>
                    <span v-if="data.data.SUREC_STATUSU == '1'" class="flex items-center px-2 py-1 rounded">
                        <div class="h-3 w-3 rounded-full mr-2 bg-success"></div>
                        BAŞARILI
                    </span>
                    <span v-if="data.data.SUREC_STATUSU == '2'" class="flex items-center px-2 py-1 rounded">
                        <div class="h-3 w-3 rounded-full mr-2 bg-danger"></div>
                        BAŞARISIZ
                    </span>
                    <span v-if="data.data.SUREC_STATUSU == '3'" class="flex items-center px-2 py-1 rounded">
                        <div class="h-3 w-3 rounded-full mr-2 bg-warning"></div>
                        ERTELENDİ
                    </span>
                </div>
                <!-- <DxButton v-if="data.data.SUREC_STATUSU == ' '" width="100%" text="Devam Ediyor" style="background: #ffc93c; color: white" type="normal" styling-mode="contained" />
                <DxButton v-if="data.data.SUREC_STATUSU == '1'" width="100%" text="Başarılı" type="success" styling-mode="contained" />
                <DxButton v-if="data.data.SUREC_STATUSU == '2'" width="100%" text="Başarısız" type="danger" styling-mode="contained" />
                <DxButton v-if="data.data.SUREC_STATUSU == '3'" width="100%" text="Ertelendi" style="background: #616161; color: white" type="normal" styling-mode="contained" /> -->
            </div>
        </template>
        <template #crmTemplate="{ data }">
            <div v-if="data.data.SUREC_STATUSU == ' '">
                <div class="flex flex-wrap">
                    <vs-chip color="primary" v-if="data.data.SUREC_STATUSU == ' '">
                        <vs-avatar icon-pack="feather" icon="icon-plus" @click="openNew(data)" />
                        <span>Ekle</span>
                    </vs-chip>
                    <vs-chip color="primary">
                        <vs-avatar icon-pack="feather" icon="icon-send" @click="endTask(data)" />
                        <span>Sonlandır</span>
                    </vs-chip>
                </div>
            </div>
        </template>
    </DxDataGrid>

    <vs-popup class="holamundo" title="YENİ SATIŞ AKTİVİTESİ" fullscreen style="heigth:auto" :active.sync="openCustomer">
        <crm-added :mainActivityNo="selected" :selected="selectedMusteri" v-on:addedCrmEvent="addedCrm" />
    </vs-popup>

    <!-- <DxPopup :visible.sync="openCustomer" :drag-enabled="true" :show-title="true" title="YENİ SATIŞ AKTİVİTESİ" :close-on-outside-click="true">
        <template #content>
            <DxScrollView width="100%" height="100%">
                <crm-added :mainActivityNo="selected" :selected="selectedMusteri" v-on:addedCrmEvent="addedCrm" />
            </DxScrollView>
        </template>
    </DxPopup> -->
    <vs-popup title="SÜREÇ NASIL TAMAMLANDI ?" :active.sync="taskEndPopup">
        <div>
            <div class="vx-row p-5">
                <vs-button color="success" style="width: 100%" type="filled" @click="statusChanged('1')">Başarılı</vs-button>
            </div>
            <div class="vx-row pr-5 pl-5 pb-5">
                <vs-button color="danger" style="width: 100%" type="filled" @click="statusChanged('2')">Başarısız</vs-button>
            </div>
            <div class="vx-row pr-5 pl-5 pb-5">
                <vs-button color="warning" style="width: 100%" type="filled" @click="statusChanged('3')">Ertelendi</vs-button>
            </div>
        </div>
    </vs-popup>

    <vs-popup fullscreen title="DETAYLAR" :active.sync="purchaseRequisitionPopupShow">
        <div style="margin:10px;">
            <div class="btn-group" style="margin-bottom:15px;">
                <vs-button color="primary" type="filled" @click="
                    acceptPurchaseRequisition(selectedPurchaseRequisitionId)
                  ">ONAYLA</vs-button>
                <vs-button color="warning" type="filled" @click="
                    editPurchaseRequisition(selectedPurchaseRequisitionId)
                  ">MESAJ</vs-button>
            </div>

            <DxDataGrid :data-source="requisitionDetails" :show-borders="true" :allow-column-reordering="false" :show-row-lines="true" :word-wrap-enabled="true" :allow-column-resizing="false" :column-auto-width="false">
                <DxSorting mode="none" />
                <DxColumn data-field="productCode" caption="Stok Kodu" />
                <DxColumn data-field="productName" caption="Stok Adı" />
                <DxColumn data-field="unitStr" alignment="right" caption="Miktar" />
                <DxColumn data-field="priceStr" alignment="right" caption="Birim Fiyat" />
                <DxColumn data-field="amountStr" alignment="right" caption="Toplam Fiyat" />
                <DxColumn data-field="deliveryDate" data-type="date" caption="Teslim Tarihi" />
                <DxColumn :min-width="250" data-field="description" date-type="string" caption="Açıklama" />
            </DxDataGrid>
        </div>

    </vs-popup>

    <vs-popup title="Talep Düzenleme" acceptText="Kaydet" cancelText="Vazgeç" @cancel="val = ''" @accept="sendEditPurchaseRequisition" :active.sync="purchaseRequisitionEditPopupShow">
        <div class="con-exemple-prompt">
            Açıklama
            <vs-textarea v-model="val" />
            <vs-button color="primary" type="filled" @click="sendEditPurchaseRequisition">GÖNDER</vs-button>
        </div>
    </vs-popup>
    <vs-popup fullscreen title="DETAYLAR" :active.sync="openPandingPurchasesPopup">
        <div style="width: 100%">
            <div class="btn-group" style="margin-bottom:15px">
                <vs-button color="primary" type="filled" v-if="pendingOnayButton" @click="acceptPandingPurchases(selectedPandingPush)">ONAYLA</vs-button>
                <vs-button color="warning" type="filled" v-if="pendingMesajButton" @click="openPandingEditingPurchases(selectedPandingPush)">MESAJ</vs-button>
            </div>
            <vs-collapse accordion style="width: 100%" type="border">
                <vs-collapse-item icon-arrow="arrow_drop_down" v-for="detay in pandingDetails" :key="detay.KOD">
                    <div slot="header">
                        <vs-row>
                            <vs-col vs-w="2" style="height: 0px">
                                <vs-chip id="avrt_danger" color="danger" v-if="detay.OR_FIYAT < detay.S3_FIYAT">
                                </vs-chip>
                                <vs-chip id="avrt_success" color="success" v-if="detay.OR_FIYAT > detay.S3_FIYAT">
                                </vs-chip>
                                <vs-chip id="avrt_warning" color="warning" v-if="detay.OR_FIYAT == detay.S3_FIYAT">
                                </vs-chip>
                            </vs-col>
                            <vs-col vs-w="7">
                                <span style="font-size: 16px; font-weight: bold">{{
                    detay.KOD_AD
                  }}</span>
                            </vs-col>
                            <vs-col vs-w="3">
                                <span style="font-size: 16px; font-weight: bold">{{ detay.OR_TUTAR_FORMATED }} {{ detay.PRICEUNIT }}</span>
                            </vs-col>
                        </vs-row>
                    </div>
                    <vs-row style="padding:15px">
                        <vs-table style="width:100%" stripe>
                            <template slot="header">
                                <h3>
                                    <span style="font-size: 16px; font-weight: bold;margin:15px">Son Alımlar</span>
                                </h3>
                            </template>
                            <template slot="thead">
                                <vs-th></vs-th>
                                <vs-th><span style="text-align: end; width: 100%">
                                        SON ALIM 3</span></vs-th>
                                <vs-th><span style="text-align: end; width: 100%">
                                        SON ALIM 2</span></vs-th>
                                <vs-th><span style="text-align: end; width: 100%">
                                        SON ALIM 1</span></vs-th>
                                <vs-th><span style="text-align: end; width: 100%">
                                        SİPARİŞ</span></vs-th>
                            </template>
                            <template>
                                <vs-tr>
                                    <vs-td> Teslim Tarihi </vs-td>
                                    <vs-td style="text-align: end">
                                        {{ detay.S3_YILAY | moment("DD.MM.YYYY") }}
                                    </vs-td>
                                    <vs-td style="text-align: end">
                                        {{ detay.S2_YILAY | moment("DD.MM.YYYY") }}
                                    </vs-td>
                                    <vs-td style="text-align: end">
                                        {{ detay.S1_YILAY | moment("DD.MM.YYYY") }}
                                    </vs-td>
                                    <vs-td style="text-align: end">
                                        {{ detay.RTESTARIH | moment("DD.MM.YYYY") }}
                                    </vs-td>
                                </vs-tr>
                                <vs-tr>
                                    <vs-td> Miktar </vs-td>
                                    <vs-td style="text-align: end">
                                        {{ detay.S3_MIKTAR }}
                                    </vs-td>
                                    <vs-td style="text-align: end">
                                        {{ detay.S2_MIKTAR }}
                                    </vs-td>
                                    <vs-td style="text-align: end">
                                        {{ detay.S1_MIKTAR }}
                                    </vs-td>
                                    <vs-td style="text-align: end">
                                        {{ detay.SF_MIKTAR_FORMATED }}
                                    </vs-td>
                                </vs-tr>
                                <vs-tr>
                                    <vs-td> Birim Fiyatı </vs-td>
                                    <vs-td style="text-align: end">
                                        {{ detay.S3_FIYAT }} {{ detay.S1_FIYAT_UNIT }}
                                    </vs-td>
                                    <vs-td style="text-align: end">
                                        {{ detay.S2_FIYAT }} {{ detay.S1_FIYAT_UNIT }}
                                    </vs-td>
                                    <vs-td style="text-align: end">
                                        {{ detay.S1_FIYAT }} {{ detay.S1_FIYAT_UNIT }}
                                    </vs-td>
                                    <vs-td style="text-align: end">
                                        {{ detay.OR_FIYAT_FORMATED }}
                                        {{ detay.PRICEUNIT }}
                                    </vs-td>
                                </vs-tr>
                            </template>
                        </vs-table>
                    </vs-row>

                    <vs-row style="padding:15px">
                        <vs-table style="width:100%;" stripe>
                            <template slot="header">
                                <h3>
                                    <span style="font-size: 16px; font-weight: bold;margin:15px">Son Teklifler</span>
                                </h3>
                            </template>
                            <template slot="thead">
                                <vs-th></vs-th>
                                <vs-th><span style="text-align: end; width: 100%">
                                        TEKLİF 3</span></vs-th>
                                <vs-th><span style="text-align: end; width: 100%">
                                        TEKLİF 2</span></vs-th>
                                <vs-th><span style="text-align: end; width: 100%">
                                        TEKLİF 1</span></vs-th>
                            </template>
                            <template>
                                <vs-tr>
                                    <vs-td> AD </vs-td>
                                    <vs-td style="text-align: end">
                                        {{ detay.T3AD }}
                                    </vs-td>
                                    <vs-td style="text-align: end">
                                        {{ detay.T2AD }}
                                    </vs-td>
                                    <vs-td style="text-align: end">
                                        {{ detay.T1AD }}
                                    </vs-td>
                                </vs-tr>
                                <vs-tr>
                                    <vs-td> FIYAT </vs-td>
                                    <vs-td style="text-align: end">
                                        {{ detay.T3T_FORMATED }}
                                    </vs-td>
                                    <vs-td style="text-align: end">
                                        {{ detay.T2T_FORMATED }}
                                    </vs-td>
                                    <vs-td style="text-align: end">
                                        {{ detay.T1T_FORMATED }}
                                    </vs-td>
                                </vs-tr>
                            </template>
                        </vs-table>
                    </vs-row>
                </vs-collapse-item>
            </vs-collapse>
        </div>

        <vs-popup title="Sipariş Düzenleme" acceptText="Kaydet" cancelText="Vazgeç" @cancel="val = ''" @accept="acceptEditPandingPurchases" :active.sync="activePrompt">
            <div class="con-exemple-prompt">
                Açıklama
                <vs-textarea v-model="val" />
                <vs-button color="primary" type="filled" @click="acceptEditPandingPurchases">GÖNDER</vs-button>
            </div>
        </vs-popup>
    </vs-popup>
    <vs-popup title="Sipariş Düzenleme" acceptText="Kaydet" cancelText="Vazgeç" @cancel="val = ''" @accept="acceptEditPandingPurchases" :active.sync="activePrompt">
        <div class="con-exemple-prompt">
            Açıklama
            <vs-textarea v-model="val" />
            <vs-button color="primary" type="filled" @click="acceptEditPandingPurchases">GÖNDER</vs-button>
        </div>
    </vs-popup>
</div>
</template>

<style>
/* .con-vs-popup.fullscreen .vs-popup {
    width: 1250px !important;
    height: 90%; 
} */
</style><style scoped>
#avrt_danger {
    background-image: url("../../assets/images/ic_lowlabel.svg") !important;
    background-repeat: no-repeat !important;
    background-size: 100% 100% !important;
}

#avrt_success {
    background-image: url("../../assets/images/ic_highlabel.svg") !important;
    background-repeat: no-repeat !important;
    background-size: 100% 100% !important;
}

#avrt_warning {
    background-image: url("../../assets/images/ic_stabillabel.svg") !important;
    background-repeat: no-repeat !important;
    background-size: 100% 100% !important;
}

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
import DetailTemplate from "./dinamicTableDetails.vue";
import DxButton from "devextreme-vue/button";
import CrmAdded from "../cusomview/crmAdded";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import notify from "devextreme/ui/notify";

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

export default {
    props: ["url","comp"],
    components: {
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
        DetailTemplate,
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
            lastPagination: 30,
            url: "",
            columns: null,
            dataSource: null,
            dataSub: null,
            isMaster: false,
            openCustomer: false,
            selected: "",
            selectedMusteri: null,
            taskEndPopup: false,
            selectedEndTask: [],
            status: [],
            sureC_STAT: "",
            openPandingPurchasesPopup: false,
            purchaseRequisitionPopupShow: false,
            openPandingPricePopup: false,
            pandingDetails: [],
            requisitionDetails: [],
            activePrompt: false,
            val: "",
            pandingPricesDetails: [],
            selectedPandingPush: [],
            selectedPurchaseRequisitionId: "",
            pendingOnayButton: false,
            pendingMesajButton: false,
            type: 'shadow',
            purchaseRequisitionEditPopupShow: false,
        };
    },
    methods: {
        async pagination(page) {
            var newUrl = this.url.replace(this.lastPagination, page);
            this.lastPagination = page;
            this.url = newUrl;
            this.initData();
            console.log(newUrl);
        },
        addedCrm(status) {
            this.openCustomer = false;
            this.initData();
        },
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
        openNew(data) {
            this.selected = data.data.ID;
            this.openCustomer = true;
            this.selectedMusteri = {
                KOD: data.data.MUSTERI_KOD,
                AD: data.data.MUSTERI_AD
            };
        },
        async openPurchaseRequisitionDetail(data) {
            this.purchaseRequisitionPopupShow = true;
            var response = await this.$http.get(
                "PurchaseRequisition/GetPurchaseRequisitionDetail?evrakNo=" +
                data.data.ID
            );
            this.selectedPurchaseRequisitionId = data.data.ID;
            this.requisitionDetails = response.data.result;
        },
        async acceptPurchaseRequisition(data) {
            this.purchaseRequisitionPopupShow = false;
            this.$vs.dialog({
                type: "confirm",
                color: "danger",
                title: `Talep Onaylama`,
                text: "Bu talebi onaylamak istediğinizden emin misiniz?",
                acceptText: "Onayla",
                cancelText: "Vazgeç",
                accept: async () => {
                    this.$vs.loading();
                    var response = await this.$http.get(
                        "PurchaseRequisition/AcceptPurchaseRequisition?evrakNo=" + data
                    );
                    this.$vs.loading.close();
                    notify("Satın alma talebi onaylandı.", "success", 1500);
                    this.initData();
                }
            });
        },
        async editPurchaseRequisition(data) {
            this.purchaseRequisitionPopupShow = false;
            this.purchaseRequisitionEditPopupShow = true;
        },
        async sendEditPurchaseRequisition(data) {
            this.$vs.loading();
            var response = await this.$http.get(
                "PurchaseRequisition/EditPurchaseRequisition?evrakNo=" +
                this.selectedPurchaseRequisitionId +
                "&description=" +
                this.val
            );
            this.purchaseRequisitionEditPopupShow = false;
            this.$vs.loading.close();
            notify("Mesajınız gönderildi.", "success", 1500);
            this.initData();
        },
        openPandingEditingPurchases(data) {
            this.activePrompt = true;
        },
        async openPendingPrice(data) {
            let routeData = this.$router.resolve({
                name: "priceList",
                query: { Id: data.data.ID }
            });
            console.log(routeData.href);
            window.open(routeData.href, "_parent");

            /*
                  var response = await this.$http.get(
                    "Purchasing/GetPendingPriceDetail?evrakNo=" + data.data.ID
                  );
                  var v_data = eval(response.data.data.dataJson);
                  console.log(v_data);
                  this.pandingPricesDetails = v_data;
                  this.openPandingPricePopup = true;
                  */
        },
        async openOrderPrice(data) {
            let routeData = this.$router.resolve({
                name: "orderList",
                query: { Id: data.data.ID }
            });
            window.open(routeData.href, "_parent");

            /*
                  var response = await this.$http.get(
                    "Purchasing/GetPendingPriceDetail?evrakNo=" + data.data.ID
                  );
                  var v_data = eval(response.data.data.dataJson);
                  console.log(v_data);
                  this.pandingPricesDetails = v_data;
                  this.openPandingPricePopup = true;
                  */
        },
        async openPandingPurchases(data) {
            this.$vs.loading();
            this.selectedPandingPush = data.data;
            console.log(data.data.EVRAKNO);
            var response = await this.$http.get(
                "v1/Purchasing/GetPurchasesDetail?evrakNo=" + data.data.EVRAKNO
            );
            this.pandingDetails = JSON.parse(response.data.data.dataJson);
            this.openPandingPurchasesPopup = true;
            this.$vs.loading.close();
        },
        async acceptPandingPurchases(data) {
            this.openPandingPurchasesPopup = false;
            this.$vs.dialog({
                type: "confirm",
                color: "danger",
                title: `Sipariş Onaylama`,
                text: "Bu Siparişi onaylamak istediğinizden emin misiniz?",
                acceptText: "Onayla",
                cancelText: "Vazgeç",
                accept: async () => {
                    this.$vs.loading();
                    var response = await this.$http.post(
                        "v1/Purchasing/PurchaseConfirmation", {
                            evrakNo: data.EVRAKNO
                        }
                    );
                    this.$vs.loading.close();
                    this.initData();
                }
            });
        },
        async acceptEditPandingPurchases() {
            this.$vs.loading();
            var response = await this.$http.post("v1/Purchasing/PurchaseEdit", {
                evrakNo: this.selectedPandingPush.EVRAKNO,
                message: this.val
            });
            this.activePrompt = false;
            this.$vs.loading.close();
            this.initData();
        },
        endTask(endTask) {
            this.taskEndPopup = true;
            this.selectedEndTask = endTask.data;
        },
        async statusChanged(newStatus) {
            this.$vs.loading();
            var request = {
                erpFolder: "",
                id: this.selectedEndTask.ID,
                sureC_STAT: newStatus
            };
            var response = await this.$http.post(
                "v1/Crm/FinishSalesActivity",
                request
            );
            console.log(response);
            if (response.data.data) {
                notify("İşlem Başarıyla Sonlandırıldı", "success", 1500);
                this.selectedEndTask.SUREC_STATUSU = newStatus;
            } else {
                notify(
                    "Bir hata oluştu,Lütfen daha sonra tekrar deneyin.",
                    "error",
                    1500
                );
            }
            this.taskEndPopup = false;
            this.$vs.loading.close();
        },
        async getStatus() {
            var response = await this.$http.get(
                "v1/Dynamic/GetAll?queryKey=GetStats"
            );
            this.status = JSON.parse(response.data.data.dataJson);
        },
        async saveLayout(state) {
            state.columns.forEach(element => {
                var column_custom_ref = this.columns.filter(
                    x => x.dataField == element.dataField
                )[0];
                if (column_custom_ref.cellTemplate != null)
                    element.cellTemplate = column_custom_ref.cellTemplate;
                if (column_custom_ref.format != null)
                    element.format = column_custom_ref.format;
                if (column_custom_ref.minWidth != null)
                    element.minWidth = column_custom_ref.minWidth;
                if (column_custom_ref.maxWidth != null)
                    element.maxWidth = column_custom_ref.maxWidth;
                if (column_custom_ref.caption != null)
                    element.caption = column_custom_ref.caption;
            });
            var compId = this.comp.key;//this.$route.params.paramsId;
            var request = {
                userId: "0",
                componentKey: compId,
                settingText: JSON.stringify(state.columns)
            };
            var response = await this.$http.post(
                "v1/UserSetting/AddSettingByComponent",
                request
            );
        },
        async initData() {
            this.openPandingPurchasesPopup = false;
            this.$vs.loading();
            var response = await this.$http.get(this.url);
            this.columns = eval(response.data.data.userSetting);
            this.dataSource = JSON.parse(response.data.data.dataJson);
            if (this.dataSource.length > 0 && this.dataSource[0].REFTEXT01 != null) {
                if (
                    this.dataSource[0].REFTEXT01.includes("MAIN") ||
                    this.dataSource[0].REFTEXT01.includes("SUB")
                ) {
                    this.dataSub = this.dataSource.filter(x =>
                        x.REFTEXT01.includes("SUB")
                    );
                    this.dataSource = this.dataSource.filter(x =>
                        x.REFTEXT01.includes("MAIN")
                    );
                    this.isMaster = true;
                }
            }
            this.getStatus();
            this.$vs.loading.close();
            // var keyNames = Object.keys(response.data[0]);
            // this.columns = [];
            // keyNames.forEach(colum => {
            //     this.columns.push(colum);
            // });
            // this.dataSource = response.data;
            // console.log(keyNames);
        }
    },
    async created() {
        var compId = this.$route.params.paramsId;
        if (compId == "GetPendingPurchases") {
            var menus = JSON.parse(localStorage.getItem("UserMenu"));
            var mapped = [];
            menus.forEach(menu => {
                mapped.push(...menu.pages);
            });

            this.active_pages = mapped.filter(x => x.key == compId)[0];
            if (this.active_pages != null) {
                var components = this.active_pages.components;
                if (components.filter(x => x.key == "AddPendingPurchase") != null) {
                    this.pendingOnayButton = true;
                }
                if (components.filter(x => x.key == "EditPendingPurchase") != null) {
                    this.pendingMesajButton = true;
                }
            }
        }
        this.initData();
    }
};
</script>
