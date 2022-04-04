<template>
  <div class="">
    <!-- butonlar grup -->
    <div class="vx-row" style="margin: 0">
      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-row">
          <div
            class="vx-col w-full lg:w-6/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="orange"
              icon="icon-chevrons-left"
              icon-pack="feather"
              class="lg:w-full"
              @click="IlkEvrakaGit"
            ></vs-button>
          </div>
          <div
            class="vx-col w-full lg:w-6/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="orange"
              icon="icon-chevrons-right"
              icon-pack="feather"
              class="lg:w-full"
              @click="SonEvrakaGit"
            ></vs-button>
          </div>
        </div>
        <div class="vx-row" style="margin-top: 3% !important">
          <div
            class="vx-col w-full lg:w-6/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="#ff7c00"
              icon="icon-chevron-left"
              icon-pack="feather"
              class="lg:w-full"
              @click="BirOncekiEvrakaGit"
            ></vs-button>
          </div>
          <div
            class="vx-col w-full lg:w-6/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="#ff7c00"
              icon="icon-chevron-right"
              icon-pack="feather"
              class="lg:w-full"
              @click="BirSonrakiEvrakaGit"
            ></vs-button>
          </div>
        </div>
      </div>
      <div class="vx-col w-full lg:w-3/12">
        <div class="vx-row" style="">
          <div
            class="vx-col w-full lg:w-3/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="success"
              class="lg:w-full"
              style="height: 83px; padding: 0"
              @click="yeniSiparis"
            >
              <feather-icon icon="PlusCircleIcon"></feather-icon>
              <br />
              Yeni Sipariş</vs-button
            >
          </div>
          <div
            class="vx-col w-full lg:w-3/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="orange"
              class="lg:w-full"
              style="height: 83px; padding: 0"
              @click="satirEkle(''), (popupAdd = true)"
            >
              <feather-icon icon="PlusCircleIcon"></feather-icon>
              <br />
              Satır Ekle</vs-button
            >
          </div>
          <div
            class="vx-col w-full lg:w-3/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="success"
              class="lg:w-full"
              style="height: 83px; padding: 0"
              @click="kaydet"
            >
              <feather-icon icon="SaveIcon"></feather-icon>
              <br />Kaydet</vs-button
            >
          </div>
          <div
            class="vx-col w-full lg:w-3/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="danger"
              class="lg:w-full"
              style="height: 83px !important; padding: 0"
              @click="EvrakSil"
              ><feather-icon icon="Trash2Icon"></feather-icon>
              <br />Sil</vs-button
            >
          </div>
        </div>
      </div>
      <div class="vx-col w-full lg:w-7/12" style="padding: 0 !important">
        <div class="vx-row" style="margin: 0 !important">
          <div
            class="vx-col w-full lg:w-2/12"
            style="margin-left: 1% !important"
          >
            <div class="vx-col w-full">
              <h4>Sipariş No</h4>
              <br />
            </div>
            <vs-input
              disabled
              class="w-full"
              style="width: 100% !important"
              v-model="STOK46E.EVRAKNO"
            />
          </div>
          <div class="vx-col w-full lg:w-6/12">
            <div class="vx-col w-full">
              <h4>Müşteri Seçiniz</h4>
              <br />
            </div>
            <v-select
              label="AD"
              :filterable="false"
              :options="musteriler"
              v-model="secilenMusteri"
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

          <div
            class="vx-col w-full lg:w-3/12"
            style="margin-left: 1% !important"
          >
            <div class="vx-col w-full">
              <h4>Satınalma Deposu</h4>
              <br />
            </div>
            <div class="vx-col w-full" style="width: 100% !important">
              <vs-select
                :options="AMBCODEler"
                autocomplete
                class="selectExample"
                label=""
                v-model="STOK46E.AMBCODE"
                width="100%"
              >
                <vs-select-item
                  :key="index"
                  :value="item.KOD"
                  :text="item.AD"
                  v-for="(item, index) in AMBCODEler"
                />
              </vs-select>
              <div
                class="con-text-validation span-text-validation-danger vs-input--text-validation-span"
              >
                <span class="span-text-validation"> . </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- <vs-divider /> -->

    <div class="vx-row sm:w-12/12 w-full" style="margin-top: 0px">
      <div class="vx-col sm:w-4/12 w-full" style="margin: 0px">
        <div class="vx-col w-full">
          <span>Not 1</span>
        </div>
        <div class="w-full">
          <vs-input
            v-model="STOK46E.SIPLEILGILINOTLAR_1"
            label=""
            class="w-full"
            autocomplete="nope"
          />
        </div>
      </div>
      <div class="vx-col sm:w-4/12 w-full" style="margin: 0px">
        <div class="vx-col w-full">
          <span>Not 2</span>
        </div>
        <div class="w-full">
          <vs-input
            v-model="STOK46E.SIPLEILGILINOTLAR_2"
            label=""
            class="w-full"
            autocomplete="nope"
          />
        </div>
      </div>
      <div class="vx-col sm:w-2/12 w-full" style="margin-left: 0px">
        <div class="vx-col w-full">
          <span>Siparişi Alan</span>
        </div>
        <div class="w-full">
          <vs-input
            v-model="STOK46E.SIPIVEREN"
            label=""
            class="w-full"
            autocomplete="nope"
          />
        </div>
      </div>
      <div class="vx-col sm:w-2/12 w-full">
        <div class="vx-col w-full">
          <span>Siparişi Veren</span>
        </div>
        <v-select
          label="AD"
          :filterable="false"
          :options="sipialanlar"
          v-model="secilenSipiAlan"
          :getOptionLabel="(sipialanlar) => sipialanlar.AD"
          @search="sipialanonSearch"
        >
          <template slot="no-options"> Ara.. </template>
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
    <!-- <vs-divider /> -->
    <div
      class="vx-row w-full"
      style="width: 100%; margin: 0px; margin-top: 10px !important"
    >
      <DxDataGrid
        id="gridContainer"
        :data-source="dataSource"
        :show-borders="true"
        :remote-operations="false"
        column-resizing-mode="widget"
        :column-min-width="50"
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
          :width="50"
          data-field="ACIKKAPALI"
          caption="A/K"
          :allow-editing="true"
        >
        </DxColumn>

        <DxColumn
          :width="120"
          data-field="KOD"
          caption="Stok Kodu"
          :allow-editing="false"
          :visible="false"
        >
        </DxColumn>
        <DxColumn
          :width="120"
          data-field="KOD2"
          caption="Stok Kodu"
          :allow-editing="false"
        >
        </DxColumn>
        <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false" />
        <DxColumn
          :width="120"
          data-field="SF_MIKTAR"
          caption="Miktar"
          alignment="right"
          format="#,##0.###"
          dataType="number"
        >
        </DxColumn>
        <DxColumn
          :width="60"
          data-field="SF_SF_UNIT"
          caption="Birim"
          :allow-editing="false"
        />
        <DxColumn
          :width="90"
          data-field="OR_FIYAT"
          format="#,##0.00"
          alignment="right"
          dataType="number"
          caption="Birim Fiyat"
        />
        <DxColumn
          :width="80"
          data-field="OR_TUTAR"
          format="#,##0.00"
          alignment="right"
          dataType="number"
          caption="Tutar"
          :allow-editing="false"
          :calculate-cell-value="orTutarHesapla"
        />
        <!-- :calculate-cell-value="calcRowPrice" -->
        <DxColumn
          :width="80"
          data-field="KUR"
          format="#,##0.00"
          alignment="right"
          dataType="number"
          caption="Kur"
        />
        <!-- <DxColumn
          :width="90"
          data-field="PRICEUNIT"
          alignment="center"
          dataType="string"
          caption="Para Birimi"
          :allow-editing="false"
        /> -->

        <DxColumn :width="90" data-field="PRICEUNIT" caption="Para Birimi">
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
        />
        <DxColumn
          :width="80"
          data-field="OR_TISKONTO_1"
          format="#,##0.00"
          alignment="right"
          dataType="number"
          caption="İskonto"
          :visible="false"
        />
        <DxColumn
          :width="90"
          data-field="OR_ISKONTOLU_TUTAR"
          format="#,##0.00"
          alignment="right"
          dataType="number"
          caption="Net Tutar"
          :allow-editing="false"
          :visible="false"
          :calculate-cell-value="iskontoluTutarHesapla"
        />
        <DxColumn
          :width="110"
          data-field="RTESTARIH"
          data-type="date"
          caption="Teslim Tarihi"
        />

        <DxColumn
          :width="120"
          data-field="SEVK_MIKTAR"
          caption="Sevk Miktar"
          alignment="right"
          format="#,##0.###"
          dataType="number"
          :allow-editing="false"
        >
        </DxColumn>

        <DxColumn
          :width="120"
          data-field="BAKIYE_MIKTAR"
          caption="Bakiye Miktar"
          alignment="right"
          format="#,##0.###"
          dataType="number"
          :allow-editing="false"
          :calculate-cell-value="bakiyeHesapla"
        >
        </DxColumn>

        <DxSummary>
          <DxTotalItem
            column="OR_TUTAR"
            value-format="#,##0.00"
            summary-type="sum"
            display-format="{0}"
            alignment="right"
          />
          <DxTotalItem
            column="TL_TUTAR"
            value-format="#,##0.00"
            summary-type="sum"
            display-format="{0}"
            alignment="right"
          />
        </DxSummary>
        <!-- :calculate-cell-value="calcRowNetPrice" -->
      </DxDataGrid>
    </div>
    <vs-popup
      class="holamundo"
      title="Stok Kartı Seçim Ekranı"
      :active.sync="popupAdd"
    >
      <div class="vx-col w-full">
        <div class="vx-col w-full">
          <div class="vx-row full">
            <div class="vx-col lg:w-5/12">
              <h4>Ürün Seçiniz</h4>
            </div>
            <div class="vx-col lg:w-7/12">
              <vs-button
                color="success"
                style="margin-bottom: 10px"
                icon-pack="feather"
                class="lg:w-full"
                @click="popupUrunGoster"
                >Ekle</vs-button
              >
            </div>
          </div>
        </div>
        <v-select
          label="AD"
          :filterable="false"
          :options="urunler"
          v-model="secilenUrun"
          :getOptionLabel="(urunler) => urunler.AD"
          @search="urunonSearch"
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
      <div class="wx-row" style="height: 300px"></div>
    </vs-popup>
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
import GrupPopup from "../grupPopup.vue";
import DxList from "devextreme-vue/list";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import Field from "./customSelect/Field";
import Item from "./customSelect/Item";

