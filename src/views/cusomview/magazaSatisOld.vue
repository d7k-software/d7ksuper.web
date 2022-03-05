<template>
  <div>
    <form-wizard
      color="rgba(var(--vs-primary), 1)"
      :title="null"
      :subtitle="null"
      finishButtonText="Siparişi Kaydet"
      nextButtonText="Siparişi Tamamla"
      backButtonText="Geri"
      shape="circle"
      stepSize="sm"
      @on-complete="orderSave"
    >
      <tab-content
        title="Sipariş Bilgileri"
        class="mb-5"
        icon="feather icon-shopping-cart"
      >
        <div class="vx-row">
          <!-- tabloAdi="GECOUST" kosul="CARGK3" :veriler="grup1Veriler" -->

          <div class="vx-col w-full lg:w-2/3">
            <vx-card class="mt-base">
              <div class="vx-row w-full">
                <div class="vx-col w-full">
                  <div class="vx-row w-full">
                    <div class="vx-col sm:w-2/5 w-full">
                      <div class="w-full">
                        <span>Barkod</span>
                      </div>
                      <vs-input
                        v-model="kriterler.barkod"
                        label=""
                        icon-no-border
                        ref="barkodGirisi"
                        class="w-full"
                        icon="icon-align-justify"
                        icon-pack="feather"
                        autocomplete="nope"
                        @change="barkodCikis"
                        v-on:focus="setFocus(true)"
                        v-on:blur="setFocus(false)"
                      />
                      <div
                        class="
                          con-text-validation
                          span-text-validation-danger
                          vs-input--text-validation-span
                        "
                      >
                        <span class="span-text-validation"> . </span>
                      </div>
                    </div>
                    <div class="vx-col sm:w-3/5 w-full">
                      <div class="w-full">
                        <span>Stok Kodu / Stok Adı ile Arama </span>
                      </div>
                      <div class="w-full">
                        <v-select
                          label="AD"
                          @input="kodAdSourceCikis"
                          :filterable="false"
                          :options="options"
                          :getOptionLabel="(options) => options.AD"
                          @search="onSearch"
                          v-model="kriterler.kodAdSource"
                          style="width: 100%; height: 30px"
                        >
                          <template slot="no-options"> Ürün ara.. </template>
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
                  </div>
                </div>
              </div>

              <div class="vx-row w-full" style="margin: 0">
                <div class="vx-row w-full" style="width: 100%; margin: 0px">
                  <DxDataGrid
                    id="gridContainer"
                    :data-source="dataSource"
                    :show-borders="true"
                    :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
                    @row-updated="calcTottal"
                    @row-removed="calcTottal"
                    :selected-row-keys="selectedItemKeys"
                    @selection-changed="selectionChanged"
                  >
                    <!-- <DxSummary>
                <DxTotalItem column="TUTAR" summary-type="sum" />
              </DxSummary> -->
                    <DxEditing
                      :allow-updating="true"
                      :allow-adding="false"
                      :allow-deleting="true"
                      mode="cell"
                    />
                    <DxPaging :enabled="false" />
                    <DxColumn data-field="ID" caption="ID" :visible="false" />
                    <DxColumn
                      :width="120"
                      data-field="KOD"
                      caption="Stok Kodu"
                      :allow-editing="false"
                    />
                    <DxColumn
                      data-field="AD"
                      caption="Stok Adı"
                      :allow-editing="false"
                    />
                    <DxColumn
                      :width="90"
                      data-field="MIKTAR"
                      caption="Miktar"
                      alignment="right"
                      format="#,##0.###"
                      dataType="number"
                    >
                    </DxColumn>
                    <DxColumn
                      :width="90"
                      data-field="B_OR_FIYAT_1"
                      format="#,##0.00"
                      alignment="right"
                      dataType="number"
                      caption="Birim Fiyat"
                    />
                    <DxColumn
                      :width="90"
                      data-field="TUTAR"
                      format="#,##0.00"
                      alignment="right"
                      dataType="number"
                      caption="Tutar"
                      :allow-editing="false"
                      :calculate-cell-value="calcRowPrice"
                    />
                    <DxColumn
                      :width="90"
                      data-field="ISKONTO"
                      format="#,##0.00"
                      alignment="right"
                      dataType="number"
                      caption="İskonto"
                    />
                    <DxColumn
                      :width="90"
                      data-field="NET_TUTAR"
                      format="#,##0.00"
                      alignment="right"
                      dataType="number"
                      caption="Net Tutar"
                      :allow-editing="false"
                      :calculate-cell-value="calcRowNetPrice"
                    />
                    <DxColumn
                      :width="90"
                      data-field="TL_TUTAR"
                      format="#,##0.00"
                      alignment="right"
                      dataType="number"
                      caption="TL Tutar"
                      :allow-editing="false"
                      :calculate-cell-value="tlTutarHesapla"
                    />
                  </DxDataGrid>
                </div>
              </div>
            </vx-card>
          </div>
          <div class="vx-col w-full lg:w-1/3">
            <!-- style="" -->
            <div id="printMe" style="margin: 10px; display: none">
              <div
                class="flex justify-between mb-2"
                style="text-align: end; margin-right: 10px"
              >
                <span class="font-medium text-black"></span>
                <span class="font-medium text-black">{{
                  formatDate(new Date())
                }}</span>
              </div>
              <h3
                style="
                  font-weight: 500 !important;
                  --text-opacity: 1 !important;
                  color: #22292f !important;
                  text-align: center;
                "
              >
                SİPARİŞ FİŞİ
              </h3>
              <vs-divider />
              <vs-table :data="siparisler">
                <template slot="thead">
                  <vs-th>Ürün</vs-th>
                  <vs-th>Adet</vs-th>
                  <vs-th>Tutar</vs-th>
                </template>
                <template slot-scope="{ data }">
                  <vs-tr :key="indextr" v-for="(tr, indextr) in data">
                    <vs-td :data="data[indextr].AD">
                      {{ data[indextr].AD }}
                    </vs-td>

                    <vs-td :data="data[indextr].MIKTAR">
                      {{ data[indextr].MIKTAR }}
                    </vs-td>

                    <vs-td :data="data[indextr].NET_TUTAR">
                      {{
                        (data[indextr].MIKTAR * data[indextr].B_OR_FIYAT_1 -
                          data[indextr].ISKONTO)
                          | toCurrency
                      }}
                    </vs-td>
                  </vs-tr>
                </template>
              </vs-table>

              <!-- <div
          class="flex justify-between mb-3"
          :data="tr" :key="indextr" v-for="(tr, indextr) in siparisler"
        >
          <span class="font-medium text-black">{{ tr.AD }}</span>
          <span class="font-medium text-black">{{ tr.MIKTAR }}</span>
          <span class="font-medium text-black">{{ tr.MIKTAR * tr.B_OR_FIYAT_1 - tr.ISKONTO | toCurrency}}</span>
        </div> -->
              <vs-divider />
              <div
                class="flex justify-between mb-3"
                style="text-align: end; margin-right: 10px"
              >
                <span class="font-medium text-black"></span>
                <span class="font-semibold text-black">Tutar</span>
                <span class="font-medium text-black">{{
                  prices.totalPrice | toCurrency
                }}</span>
              </div>
            </div>
            <vx-card class="mt-base">
              <p class="font-semibold mb-3">Toplamlar</p>
              <div class="flex justify-between mb-2">
                <span class="font-medium text-grey">Tutar </span>
                <span class="font-medium text-black">{{
                  prices.price | toCurrency
                }}</span>
              </div>
              <div class="flex justify-between mb-2">
                <span class="font-medium text-grey">İskonto</span>
                <span class="font-medium text-success">{{
                  prices.discount | toCurrency
                }}</span>
              </div>

              <vs-divider />

              <div class="flex justify-between font-semibold mb-3">
                <span>Toplam Tutar</span>
                <span>{{ prices.totalPrice | toCurrency }}</span>
              </div>

              <!-- <vs-button class="w-full mb-3" @click="orderSave"
              >Siparişi Kaydet</vs-button
            > -->

              <vs-button class="w-full" @click="ciktiAl"
                >Grup Popup Deneme GK3</vs-button
              >
              <vs-divider />
              <vs-button class="w-full" @click="ciktiAl2"
                >Grup Popup Deneme GK2</vs-button
              >
            </vx-card>
          </div>
        </div>
      </tab-content>
      <tab-content
        title="Müşteri Bilgileri"
        class="mb-5"
        icon="feather icon-credit-card"
      >
        ASDASD
      </tab-content>
      <tab-content
        title="Ödeme Bilgileri"
        class="mb-5"
        icon="feather icon-check"
      >
      </tab-content>
      <!-- <template slot="footer" slot-scope="props">
       <div class="wizard-footer-left">
           <wizard-button  v-if="props.activeTabIndex > 0 && !props.isLastStep" @click.native="props.prevTab()" :style="props.fillButtonStyle">asdadasd</wizard-button>
        </div>
        <div class="wizard-footer-right">
          <wizard-button v-if="!props.isLastStep"@click.native="props.nextTab()" class="wizard-footer-right" :style="props.fillButtonStyle">asdasdasdas</wizard-button>
          
          <wizard-button v-else @click.native="alert('Done')" class="wizard-footer-right finish-button" :style="props.fillButtonStyle">  {{props.isLastStep ? 'Done' : 'Next'}}</wizard-button>
        </div>
