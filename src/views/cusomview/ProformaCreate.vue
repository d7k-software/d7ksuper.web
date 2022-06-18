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
      <div class="vx-col w-full lg:w-full">
        <vx-card class="mt-base">
          <div class="vx-row w-full">
            <div class="vx-col w-full" style="margin-bottom: 25px">
              <div class="w-full">
                <span>Stok Kodu / Stok Adı ile Arama </span>
              </div>
              <div class="vx-col w-full">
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
                    <div class="vx-row" style="height: 40px !important">
                      <div class="vx-col">
                        <img
                          :src="option['PICTURE']"
                          style="width: 40px !important"
                        />
                      </div>
                      <div class="d-center">
                        {{ option["AD"] }}
                      </div>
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
          <div class="vx-row w-full"></div>
          <div class="vx-row w-full" style="margin: 0">
            <div class="vx-row w-full" style="width: 100%; margin: 0px">
              <DxDataGrid
                id="gridContainer"
                :data-source="dataSource"
                :show-borders="true"
                :remote-operations="false"
                :column-min-width="50"
                @row-updated="calcTottal"
                @row-removed="calcTottal"
                :selected-row-keys="selectedItemKeys"
                @selection-changed="selectionChanged"
              >
                <!-- <DxSummary>
                  column-resizing-mode="widget"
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
                  data-field="PICTURE"
                  caption="Resim"
                  :allow-editing="false"
                  :width="90"
                  cell-template="picture-template"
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
                  :visible="false"
                />
                <!-- <DxColumn
                  :width="90"
                  data-field="PRICEUNIT"
                  alignment="center"
                  dataType="string"
                  caption="Para Birimi"
                  :allow-editing="false"
                /> -->

                <DxColumn
                  :width="90"
                  data-field="PRICEUNIT"
                  caption="Para Birimi"
                >
                  <DxLookup
                    :data-source="parabirimleri"
                    display-expr="KOD"
                    value-expr="KOD"
                  />
                </DxColumn>

                <DxColumn
                  :width="90"
                  data-field="TL_TUTAR"
                  format="#,##0.00"
                  alignment="right"
                  dataType="number"
                  caption="TL Tutar"
                  :allow-editing="false"
                  :calculate-cell-value="tlTutarHesapla"
                  :visible="false"
                />
                <DxColumn
                  :width="80"
                  data-field="ISKONTO"
                  format="#,##0.00"
                  alignment="right"
                  dataType="number"
                  caption="İskonto"
                  :visible="false"
                />
                <DxColumn
                  :width="90"
                  data-field="NET_TUTAR"
                  format="#,##0.00"
                  alignment="right"
                  dataType="number"
                  caption="Net Tutar"
                  :allow-editing="false"
                  :visible="false"
                  :calculate-cell-value="calcRowNetPrice"
                />
                <template #picture-template="{ data }">
                  <div>
                    <img :src="data.value" style="width: 100% !important" />
                  </div>
                </template>
              </DxDataGrid>
            </div>
          </div>
        </vx-card>
      </div>
    </div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-4/12">
        <vx-card class="mt-base">
          <h4 class="font-semibold mb-3">Toplamlar</h4>
          <vs-divider />
          <div class="flex justify-between mb-2">
            <h4 class="font-medium text-grey">Tutar</h4>
            <h4 class="font-medium text-black">
              {{ prices.price | toCurrency(evrakParaBirimi) }}
            </h4>
          </div>
          <div class="flex justify-between mb-2">
            <h4 class="font-medium text-grey">İskonto</h4>
            <h4 class="font-medium text-success">
              {{ prices.discount | toCurrency(evrakParaBirimi) }}
            </h4>
          </div>

          <vs-divider />

          <div class="flex justify-between font-semibold mb-3">
            <h4>Toplam Tutar</h4>
            <h4>{{ prices.totalPrice | toCurrency(evrakParaBirimi) }}</h4>
          </div>
          <vs-divider />
        </vx-card>
      </div>
      <div class="vx-col w-full lg:w-4/12">
        <vx-card class="mt-base">
          <h4 class="font-semibold mb-3">Toplamlar</h4>
          <vs-divider />
          <div class="flex justify-between mb-2">
            <h4 class="font-medium text-grey">Tutar</h4>
            <h4 class="font-medium text-black">
              {{ prices.price | toCurrency(evrakParaBirimi) }}
            </h4>
          </div>
          <div class="flex justify-between mb-2">
            <h4 class="font-medium text-grey">İskonto</h4>
            <h4 class="font-medium text-success">
              {{ prices.discount | toCurrency(evrakParaBirimi) }}
            </h4>
          </div>

          <vs-divider />

          <div class="flex justify-between font-semibold mb-3">
            <h4>Toplam Tutar</h4>
            <h4>{{ prices.totalPrice | toCurrency(evrakParaBirimi) }}</h4>
          </div>
          <vs-divider />
        </vx-card>
      </div>
      <div class="vx-col w-full lg:w-4/12">
        <vx-card class="mt-base">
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
            >Excel Proforma</vs-button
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
      parabirimleri: null,
      options: [],
      popupActivo: false,
      kriterler1: {},
      popupAdd: false,
      languages: lang,
      siparisler: [],
      selectedItemKeys: [],
      evrakParaBirimi: "$",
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
    async getParaBirimleri() {
      if (this.parabirimleri == null) {
        this.kriterler1 = {
          queryKey: "ParaBirimleriGetirKlasik",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response !== null) {
          this.parabirimleri = JSON.parse(response.data.data.dataJson);
        }
      }
    },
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
              };
              req.push(reqItem);
            });

            var response = await this.$http.post(
              "v2/Proforma/ProformalariGuncelle",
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
              };
              req.push(reqItem);
            });

            var response = await this.$http.post(
              "v2/Proforma/ProformaOlustur",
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
                    "v2/Proforma/ProformaERPAktarim?siparisKodu=" + this.SipNo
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
      console.log("dsada");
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

      console.log("ıooı");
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
        queryKey: "ProformaCarikodAdSource",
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
        queryKey: "ProformakodAdSource",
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
      console.log("dfds");
      var orders = this.dataSource.store()._array;

      this.prices = {
        price: 0,
        discount: 0,
        tax: 0,
        totalPrice: 0,
      };

      this.siparisler = [];
      var prm = this.evrakParaBirimi;
      var say = 0;
      orders.forEach((or) => {
        say += 1;
        if (say == 1) {
          prm = or.PRICEUNIT == "TL" ? "₺" : or.PRICEUNIT == "USD" ? "$" : "€";
        }

        this.prices.price += or.MIKTAR * or.B_OR_FIYAT_1 * or.KUR;
        this.prices.totalPrice +=
          or.MIKTAR * or.B_OR_FIYAT_1 * or.KUR - or.ISKONTO;
        this.prices.discount += or.ISKONTO;
        this.siparisler.push(or);
      });

      this.evrakParaBirimi = prm;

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
      this.$vs.loading();

      // var kriterler1 = {
      //   metin1: String("5990"),
      //   queryKey: "ProformaInvoiceEvrakBilgileriByEvrakNo",
      // };
      // var response1 = await this.$http.post(
      //   "v1/Dynamic/GetQueryReplaceData",
      //   kriterler1
      // );

      // var kriterler2 = {
      //   metin1: String("5990"),
      //   queryKey: "ProformaInvoiceSatirBilgileri",
      // };
      // var response2 = await this.$http.post(
      //   "v1/Dynamic/GetQueryReplaceData",
      //   kriterler2
      // );
      // var eData = response1.data.data.dataJson;
      // var sData = response2.data.data.dataJson;

      var eData = [
        {
          MUSTERIKODU_AD: "MECİT YEŞİ",
          ADRES1: "MECİT YEŞİ",
          ADRES2: "MECİT YEŞİ",
          TARIH: "MECİT YEŞİ",
          VADE: "MECİT YEŞİ",
        },
      ];

      var sData = [
        {
          KOD_AD: "100001",
          INGACIKLAMA: "100001",
          MIKTAR: 15,
          BIRIM_FIYAT: 15,
          ADET_MIKTAR: 56,
          TUTAR: 99,
          PARABIRIMI: "TL",
          BRUT: 78,
          NET: 732,
          BRUT_BIRIM: 78,
          NET_BIRIM: 732,
          M3: 748,
        },
        {
          KOD_AD: "100002",
          INGACIKLAMA: "100002",
          MIKTAR: 15,
          BIRIM_FIYAT: 15,
          ADET_MIKTAR: 56,
          TUTAR: 99,
          PARABIRIMI: "TL",
          BRUT: 78,
          NET: 732,
          BRUT_BIRIM: 78,
          NET_BIRIM: 732,
          M3: 748,
        },
      ];

      var eDatajsonconvert = JSON.stringify(eData);
      var sDatajsonconvert = JSON.stringify(sData);

      var reqdata = {
        compKey: "ProformaInvoice",
        jsonData1: eDatajsonconvert,
        jsonData2: sDatajsonconvert,
      };

      var response = await this.$http.post(
        "Import/ProformaInvoiceManuel",
        reqdata
      );

      window.open(response.data, "_blank");
      this.$vs.loading.close();
    },
    async ciktiAl2() {
      this.grup2PopupActive = true;
      //await this.$htmlToPaper("printMe");
    },
  },
  //AKTARMA AÇILACAK
  //Silme Açılacak
  created() {
    this.getParaBirimleri();
    var self = this;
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
      self.SipNo = gecmisSipDatasi[0].SiparisKod;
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
      self.calcTottal();
      //gridden sipariş seçince buraya gelecek.
      //burada siparisi yükleyip gridi kapatacak.
    });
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