import DxSelectBox from "devextreme-vue/select-box";
import DxTextArea from "devextreme-vue/text-area";
import DxTextBox from "devextreme-vue/text-box";
import { DxDropDownOptions } from "devextreme-vue/lookup";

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
import yaziciServisi from "../../yaziciServisi";

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default {
  props: ["url", "comp"],
  components: {
    DxList,
    DxCheckBox,
    DxPopup,
    GrupPopup,
    DxScrollView,
    DxDropDownOptions,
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
    DxScrolling,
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
      STOK46E: {
        EVRAKNO: "",
        SIPLEILGILINOTLAR_1: "",
        SIPLEILGILINOTLAR_2: "",
        SIPIALAN: {},
        SIPIVEREN: "",
        AMBCODE: {},
      },
      AMBCODEler: null,
      STOK46T: [
        {
          ACIKKAPALI: "",
          ID: "",
          KOD: "",
          KOD2: "",
          AD: "",
          SF_MIKTAR: 0,
          SF_SF_UNIT: "",
          OR_FIYAT: 0,
          KUR: 0,
          PRICEUNIT: "",
          OR_TISKONTO_1: 0,
          SEVK_MIKTAR: 0,
          BAKIYE: 0,
        },
      ],
      popupAdd: false,
      parabirimleri: null,
      kriterler1: {},
      oncekievrakno: "",
      musteriler: [],
      urunler: [],
      sipialanlar: [],
      selected: "",
      kriterler: {
        barkod: "",
        kodAdSource: {},
      },
      options: [],
      languages: lang,
      secilenMusteri: null,
      secilenUrun: null,
      secilenSipiAlan: null,
      selectedItemKeys: [],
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
    async getAMBCODE(x) {
      if (this.AMBCODEler == null) {
        this.kriterler1 = {
          queryKey: "STOK29AMBCODEGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.AMBCODEler = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.STOK46E.AMBCODE = this.AMBCODEler.filter((s) => s.KOD == x)[0].KOD;
      }
    },
    orTutarHesapla(row) {
      return row.SF_MIKTAR * row.OR_FIYAT;
    },
    tlTutarHesapla(row) {
      return row.SF_MIKTAR * row.OR_FIYAT * row.KUR;
    },
    iskontoluTutarHesapla(row) {
      return row.SF_MIKTAR * row.OR_FIYAT - row.OR_TISKONTO_1;
    },
    bakiyeHesapla(row) {
      return row.SF_MIKTAR - row.SEVK_MIKTAR;
    },
    async getParaBirimleri() {
      if (this.parabirimleri == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "*PUNIT",
          queryKey: "DinamikGrupDataGetir",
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
    musterionSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.musterisearch(loading, search, this);
      }
    },
    musterisearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "CarikodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.musteriler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    urunonSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.urunsearch(loading, search, this);
      }
    },
    urunsearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "UrunkodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.urunler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    sipialanonSearch(search, loading) {
      console.log(search);
      if (search.length >= 4) {
        loading(true);
        this.sipialansearch(loading, search, this);
      }
    },
    sipialansearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "Pers00AdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.sipialanlar = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async yeniSiparis() {
      this.EkranTemizle();
      this.$vs.loading();
      var request15 = {
        FunctionName: "YeniEvrakOlustur",
        MacroName: "D7KSUP010",
        JsonParams: "STOK46",
      };
      var response0 = await this.$http.post(
        "Com/MacroRunnerWithAuth",
        request15
      );
      var responseM = JSON.parse(response0.data.data);
      this.$vs.loading.close();
      if (responseM.result == true) {
        this.STOK46E.EVRAKNO = responseM.data;
      } else {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: responseM.message,
          acceptText: "Kapat",
          accept: null,
        });
      }
    },
    async kaydet() {
      var satirdata = this.dataSource.store()._array;
      console.log(satirdata);
      const req = [];
      satirdata.forEach((or) => {
        const reqItem = {
          ACIKKAPALI: or.ACIKKAPALI,
          ID: or.ID,
          KOD: or.KOD,
          KOD2: or.KOD2,
          AD: or.AD,
          SF_MIKTAR: or.SF_MIKTAR,
          SF_SF_UNIT: or.SF_SF_UNIT,
          OR_FIYAT: or.OR_FIYAT,
          KUR: or.KUR,
          PRICEUNIT: or.PRICEUNIT,
          OR_TISKONTO_1: or.OR_TISKONTO_1,
          RTESTARIH: or.RTESTARIH,
        };
        req.push(reqItem);
      });

      var jsonmodel = {
        EVRAKNO: this.STOK46E.EVRAKNO,
        MUSTERIKODU: this.secilenMusteri.KOD,
        SIPLEILGILINOTLAR_1: this.STOK46E.SIPLEILGILINOTLAR_1,
        SIPLEILGILINOTLAR_2: this.STOK46E.SIPLEILGILINOTLAR_2,
        SIPIALAN: this.secilenSipiAlan.KOD,
        SIPIVEREN: this.STOK46E.SIPIVEREN,
        AMBCODE: this.STOK46E.AMBCODE,
        data: req,
      };
      console.log(jsonmodel);
      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "YeniSiparisOlusturSTOK46",
        MacroName: "D7KSUP010",
        JsonParams: jsonconvert,
      };

      this.$vs.loading();
      var response0 = await this.$http.post("Com/MacroRunnerWithAuth", request);
      var response = JSON.parse(response0.data.data);
      this.$vs.loading.close();
      if (response == null) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "Evrak İşlenirken Hata Oluştu.!",
          acceptText: "Kapat",
          accept: null,
        });
        return;
      }

      if (response.result == false) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: response.message,
          acceptText: "Kapat",
          accept: null,
        });
      } else {
        this.$vs.dialog({
          color: "success",
          title: "Başarılı",
          text: "İşlem Başarılı Bir Şekilde Gerçekleştirildi",
          acceptText: "Kapat",
          accept: null,
        });
        this.EvrakYukle(this.STOK46E.EVRAKNO, "");
      }
    },
    async EvrakSil(deger) {
      this.oncekievrakno = this.STOK46E.EVRAKNO;
      var kriterler2 = {
        ModulName: "STOK46",
        DocNo: this.STOK46E.EVRAKNO,
      };

      var request = {
        FunctionName: "EvrakSil",
        MacroName: "D7KSUP010",
        JsonParams: JSON.stringify(kriterler2),
      };
      this.$vs.loading();
      var response0 = await this.$http.post("Com/MacroRunnerWithAuth", request);
      var response = JSON.parse(response0.data.data);
      this.$vs.loading.close();
      if (response.result == false) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: response.message,
          acceptText: "Kapat",
          accept: null,
        });
      } else {
        this.EkranTemizle();
      }
    },
    async EkranTemizle() {
      this.STOK46E.EVRAKNO = "";
      this.secilenMusteri = {
        AD: "",
        KOD: "",
      };
      this.STOK46E.SIPLEILGILINOTLAR_1 = "";
      this.STOK46E.SIPLEILGILINOTLAR_2 = "";
      this.secilenSipiAlan = {
        AD: "",
        KOD: "",
      };
      this.STOK46E.AMBCODE = "";
      this.STOK46E.SIPIVEREN = "";
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
    },
    async IlkEvrakaGit() {
      this.EvrakYukle("", "ilkevrak");
    },
    async SonEvrakaGit() {
      this.EvrakYukle("", "sonevrak");
    },
    async BirOncekiEvrakaGit() {
      var evrakno = this.STOK46E.EVRAKNO;
      if (this.STOK46E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.EvrakYukle(evrakno, "bironceki");
    },
    async BirSonrakiEvrakaGit() {
      var evrakno = this.STOK46E.EVRAKNO;
      if (this.STOK46E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.EvrakYukle(evrakno, "birsonraki");
    },
    async EvrakYukle(evrakno, islem) {
      this.$vs.loading();
      this.EkranTemizle();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      if (islem == "sonevrak") {
        this.kriterler1 = {
          metin1: "STOK46E",
          queryKey: "SonEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.STOK46E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "ilkevrak") {
        this.kriterler1 = {
          metin1: "STOK46E",
          queryKey: "IlkEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.STOK46E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "bironceki") {
        this.kriterler1 = {
          metin1: "STOK46E WHERE",
          metin2: evrakno,
          queryKey: "BirOncekiEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.STOK46E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "birsonraki") {
        this.kriterler1 = {
          metin1: "STOK46E WHERE",
          metin2: evrakno,
          queryKey: "BirSonrakiEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        console.log(deger.length);
        if (deger.length > 0) {
          this.STOK46E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "") {
        this.STOK46E.EVRAKNO = ("          " + evrakno).substr(-10);
      }

      if (evrakno != "" && this.STOK46E.EVRAKNO == "") {
        this.STOK46E.EVRAKNO = evrakno;
      }

      if (this.STOK46E.EVRAKNO != "") {
        this.kriterler1 = {
          metin1: this.STOK46E.EVRAKNO,
          queryKey: "Stok46eSiparisBilgileriniGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        var degerE = JSON.parse(response.data.data.dataJson);

        this.secilenMusteri = {
          AD: degerE[0].MUSTERIKODU_AD,
          KOD: degerE[0].MUSTERIKODU,
        };
        this.secilenSipiAlan = {
          AD: degerE[0].SIPIALAN,
          KOD: degerE[0].SIPIALAN,
        };
        this.STOK46E.SIPIVEREN = degerE[0].SIPIVEREN;
        this.getAMBCODE(degerE[0].AMBCODE !== "" ? degerE[0].AMBCODE : null);
        this.STOK46E.SIPLEILGILINOTLAR_1 = degerE[0].SIPLEILGILINOTLAR_1;
        this.STOK46E.SIPLEILGILINOTLAR_2 = degerE[0].SIPLEILGILINOTLAR_2;

        this.kriterler1 = {
          metin1: this.STOK46E.EVRAKNO,
          queryKey: "Stok46tSiparisBilgileriniGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        var degerT = JSON.parse(response.data.data.dataJson);
        degerT.forEach((or) => {
          this.dataSource
            .store()
            .insert(or)
            .then(() => this.dataSource.reload());
        });
      }

      //bunu kullanmak için yukarıya import edilmesi gerekiyot yaziciServisinin
      //evrak numarası ve aktif komponent key iletmek evrak yüklendiğinde bu olması şart
      yaziciServisi.evrakSec(
        this.STOK46E.EVRAKNO,
        this.comp.key,
        "SatinAlmaSiparisYazdirmaEvrak",
        this.$http
      );

      this.$vs.loading.close();
    },
    async satirEkle() {
      this.popupAdd = true;
    },
    async popupUrunGoster() {
      this.dataSource
        .store()
        .insert({
          ACIKKAPALI: "",
          KOD: this.secilenUrun.KOD,
          KOD2: this.secilenUrun.KOD2,
          AD: this.secilenUrun.AD,
          SF_MIKTAR: 0,
          SF_SF_UNIT: this.secilenUrun.IUNIT,
          OR_FIYAT: 0,
          KUR: 0,
          PRICEUNIT: "",
          OR_TISKONTO_1: 0,
          RTESTARIH: this.formatDate(new Date()),
          SEVK_MIKTAR: 0,
        })
        .then(() => this.dataSource.reload());
      this.popupAdd = false;
    },
    formatDate(newDate) {
      return moment(newDate).format("YYYY/MM/DD");
    },
    formuYazdir(html) {
      //BU NOKTARA HTML İÇİN ÖZEL OLMASI BİZİ YORAR DİYE BÖYLE BİR AYAR ÇEKİYORUM BUNA BİR YOL BULUCAZ
    },
  },
  created() {
    this.getParaBirimleri();
    this.getAMBCODE();
    var self = this;

    emitter.on("EvragiYukleSTOK46", function (evrakno) {
      self.EvrakYukle(evrakno, "");
    });

    emitter.on("YazdirmaDinleyicisi", function (html, selectedComp) {
      if (self.comp.key == selectedComp) {
        if (self.STOK46E != null || self.STOK46E != undefined) {
          if (self.STOK46E.EVRAKNO != null || self.STOK46E.EVRAKNO != "") {
            self.formuYazdir(html);
          }
        }
      }
    });
  },
};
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