</template> -->
    </form-wizard>
    <grup-popup
      class="holamundo"
      title="grup 1"
      tabloAdi="GECOUST"
      kosul="CARGK3"
      :veriler="grup1Veriler"
      :active.sync="grup1PopupActive"
      @veridegisimiemit="veridegisimi"
    />
    <!-- tabloAdi="GECOUST" kosul="CARGK2" :veriler="grup2Veriler" -->
    <grup-popup
      class="holamundo"
      tabloAdi="GECOUST"
      kosul="CARGK2"
      :veriler="grup2Veriler"
      title="grup 2"
      :active.sync="grup2PopupActive"
      @veridegisimiemit="veridegisimi"
    />
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
  DxSummary,
  DxTotalItem,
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
  DxPaging,
  DxScrolling,
  DxEditing,
  DxFormat,
  DxLookup,
  DxToolbar,
  DxItem,
} from "devextreme-vue/data-grid";
import { FormWizard, TabContent } from "vue-form-wizard";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import { exportDataGrid } from "devextreme/excel_exporter";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import * as lang from "vuejs-datepicker/src/locale";
import "flatpickr/dist/flatpickr.css";
import DxDateBox from "devextreme-vue/date-box";
import DatePicker from "vue2-datepicker";
import "vue2-datepicker/index.css";
import DateBox from "devextreme/ui/date_box";
import notify from "devextreme/ui/notify";
import moment from "moment";

