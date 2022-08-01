<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-3/12">
        <div class="vx-col w-full" style="margin-left: 3%">
          <span>Evrak No</span>
        </div>
        <vs-input
          disabled
          class="w-full"
          style="width: 100% !important; margin-left: 3%"
          placeholder="Evrak No"
          v-model="SipNo"
        />
      </div>
      <div class="vx-col w-full lg:w-5/12">
        <div class="vx-col w-full">
          <span>Müşteri Seçiniz</span>
        </div>
        <v-select
          label="AD"
          :filterable="false"
          :options="musteriler"
          v-model="secilenMusteri"
          style="width: 75% !important"
          :getOptionLabel="(musteriler) => musteriler.AD"
          @search="musterionSearch"
        >
          <template slot="no-options"> Müşteri ara.. </template>
          <template slot="option" slot-scope="option">
            <div class="d-center">
              <b> {{ option["AD"] }} </b>- {{ option["ADRES"] }}
            </div>
          </template>
          <template slot="selected-option" slot-scope="option">
            <div class="selected d-center">
              {{ option["AD"] }}
            </div>
          </template>
        </v-select>
      </div>
      <div class="vx-col w-full lg:w-4/12">
        <vs-button
          style="float: right; margin-top: 3% !important"
          color="success"
          class="lg:w-5/12"
          @click="yeniSiparis"
          >Yeni Satış</vs-button
        >
      </div>
    </div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-9/12">
        <vx-card class="mt-base">
          <div class="vx-row w-full">
            <div class="vx-col w-full">
              <div class="vx-row w-full">
                <div class="vx-col sm:w-4/12 w-full">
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
                <div class="vx-col sm:w-8/12 w-full">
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
                          <b>- Stok Miktarı: {{ option["STOKMIKTAR"] }} </b> -
                          {{ option["FOKOD_ACIKLAMA"] }}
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
                ref="Detay1Gridi"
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
                  data-field="STOKMIKTAR"
                  caption="Stok Miktarı"
                  :allow-editing="false"
                />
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
                  :width="80"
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
                  :width="80"
                  data-field="TUTAR"
                  format="#,##0.00"
                  alignment="right"
                  dataType="number"
                  caption="Tutar"
                  :allow-editing="false"
                  :calculate-cell-value="calcRowPrice"
                />
                <DxColumn
                  :width="80"
                  data-field="KUR"
                  format="#,##0.00"
                  alignment="right"
                  dataType="number"
                  caption="Kur"
                />
                <DxColumn
                  :width="90"
                  data-field="PRICEUNIT"
                  alignment="center"
                  dataType="string"
                  caption="Para Birimi"
                  :allow-editing="false"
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
                <DxColumn
                  :width="80"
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
              </DxDataGrid>
            </div>
          </div>
        </vx-card>
      </div>
      <div class="vx-col w-full lg:w-3/12">
        <!-- display: none -->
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
                    (data[indextr].MIKTAR *
                      data[indextr].B_OR_FIYAT_1 *
                      data[indextr].KUR -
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
          <h4 class="font-semibold mb-3">Toplamlar</h4>
          <vs-divider />
          <div class="flex justify-between mb-2">
            <h4 class="font-medium text-grey">Tutar</h4>
            <h4 class="font-medium text-black">
              {{ prices.price | toCurrency }}
            </h4>
          </div>
          <div class="flex justify-between mb-2">
            <h4 class="font-medium text-grey">İskonto</h4>
            <h4 class="font-medium text-success">
              {{ prices.discount | toCurrency }}
            </h4>
          </div>

          <vs-divider />

          <div class="flex justify-between font-semibold mb-3">
            <h4>Toplam Tutar</h4>
            <h4>{{ prices.totalPrice | toCurrency }}</h4>
          </div>
          <vs-divider />

          <!-- <vs-button class="w-full mb-3" @click="orderSave"
              >Siparişi Kaydet</vs-button
            > -->

          <vs-button
            icon="icon-save"
            icon-pack="feather"
            class="w-full"
            @click="siparisiKaydet"
            >Siparişi Kaydet</vs-button
          >
          <vs-divider />
          <vs-button
            class="w-full"
            @click="ciktiAl"
            icon="icon-printer"
            color="#7367F0"
            icon-pack="feather"
            >Siparişi Yazdır</vs-button
          >
          <vs-divider />
          <vs-button
            color="warning"
            class="w-full"
            icon="icon-send"
            icon-pack="feather"
            @click="irsaliyeOlustur"
            >ERP Sistemine Aktar</vs-button
          >
        </vx-card>
      </div>
    </div>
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

var emitter = require("tiny-emitter/instance");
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
  },
  data() {
    return {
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
      musteriler: [],
      SipNo: "",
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
      sevkIrsaliyesiRequesti: {
        CustomerCode: "",
        AddressCode: "",
        TargetWarehouse: null,

        Items: [
          {
            OrderArtNo: "",
            WarehouseCode: "",
            TargetWarehouseCode: null,
            Code: "",
            Name: "",
            FoCode: "",
            LotNo: "",
            SeriNo: "",
            VriRecipe: "",
            VriVrC: "",
            VriVrR1: "",
            VriVrR2: "",
            VriVrR3: "",
            VriNum1: "",
            VriNum2: "",
            Loc1: "",
            Loc2: "",
            Loc3: "",
            Loc4: "",
            Unit: 0,
            UnitType: "",
            AllocSysStatus: "",
            AllocStatus: "",
            AllocNon: "",
            AllocOrderType: "",
            AllocDocType: "",
            AllocDocNo: "",
            AllocOrderNo: "",
            AllocOrderArtNo: "",
            AllocMpNo: "",
            AllocMpMustNo: "",
          },
        ],
      },
      secilenMusteri: null,
    };
  },

  methods: {
    async siparisiKaydet() {
      if (this.SipNo.length > 0) {
        if (this.secilenMusteri != null) {
          if (this.secilenMusteri.KOD.length > 0) {
            this.$vs.loading();
            var orders = this.dataSource.store()._array;
            const req = [];
            orders.forEach((or) => {
              const reqItem = {
                kod: or.KOD,
                ad: or.AD,
                miktar: or.MIKTAR,
                b_OR_FIYAT_1: or.B_OR_FIYAT_1,
                tutar: or.MIKTAR * or.B_OR_FIYAT_1,
                iskonto: or.ISKONTO,
                neT_TUTAR: or.MIKTAR * or.B_OR_FIYAT_1 * or.KUR,
                musteriKOD: this.secilenMusteri.KOD,
                musteriAD: this.secilenMusteri.AD,
                kur: or.KUR,
                priceunit: or.PRICEUNIT,
                tL_TUTAR: or.MIKTAR * or.B_OR_FIYAT_1 * or.KUR - or.ISKONTO,
                siparisKod: this.SipNo,
                fokod: or.FOKOD,
                reftext01: "",
                reftext02: "",
                reftext03: "",
                reftext04: "",
                reftext05: "",
                reftext06: "",
                reftext07: "",
                reftext08: "",
                reftext09: "",
                reftext10: "",
                refnum01: 0,
                refnum02: 0,
                refnum03: 0,
                refnum04: 0,
                refnum05: 0,
                refnum06: 0,
                refnum07: 0,
                refnum08: 0,
                refnum09: 0,
                refnum10: 0,
              };
              req.push(reqItem);
            });

            var response = await this.$http.post(
              "v2/Magaza/SiparisleriGuncelle",
              req
            );
            this.SipNo = response.data[0].siparisKod;
            this.$vs.loading.close();

            notify("Siparişiniz güncellenmiştir.", "success", 1000);
          } else {
            notify("Önce müşteri seçiniz.", "error", 1000);
          }
        } else {
          notify("Önce müşteri seçiniz.", "error", 1000);
        }
      } else {
        //burada servis yazıp oradya istek atacağız
        if (this.secilenMusteri != null) {
          if (this.secilenMusteri.KOD.length > 0) {
            this.$vs.loading();
            var orders = this.dataSource.store()._array;
            const req = [];
            orders.forEach((or) => {
              const reqItem = {
                kod: or.KOD,
                ad: or.AD,
                miktar: or.MIKTAR,
                b_OR_FIYAT_1: or.B_OR_FIYAT_1,
                tutar: or.MIKTAR * or.B_OR_FIYAT_1,
                iskonto: or.ISKONTO,
                neT_TUTAR: or.MIKTAR * or.B_OR_FIYAT_1 * or.KUR,
                musteriKOD: this.secilenMusteri.KOD,
                musteriAD: this.secilenMusteri.AD,
                kur: or.KUR,
                priceunit: or.PRICEUNIT,
                tL_TUTAR: or.MIKTAR * or.B_OR_FIYAT_1 * or.KUR - or.ISKONTO,
                siparisKod: this.SipNo,
                fokod: or.FOKOD,
                reftext01: "",
                reftext02: "",
                reftext03: "",
                reftext04: "",
                reftext05: "",
                reftext06: "",
                reftext07: "",
                reftext08: "",
                reftext09: "",
                reftext10: "",
                refnum01: 0,
                refnum02: 0,
                refnum03: 0,
                refnum04: 0,
                refnum05: 0,
                refnum06: 0,
                refnum07: 0,
                refnum08: 0,
                refnum09: 0,
                refnum10: 0,
              };
              req.push(reqItem);
            });

            var response = await this.$http.post(
              "v2/Magaza/SiparisOlustur",
              req
            );
            this.SipNo = response.data[0].siparisKod;
            this.$vs.loading.close();

            notify("Siparişiniz kaydedilmiştir.", "success", 1000);
          } else {
            notify("Önce müşteri seçiniz.", "error", 1000);
          }
        } else {
          notify("Önce müşteri seçiniz.", "error", 1000);
        }
      }
    },
    async irsaliyeOlustur() {
      if (this.SipNo.length == 0) {
        notify("Lütfen önce siparişi kaydediniz.", "error", 1000);
      } else {
        if (this.secilenMusteri != null) {
          if (this.secilenMusteri.KOD.length > 0) {
            this.$vs.loading();
            var orders = this.dataSource.store()._array;
            const req = [];
            orders.forEach((or) => {
              const reqItem = {
                OrderArtNo: "",
                WarehouseCode: "MA",
                TargetWarehouseCode: null,
                Code: or.KOD,
                Name: or.AD,
                Fokod: or.FOKOD,
                LotNo: "",
                SeriNo: "",
                VriRecipe: "",
                VriVrC: "",
                VriVrR1: "",
                VriVrR2: "",
                VriVrR3: "",
                VriNum1: "",
                VriNum2: "",
                Loc1: "",
                Loc2: "",
                Loc3: "",
                Loc4: "",
                Unit: or.MIKTAR,
                UnitType: "AD",
                AllocSysStatus: "",
                AllocStatus: "",
                AllocNon: "",
                AllocOrderType: "",
                AllocDocType: "",
                AllocDocNo: "",
                AllocOrderNo: "",
                AllocOrderArtNo: "",
                AllocMpNo: "",
                AllocMpMustNo: "",
              };
              req.push(reqItem);
            });
            this.sevkIrsaliyesiRequesti = {
              CustomerCode: this.secilenMusteri.KOD,
              AddressCode: "",
              TargetWarehouse: null,
              Items: req,
            };
            if (orders[0].ErpAktarildimi === true) {
              notify("Daha önce oluşturulmuş irsaliye.", "error", 1000);
              return;
            } else {
              var request = {
                FunctionName: "IrsaliyeOlusturYILDIRIM",
                MacroName: "D7KSUP010",
                JsonParams: JSON.stringify(this.sevkIrsaliyesiRequesti),
              };

              this.$vs.loading();
              var response0 = await this.$http.post(
                "Com/MacroRunnerWithAuth",
                request
              );
              var response = JSON.parse(response0.data.data);
              if (response.result == false) {
                this.$vs.dialog({
                  color: "danger",
                  title: "Hata",
                  text: response.message,
                  acceptText: "Kapat",
                  accept: null,
                });
              } else {
                try {
                  await this.$http.get(
                    "v2/Magaza/SiparislerERPAktarim?siparisKodu=" + this.SipNo
                  );
                } catch {}
                notify(
                  "İşlem Başarılı Bir Şekilde Gerçekleştirildi -  Evrak Numarası: " +
                    response.data,
                  "success",
                  1000
                );
                this.yeniSiparis();
              }

              // var response = await this.$http.post(
              //   "InvoiceDispatch/Dispatch",
              //   this.sevkIrsaliyesiRequesti
              // );
            }
            this.$vs.loading.close();
          } else {
            notify("Önce müşteri seçiniz.", "error", 1000);
          }
        } else {
          notify("Önce müşteri seçiniz.", "error", 1000);
        }
      }
    },
    yeniSiparis() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.secilenMusteri = {
        AD: "",
        KOD: "",
      };
      this.SipNo = "";
      this.prices = {
        price: 0,
        discount: 0,
        tax: 0,
        totalPrice: 0,
      };
    },
    tlTutarHesapla(row) {
      return row.MIKTAR * row.B_OR_FIYAT_1 * row.KUR;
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
    musterionSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.musterisearch(loading, search, this);
      }
    },
    musterisearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "CarikodAdAdresSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.musteriler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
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
      var netPrice = row.MIKTAR * row.B_OR_FIYAT_1 * row.KUR - row.ISKONTO;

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
        this.prices.price += or.MIKTAR * or.B_OR_FIYAT_1 * or.KUR;
        this.prices.totalPrice +=
          or.MIKTAR * or.B_OR_FIYAT_1 * or.KUR - or.ISKONTO;
        this.prices.discount += or.ISKONTO;
        this.siparisler.push(or);
      });

      if (this.dataSource.store()._array.length == 0) {
        this.secilenMusteri = {};
        this.SipNo = "";
      }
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
      await this.$htmlToPaper("printMe");
    },
    async ciktiAl2() {
      this.grup2PopupActive = true;
      //await this.$htmlToPaper("printMe");
    },
  },
  //AKTARMA AÇILACAK
  //Silme Açılacak
  created() {
    let self = this;
    self.dataSource = new DataSource({
      store: new ArrayStore({
        data: null,
        key: "ID",
      }),
    });
    emitter.on("MagazaGecmisSiparisYukle", function (gecmisSipDatasi) {
      self.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      self.secilenMusteri = {
        AD: gecmisSipDatasi[0].MusteriAD,
        KOD: gecmisSipDatasi[0].MusteriKOD,
      };

      self.prices = {
        price: 0,
        discount: 0,
        tax: 0,
        totalPrice: 0,
      };

      gecmisSipDatasi.forEach((or) => {
        self.dataSource
          .store()
          .insert(or)
          .then(() => self.dataSource.reload());
      });

      self.SipNo = gecmisSipDatasi[0].SiparisKod;
      self.calcTottal();

      //gridden sipariş seçince buraya gelecek.
      //burada siparisi yükleyip gridi kapatacak.
    });

    // this.$refs["Detay1Gridi"].instance.getDataSource()._items.forEach((or) => {
    //   this.kriterler1 = {
    //     metin1: or.KOD,
    //     metin2: or.FOKOD == null ? "" : or.FOKOD,
    //     queryKey: "MagazaSatirStokGetir",
    //   };
    //   console.log("sdssdsa");
    //   var response = this.$http.post(
    //     "v1/Dynamic/GetQueryReplaceData",
    //     this.kriterler1
    //   );
    //   var stokMiktarlari = JSON.parse(response.data.data.dataJson);
    //   or.STOKMIKTAR = stokMiktarlari[0].SF_MIKTAR;
    // });

    // this.$refs["Detay1Gridi"].instance.getDataSource().load();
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

.options {
  padding: 20px;
  background-color: rgba(191, 191, 191, 0.15);
}

.caption {
  font-size: 18px;
  font-weight: 500;
}

.option {
  width: 33%;
  display: inline-block;
}
</style>




