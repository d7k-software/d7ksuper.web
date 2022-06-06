<template>
  <div class="">
    <!-- butonlar grup -->
    <div class="vx-row" style="margin: 0">
      <div class="vx-col w-full lg:w-2/12 sm:w-2/12 md:w-2/12">
        <div class="vx-row">
          <div
            class="vx-col w-full lg:w-6/12 sm:w-6/12 md:w-6/12"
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
            class="vx-col w-full lg:w-6/12 sm:w-6/12 md:w-6/12"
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
            class="vx-col w-full lg:w-6/12 sm:w-6/12 md:w-6/12"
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
            class="vx-col w-full lg:w-6/12 sm:w-6/12 md:w-6/12"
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

      <div class="vx-col w-full lg:w-10/12 sm:w-10/12 md:w-10/12">
        <div class="vx-row" style="margin: 0px !important">
          <div
            class="vx-col w-full lg:w-2/12 sm:w-2/12 md:w-2/12"
            style="padding: 0px; margin-left: 1% !important"
          >
            <div class="vx-col w-full">
              <h4>Sipariş No</h4>
              <br />
            </div>
            <vs-input
              disabled
              class="w-full"
              style="width: 100% !important"
              v-model="TEKL40E.EVRAKNO"
            />
          </div>

          <div
            class="vx-col w-full lg:w-2/12 sm:w-2/12 md:w-2/12"
            style="padding: 0px; margin-left: 1% !important"
          >
            <div class="vx-col w-full">
              <div class="vx-col w-full">
                <h4>Sipariş Tarihi</h4>
                <br />
              </div>
              <vs-input
                disabled
                class="w-full"
                style="width: 100% !important"
                v-model="TEKL40E.TARIH"
                :format="kriterDateFormat"
              />
            </div>
          </div>
          <div
            class="vx-col w-full lg:w-2/12 sm:w-2/12 md:w-2/12"
            style="padding: 0px; margin-left: 1% !important"
          >
            <div class="vx-col w-full">
              <h4>Müşteri Tamsilcisi</h4>
              <br />
            </div>
            <vs-input
              disabled
              class="w-full"
              style="width: 100% !important"
              v-model="TEKL40E.SIPIALAN_AD"
            />
          </div>

          <div
            class="vx-col w-full lg:w-5/12 sm:w-5/12 md:w-5/12"
            style="padding: 0px; margin-left: 1% !important"
          >
            <div class="vx-col w-full">
              <h4>Müşteri</h4>
              <br />
            </div>
            <vs-input
              disabled
              class="w-full"
              style="width: 100% !important"
              v-model="TEKL40E.MUSTERIKODU_AD"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- <vs-divider /> -->
    <div
      class="vx-row w-full"
      style="width: 100%; margin: 0px; padding-bottom: 10px; padding-top: 10px"
    >
      <DxDataGrid
        id="gridContainer"
        ref="DetayGridi"
        width="100%"
        :data-source="dataSource"
        :show-row-lines="true"
        :show-borders="true"
        :remote-operations="false"
        :word-wrap-enabled="true"
        :column-min-width="50"
        :allow-column-reordering="true"
        :allow-column-resizing="true"
        :column-auto-width="true"
        column-resizing-mode="widget"
      >
        <!-- column-resizing-mode="widget" -->

        <DxScrolling column-rendering-mode="virtual" />
        <!-- <DxSummary>
                <DxTotalItem column="TUTAR" summary-type="sum" />
              </DxSummary> -->
        <DxEditing
          :allow-updating="false"
          :allow-adding="false"
          :allow-deleting="false"
          :use-icons="true"
          mode="cell"
        />
        <DxPaging :enabled="false" />
        <DxColumn data-field="ID" caption="ID" :visible="false" />

        <DxColumn
          :width="10"
          data-field="SRNUM"
          alignment="center"
          caption="NO"
          :visible="true"
        />

        <DxColumn
          :width="40"
          data-field="ACIKKAPALI"
          caption="A/K"
          :allow-editing="false"
          :visible="false"
        >
        </DxColumn>

        <DxColumn
          :width="70"
          data-field="FOKOD"
          caption="FoKod"
          :allow-editing="false"
          :visible="false"
        >
        </DxColumn>

        <DxColumn
          :width="120"
          data-field="KOD"
          caption="Stok Kodu"
          :allow-editing="false"
          :visible="true"
        >
        </DxColumn>

        <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false" />

        <DxColumn
          :width="70"
          data-field="SGK_1"
          caption="Uzunluk"
          :allow-editing="false"
          :visible="true"
        >
          <DxLookup
            :data-source="sgk1leri"
            display-expr="KOD"
            value-expr="KOD"
          />
        </DxColumn>
        <DxColumn
          :width="50"
          data-field="SGK_2"
          caption="En"
          :visible="true"
          :allow-editing="false"
        >
          <DxLookup
            :data-source="sgk2leri"
            display-expr="KOD"
            value-expr="KOD"
          />
        </DxColumn>
        <DxColumn
          :width="80"
          data-field="SGK_3"
          caption="Yükseklik"
          :visible="true"
          :allow-editing="false"
        >
          <DxLookup
            :data-source="sgk3leri"
            display-expr="KOD"
            value-expr="KOD"
          />
        </DxColumn>

        <DxColumn
          :width="80"
          data-field="REFTEXT01"
          caption="İç Renk"
          :allow-editing="false"
        />

        <DxColumn
          :width="80"
          data-field="REFTEXT02"
          caption="Dış Renk"
          :allow-editing="false"
        />

        <DxColumn
          :width="500"
          data-field="FOACIKLAMA"
          caption="Özellikleri"
          :allow-editing="false"
          :visible="true"
        >
        </DxColumn>

        <DxColumn
          :width="190"
          data-field="NOTES"
          caption="Ek Notlar"
          :allow-editing="false"
        />

        <DxColumn
          :width="60"
          data-field="SF_MIKTAR"
          caption="Miktar"
          alignment="right"
          format="#,##0.###"
          dataType="number"
          :allow-editing="false"
        >
        </DxColumn>
        <DxColumn
          :width="40"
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
          :visible="false"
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
          :visible="false"
        />
        <!-- :calculate-cell-value="calcRowPrice" -->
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
          :visible="false"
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
          :visible="false"
        />

        <DxColumn
          :width="120"
          data-field="SEVK_MIKTAR"
          caption="Sevk Miktar"
          alignment="right"
          format="#,##0.###"
          dataType="number"
          :allow-editing="false"
          :visible="false"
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
          :visible="false"
        >
        </DxColumn>

        <DxColumn
          :width="60"
          :fixed="true"
          fixedPosition="right"
          cellTemplate="template1"
        ></DxColumn>

        <template #template1="{ data }">
          <div class="row">
            <vs-button
              style="
                padding: 0.15rem 2rem !important;
                padding-left: 0px !important;
                background-color: #6c7b8b !important;
                width: 40px;
              "
            >
              <vx-tooltip
                text="Özellik Seçim"
                style="text-align: center; margin: auto"
              >
                <vs-avatar
                  style="height: 100%"
                  icon-pack="feather"
                  icon="icon-more-horizontal"
                  @click="degerSecim(data)"
                />
              </vx-tooltip>
            </vs-button>
          </div>
        </template>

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
      dataSourceDetay1: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      dataSourceDetay2: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      checkBoxesMode: "always",
      columnsDetay1: [
        {
          visibleIndex: 0,
          caption: "ID",
          dataField: "ID",
          dataType: "string",
          visible: false,
        },
        {
          visibleIndex: 1,
          caption: "Modül",
          dataField: "MODUL",
          dataType: "string",
          visible: false,
          width: "160px",
        },
        {
          visibleIndex: 2,
          caption: "Alan",
          dataField: "ALAN",
          dataType: "string",
          visible: false,
          width: "120px",
        },
        {
          visibleIndex: 2,
          caption: "Grup",
          dataField: "GRUP",
          dataType: "string",
          visible: true,
          width: "120px",
        },
        //groupIndex: 0,
        {
          visibleIndex: 2,
          caption: "Açıklama",
          dataField: "ACIKLAMA",
          dataType: "string",
          visible: true,
          width: "560px",
        },
        {
          visibleIndex: 2,
          caption: "Değer",
          dataField: "DEGER",
          dataType: "string",
          visible: false,
          width: "100px",
        },
      ],
      sevkcounterDanger: 50,
      notcounterDanger: 70,
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
      bugun: {
        year: new Date().getFullYear(),
        month: new Date().getMonth(),
        day: new Date().getDay(),
      },
      TEKL40E: {
        EVRAKNO: "",
        EVRAKNO2: "",
        SIPLEILGILINOTLAR_1: "",
        SIPLEILGILINOTLAR_2: "",
        SIPLEILGILINOTLAR_3: "",
        SIPLEILGILINOTLAR_4: "",
        SIPIALAN: {},
        SIPIVEREN: "",
        GK_1: {},
        TARIH: null,
        REFTARIH1: null,
        SHIPTO_UNVAN_1: "",
        SHIPTO_UNVAN_2: "",
        SEVKADRESI_1: "",
        SEVKADRESI_2: "",
        SEVKADRESI_3: "",
        NOT1: "",
        NOT2: "",
        NOT3: "",
        NOT4: "",
        RNOT1: "",
        RNOT2: "",
      },
      gk_1_leri: null,
      TEKL40T: [
        {
          ACIKKAPALI: "",
          SRNUM: 0,
          ID: "",
          KOD: "",
          AD: "",
          SF_MIKTAR: 0,
          SF_SF_UNIT: "",
          OR_FIYAT: 0,
          KUR: 0,
          PRICEUNIT: "",
          OR_TISKONTO_1: 0,
          SEVK_MIKTAR: 0,
          BAKIYE: 0,
          SGK_1: "",
          SGK_2: "",
          SGK_3: "",
          REFTEXT01: "",
          REFTEXT02: "",
          NOTES: "",
        },
      ],
      popupAdd: false,
      popupAdd1: false,
      popupAdd2: false,
      popupacilandata: null,
      popupacilandata2: null,
      parabirimleri: null,
      sgk1leri: null,
      sgk2leri: null,
      sgk3leri: null,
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
      selectedRowKeys: [],
      deleteRecords: () => {
        this.selectedItemKeys.forEach((key) => {
          this.dataSource.store().remove(key);
        });
        this.selectedItemKeys = [];
        this.dataSource.reload();
      },
      aktifPopupBaslik: "",
      aktifPopupTablo: "",
      aktifPopupEvrakNo: "",
      aktifPopupVeriler: [],
      secilililer: [],
      aktifPopupAc: false,
    };
  },

  methods: {
    async degerSecim(data) {
      this.secilililer = [];
      this.selectedRowKeys = [];

      this.popupAdd1 = true;

      var users = JSON.parse(localStorage.getItem("UserData"));

      this.popupacilandata = data;
      this.$vs.loading();

      this.kriterler1 = {
        metin1: this.TEKL40E.EVRAKNO.trim() + data.data.ID,
        metin2: users.erpUserName,
        queryKey: "UretimSiparisBilgilendirmeFormuSecimleri",
      };

      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      if (response !== null) {
        this.dataSourceDetay1 = new DataSource({
          store: new ArrayStore({
            data: JSON.parse(response.data.data.dataJson),
            key: "ID",
          }),
        });
        this.secilililer = this.dataSourceDetay1
          .store()
          ._array.filter((s) => s.DEGER.trim() === "E");
        this.secilililer.forEach((s) => {
          this.selectedRowKeys.push(s.ID);
        });
      } else {
        this.dataSourceDetay1 = new DataSource({
          store: new ArrayStore({
            data: null,
            key: "ID",
          }),
        });
      }

      this.$vs.loading.close();
    },

    async EkranTemizle() {
      this.TEKL40E.EVRAKNO = "";
      this.TEKL40E.EVRAKNO2 = "";
      this.secilenMusteri = null;
      this.TEKL40E.SIPLEILGILINOTLAR_1 = "";
      this.TEKL40E.SIPLEILGILINOTLAR_2 = "";
      this.TEKL40E.SIPLEILGILINOTLAR_3 = "";
      this.TEKL40E.SIPLEILGILINOTLAR_4 = "";
      this.TEKL40E.SHIPTO_UNVAN_1 = "";
      this.TEKL40E.SHIPTO_UNVAN_2 = "";
      this.TEKL40E.SEVKADRESI_1 = "";
      this.TEKL40E.SEVKADRESI_2 = "";
      this.TEKL40E.SEVKADRESI_3 = "";
      this.TEKL40E.GK_1 = "";

      this.TEKL40E.NOT1 = "";
      this.TEKL40E.NOT2 = "";
      this.TEKL40E.NOT3 = "";
      this.TEKL40E.NOT4 = "";
      this.TEKL40E.RNOT1 = "";
      this.TEKL40E.RNOT2 = "";

      this.secilenSipiAlan = null;
      this.TEKL40E.SIPIVEREN = "";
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
      var evrakno = this.TEKL40E.EVRAKNO2;
      this.EvrakYukle(evrakno, "bironceki");
    },
    async BirSonrakiEvrakaGit() {
      console.clear();
      console.log(this.TEKL40E.EVRAKNO2);
      var evrakno = this.TEKL40E.EVRAKNO2;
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
          metin1: "ORFICHE",
          queryKey: "SonEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.TEKL40E.EVRAKNO = deger[0].EVRAKNO;
          this.TEKL40E.EVRAKNO2 = deger[0].EVRAKNO2;
        }
      } else if (islem == "ilkevrak") {
        this.kriterler1 = {
          metin1: "ORFICHE",
          queryKey: "IlkEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.TEKL40E.EVRAKNO = deger[0].EVRAKNO;
          this.TEKL40E.EVRAKNO2 = deger[0].EVRAKNO2;
        }
      } else if (islem == "bironceki") {
        this.kriterler1 = {
          metin1: "ORFICHE",
          metin2: String(evrakno),
          queryKey: "BirOncekiEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.TEKL40E.EVRAKNO = deger[0].EVRAKNO;
          this.TEKL40E.EVRAKNO2 = deger[0].EVRAKNO2;
        }
      } else if (islem == "birsonraki") {
        this.kriterler1 = {
          metin1: "ORFICHE",
          metin2: String(evrakno),
          queryKey: "BirSonrakiEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);

        if (deger.length > 0) {
          this.TEKL40E.EVRAKNO = deger[0].EVRAKNO;
          this.TEKL40E.EVRAKNO2 = deger[0].EVRAKNO2;
        }
      } else if (islem == "") {
        this.TEKL40E.EVRAKNO2 = evrakno;
      }

      if (evrakno != "" && this.TEKL40E.EVRAKNO2 == "") {
        this.TEKL40E.EVRAKNO2 = evrakno;
      }

      if (this.TEKL40E.EVRAKNO != "") {
        this.kriterler1 = {
          metin1: this.TEKL40E.EVRAKNO,
          queryKey: "ProformaInvoiceEvrakBilgileriByEvrakNo",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        var degerE = JSON.parse(response.data.data.dataJson);
        this.TEKL40E.MUSTERIKODU = degerE[0].MUSTERIKODU;
        this.TEKL40E.MUSTERIKODU_AD = degerE[0].MUSTERIKODU_AD;

        this.TEKL40E.SIPIALAN = degerE[0].SIPIALAN;
        this.TEKL40E.SIPIALAN_AD = degerE[0].SIPIALAN_AD;

        this.TEKL40E.SIPIVEREN = degerE[0].SIPIVEREN.trim();
        this.TEKL40E.SIPLEILGILINOTLAR_1 = "";
        this.TEKL40E.SIPLEILGILINOTLAR_2 = "";
        this.TEKL40E.SIPLEILGILINOTLAR_3 = "";
        this.TEKL40E.SIPLEILGILINOTLAR_4 = "";
        this.TEKL40E.TARIH = degerE[0].TARIH;
        this.TEKL40E.REFTARIH1 = null;
        this.TEKL40E.SHIPTO_UNVAN_1 = "";
        this.TEKL40E.SHIPTO_UNVAN_2 = "";
        this.TEKL40E.SEVKADRESI_1 = "";
        this.TEKL40E.SEVKADRESI_2 = "";
        this.TEKL40E.SEVKADRESI_3 = "";

        this.TEKL40E.NOT1 = "";
        this.TEKL40E.NOT2 = "";
        this.TEKL40E.NOT3 = "";
        this.TEKL40E.NOT4 = "";
        this.TEKL40E.RNOT1 = "";
        this.TEKL40E.RNOT2 = "";

        this.$vs.loading.close();

        return;

        this.kriterler1 = {
          metin1: this.TEKL40E.EVRAKNO,
          queryKey: "Stok40tUretimSiparisFormuBilgileriniGetir",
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

      this.$vs.loading.close();
    },

    formatDate(newDate) {
      return moment(newDate).format("YYYY/MM/DD");
    },
  },
  created() {
    var self = this;

    emitter.on("EvragiYukleSTOK40", function (evrakno) {
      self.EvrakYukle(evrakno, "");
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
<style scoped>
.vs-input {
  color: brown;
  font-size: 1.5rem !important;
}
</style>