import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import Field from "./customSelect/Field";
import Item from "./customSelect/Item";

import DxSelectBox from "devextreme-vue/select-box";
import DxTextArea from "devextreme-vue/text-area";
import DxTextBox from "devextreme-vue/text-box";
import GrupPopup from "../grupPopup.vue";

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
import vSelect from "vue-select";
import axios from "axios";

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default {
  props: ["url", "comp"],
  components: {
    DxCheckBox,
    DxPopup,
    DxScrollView,
    vSelect,
    Field,
    Item,
    DxSelectBox,
    DxTextArea,
    DxTextBox,
    DxButton,
    FormWizard,
    TabContent,
    DxDataGrid,
    DxDateBox,
    DateBox,
    DxColumn,
    DxSummary,
    DxTotalItem,
    DxExport,
    DxSelection,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxFormat,
    DxLoadPanel,
    DxMasterDetail,
    DxColumnFixing,
    DxStateStoring,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxPaging,
    DatePicker,
    DxScrolling,
    DxEditing,
    DxLookup,
    DxToolbar,
    DxItem,
    DxValidator,
    DxRequiredRule,
    DxCompareRule,
    DxEmailRule,
    DxPatternRule,
    DxStringLengthRule,
    DxRangeRule,
    DxAsyncRule,
    GrupPopup,
  },
  data() {
    return {
      url: "",
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      prices: {
        price: 0,
        discount: 0,
        tax: 0,
        totalPrice: 0,
      },
      grup1Veriler: [],
      grup2Veriler: [],
      grup1PopupActive: false,
      grup2PopupActive: false,
      popupActive: false,
      isFocus: false,
      sections: null,
      selectTextOnEditStart: true,
      startEditAction: "click",
      selected: "",
      taskEndPopup: false,
      selectedEndTask: [],
      pageSizes: 500,
      pageSizesDetay: 500,
      openPopup: false,
      isShowType: false,
      isNavOpen: false,
      newsData: [],
      details: [],
      wasSidebarOpen: null,
      pageSizes: [20, 50, 100, 200, 500],
      kriterler: {
        barkod: "",
        kodAdSource: {},
      },
      options: [],
      popupActivo: false,
      kriterler1: {},
      popupAdd: false,
      languages: lang,
      siparisler: [],
      selectedItemKeys: [],
      calcOkey: false,
      selectionChanged: (data) => {
        this.selectedItemKeys = data.selectedRowKeys;
      },
      deleteRecords: () => {
        this.selectedItemKeys.forEach((key) => {
          this.dataSource.store().remove(key);
        });
        this.selectedItemKeys = [];
        this.dataSource.reload();
      },
    };
  },

  methods: {
    veridegisimi(tablonunAdi, kosulu, verileri) {
      console.log(tablonunAdi);
      console.log(kosulu);
      if (kosulu == "CARGK3") {
        this.grup1Veriler = verileri;
      } else if (kosulu == "CARGK2") {
        this.grup2Veriler = verileri;
      }

      //güncellenen bilgi tekrar bize dönüyor bu bilgi ile istediğimiz yeri doldurabiliriz.
    },
    tlTutarHesapla(row){
      return 0;
    },
    setFocus(bool) {
      this.isFocus = bool;
    },
    formatDate(newDate) {
      return moment(newDate).format("YYYY-MM-DD");
    },
    onSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.search(loading, search, this);
      }
    },
    search(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "MagazakodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.options = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async ListeleClick() {
      this.$vs.loading();

      this.kriterler1 = {
        metin1: this.kriterler.barkod,
        queryKey: "MagazaBarkodCikis",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: JSON.parse(response.data.data.dataJson),
        }),
      });

      this.$vs.loading.close();
    },

    async barkodCikis() {
      this.$vs.loading();
      if (this.kriterler.barkod != null && this.kriterler.barkod != "") {
        this.kriterler1 = {
          metin1: this.kriterler.barkod,
          queryKey: "MagazaBarkodCikis",
        };

        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response != null) {
          var dtS = JSON.parse(response.data.data.dataJson);
          if (dtS.length > 0) {
            this.dataSource
              .store()
              .insert(dtS[0])
              .then(() => this.dataSource.reload());
          } else {
            notify("Ürün bulunamadı.", "error", 1500);
          }
        } else {
          notify("Bir hata oluştu.", "error", 1500);
        }
        this.kriterler.barkod = "";
      }
      this.$vs.loading.close();
      this.calcTottal();
    },

    async kodAdSourceCikis() {
      this.dataSource
        .store()
        .insert(this.kriterler.kodAdSource)
        .then(() => this.dataSource.reload());

      this.kriterler.kodAdSource = {};
      this.options = [];
      this.calcTottal();
    },
    calcRowPrice(row) {
      var calcResult = row.MIKTAR * row.B_OR_FIYAT_1;

      return calcResult;
    },
    calcRowNetPrice(row) {
      var netPrice = row.MIKTAR * row.B_OR_FIYAT_1 - row.ISKONTO;

      return netPrice;
    },
    calcTottal() {
      var orders = this.dataSource.store()._array;

      this.prices = {
        price: 0,
        discount: 0,
        tax: 0,
        totalPrice: 0,
      };

      this.siparisler = [];
      orders.forEach((or) => {
        this.prices.price += or.MIKTAR * or.B_OR_FIYAT_1;
        this.prices.totalPrice += or.MIKTAR * or.B_OR_FIYAT_1 - or.ISKONTO;
        this.prices.discount += or.ISKONTO;
        this.siparisler.push(or);
      });
    },
    orderSave() {
      //postgre sql e ekleyelim
      //müsteri adı
      //MagazaSatisSiparisler // MagazaSatisMusteriler
      //yazdırma belgerimde evrak var
      //postgreden listesini çekelim
      //listeden seçince yükletelim
      //erp aktarma işlemide burada olsun
      //silme sadece aktarılmamışlarda olacak
      //lsitede normal değerler ve üzerine aktarıldı mı bakılacak.
      //https://pixinvent.com/demo/vuesax-vuexy-vuejs-admin-dashboard-template/demo-1/apps/eCommerce/checkout
      //en son yazdırma kısmı
    },
    async ciktiAl() {
      this.grup1PopupActive = true;
      //await this.$htmlToPaper("printMe");
    },
    async ciktiAl2() {
      this.grup2PopupActive = true;
      //await this.$htmlToPaper("printMe");
    },
    async initGrup1() {
      const postFilter = {
        queryKey: "DinamikGrupDataGetir",
        metin1: "GECOUST",
        metin2: "CARGK3",
      };

      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        postFilter
      );

      const responseData = JSON.parse(response.data.data.dataJson);
      this.grup1Veriler = responseData;
    },
    async initGrup2() {
      const postFilter = {
        queryKey: "DinamikGrupDataGetir",
        metin1: "GECOUST",
        metin2: "CARGK2",
      };

      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        postFilter
      );

      const responseData = JSON.parse(response.data.data.dataJson);
      this.grup2Veriler = responseData;
    },
  },

  created() {
    this.initGrup1();
    this.initGrup2();
  },
};

function dateConvert(deger) {
  deger = String(deger);
  var ayc = "";

  if (deger.substr(4, 3) == "Jan") {
    ayc = "01";
  }
  if (deger.substr(4, 3) == "Feb") {
    ayc = "02";
  }
  if (deger.substr(4, 3) == "Mar") {
    ayc = "03";
  }
  if (deger.substr(4, 3) == "Apr") {
    ayc = "04";
  }
  if (deger.substr(4, 3) == "May") {
    ayc = "05";
  }
  if (deger.substr(4, 3) == "Jun") {
    ayc = "06";
  }
  if (deger.substr(4, 3) == "Jul") {
    ayc = "07";
  }
  if (deger.substr(4, 3) == "Aug") {
    ayc = "08";
  }
  if (deger.substr(4, 3) == "Sep") {
    ayc = "09";
  }
  if (deger.substr(4, 3) == "Oct") {
    ayc = "10";
  }
  if (deger.substr(4, 3) == "Nov") {
    ayc = "11";
  }
  if (deger.substr(4, 3) == "Dec") {
    ayc = "12";
  }
  var ay = ayc;
  var gun = deger.substr(8, 2);
  var yil = deger.substr(11, 4);
  return yil + "-" + ay + "-" + gun;
}
</script>
<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>

<style scoped>
.options {
  padding: 20px;
  margin-top: 20px;
  background-color: rgba(191, 191, 191, 0.15);
}
.ColumnsAutomatic {
  background-color: gray;
}
.caption {
  font-size: 18px;
  font-weight: 500;
}

.option {
  width: 33%;
  display: inline-block;
  margin-top: 10px;
}

/* .dropbtn {
  background-color: #04aa6d;
  color: white;
  padding: 16px;
  font-size: 16px;
  border: none;
} */

/* The container <div> - needed to position the dropdown content */
.dropdown {
  position: relative;
  display: inline-block;
}

/* Dropdown Content (Hidden by Default) */
.dropdown-content {
  display: none;
  position: absolute;
  z-index: 1;
}

/* Links inside the dropdown */
.dropdown-content a {
  text-decoration: none;
  display: block;
}

/* Change color of dropdown links on hover */

/* Show the dropdown menu on hover */
.dropdown:hover .dropdown-content {
  display: block;
}
</style>

<style>
#data-grid-demo {
  min-height: 700px;
}

#gridDeleteSelected {
  position: absolute;
  z-index: 1;
  right: 0;
  margin: 1px;
  top: 0;
}

#gridDeleteSelected .dx-button-text {
  line-height: 0;
}
</style>




