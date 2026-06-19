<template>
  <div id="stok-giris-fisi-page">
    <!-- butonlar grup -->
    <div class="vx-row">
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
        <div class="vx-row" style>
          <div
            class="vx-col w-full lg:w-3/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="success"
              class="lg:w-full"
              style="height: 83px; padding: 0"
              @click="yeniEvrak"
            >
              <feather-icon icon="PlusCircleIcon"></feather-icon>
              <br />Yeni Evrak
            </vs-button>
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
              <br />Satır Ekle
            </vs-button>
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
              <br />Kaydet
            </vs-button>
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
            >
              <feather-icon icon="Trash2Icon"></feather-icon>
              <br />Sil
            </vs-button>
          </div>
        </div>
      </div>
      <div class="vx-col w-full lg:w-7/12 stok-giris-form-col">
        <div class="vx-row stok-giris-kriter-row">
          <div class="vx-col w-full lg:w-2/12 stok-giris-kriter-field">
            <label class="kriter-label">Evrak No</label>
            <div class="kriter-input-wrap kriter-input-wrap--readonly">
              <vs-input
                disabled
                class="w-full kriter-input"
                v-model="TBLE.EVRAKNO"
              />
            </div>
          </div>

          <div class="vx-col w-full lg:w-2/12 stok-giris-kriter-field">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('TARIH') }"
              >Tarih</label
            >
            <DxDateBox
              class="kriter-date-box"
              :value="bugun"
              type="date"
              v-model="TBLE.TARIH"
              :format="kriterDateFormat"
              :show-clear-button="true"
            />
          </div>

          <div class="vx-col w-full lg:w-4/12 stok-giris-kriter-field">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('AMBCODE') }"
              >Depo</label
            >
            <div class="kriter-input-wrap kriter-select-wrap">
              <vs-select
                :options="AMBCODEler"
                autocomplete
                class="w-full kriter-select"
                v-model="TBLE.AMBCODE"
                width="100%"
              >
                <vs-select-item
                  :key="index"
                  :value="item.KOD"
                  :text="item.KOD + ' - ' + item.AD"
                  v-for="(item, index) in AMBCODEler"
                />
              </vs-select>
              <button
                v-if="hasDepoKriter(TBLE.AMBCODE)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('AMBCODE')"
              >
                ×
              </button>
            </div>
          </div>

          <div class="vx-col w-full lg:w-4/12 stok-giris-kriter-field">
            <label class="kriter-label">Nitelik</label>
            <div
              class="kriter-input-wrap kriter-select-wrap"
              :class="{ 'kriter-input-wrap--readonly': zorunluNitelikKodu > 0 }"
            >
              <vs-select
                :options="NITELIKLER"
                autocomplete
                class="w-full kriter-select"
                v-model="TBLE.NITELIK"
                width="100%"
                :disabled="zorunluNitelikKodu > 0"
              >
                <vs-select-item
                  :key="index"
                  :value="item.KOD"
                  :text="item.KOD + ' - ' + item.AD"
                  v-for="(item, index) in NITELIKLER"
                />
              </vs-select>
              <button
                v-if="zorunluNitelikKodu <= 0 && hasDepoKriter(TBLE.NITELIK)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('NITELIK')"
              >
                ×
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="vx-row mt-1 stok-giris-kriter-row">
      <div class="vx-col w-full stok-giris-kriter-field">
        <label class="kriter-label">Not Alanı</label>
        <div class="kriter-input-wrap">
          <vs-input
            label
            class="w-full kriter-input"
            v-model="TBLE.ACIKLAMA"
          />
          <button
            v-if="hasTextKriter(TBLE.ACIKLAMA)"
            type="button"
            class="kriter-clear-btn"
            title="Temizle"
            @click="clearKriter('ACIKLAMA')"
          >
            ×
          </button>
        </div>
      </div>
    </div>

    <div class="vx-row mt-2">
      <div class="vx-col w-full">
        <div ref="gridWrapper" class="w-full">
        <DxDataGrid
          id="gridContainer"
          :columns="columns"
          :data-source="dataSource"
          width="100%"
          :show-borders="true"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
          :row-alternation-enabled="true"
          :allow-column-resizing="true"
          :allow-column-reordering="true"
          :word-wrap-enabled="false"
          :show-row-lines="true"
          :column-auto-width="true"
          :selected-row-keys="selectedItemKeys"
          @selection-changed="selectionChanged"
          @context-menu-preparing="onContextMenuPreparing"
          :height="gridHeight"
        >
          <DxStateStoring
            :enabled="true"
            type="custom"
            storage-key="stok-giris-fisi-grid"
            :customSave="saveLayout"
          />
          <DxEditing
            :allow-updating="true"
            :allow-adding="false"
            :allow-deleting="true"
            mode="cell"
          />
          <DxPaging :enabled="false" />

          <template #parabirimiX="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="data.data.PUNIT_ORG"
                >
                  <vs-select-item
                    :key="index"
                    :value="item.KOD"
                    :text="item.AD"
                    v-for="(item, index) in paraBirimleri"
                  />
                </vs-select>
              </div>
            </div>
          </template>

          <template #sfcTemp="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="data.data.SF_VRI_VR_C"
                >
                  <vs-select-item
                    :key="index"
                    :value="item.KOD"
                    :text="item.KOD"
                    v-for="(item, index) in sfcDatas"
                  />
                </vs-select>
              </div>
            </div>
          </template>
          <template #locationTemp1="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="data.data.LOCATION1"
                >
                  <vs-select-item
                    :key="index"
                    :value="item.KOD"
                    :text="item.KOD"
                    v-for="(item, index) in locations1"
                  />
                </vs-select>
              </div>
            </div>
          </template>

          <template #locationTemp2="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="data.data.LOCATION2"
                >
                  <vs-select-item
                    :key="index"
                    :value="item.KOD"
                    :text="item.KOD"
                    v-for="(item, index) in locations2"
                  />
                </vs-select>
              </div>
            </div>
          </template>
          <template #locationTemp3="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="data.data.LOCATION3"
                >
                  <vs-select-item
                    :key="index"
                    :value="item.KOD"
                    :text="item.KOD"
                    v-for="(item, index) in locations3"
                  />
                </vs-select>
              </div>
            </div>
          </template>
          <template #locationTemp4="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="data.data.LOCATION4"
                >
                  <vs-select-item
                    :key="index"
                    :value="item.KOD"
                    :text="item.KOD"
                    v-for="(item, index) in locations4"
                  />
                </vs-select>
              </div>
            </div>
          </template>

          <DxSummary>
            <DxTotalItem
              column="SF_MIKTAR"
              value-format="#,##0.###"
              summary-type="sum"
              display-format="{0}"
              alignment="right"
            />
          </DxSummary>
        </DxDataGrid>
        </div>
      </div>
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
          <template slot="no-options">Ürün ara..</template>
          <template slot="option" slot-scope="option">
            <div class="d-center">{{ option["KOD"] }} - {{ option["AD"] }}</div>
          </template>
          <template slot="selected-option" slot-scope="option">
            <div class="selected d-center">
              {{ option["KOD"] }} - {{ option["AD"] }}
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
import etiketServisi from "../../etiketServisi.js";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";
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
import contextMenu from "../ui-elements/MixingMenu";
export default {
  props: ["url", "comp"],
  mixins: [contextMenu],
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
      checkBoxesMode: "always",
      allMode: "allPages",
      gridHeight: 400,
      kriterShowErrors: false,
      kriterInvalidFields: [],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
      bugun: {
        year: new Date().getFullYear(),
        month: new Date().getMonth(),
        day: new Date().getDay(),
      },
      TBLE: {
        EVRAKNO: "",
        TARIH: moment(new Date()).format("YYYY/MM/DD"),
        AMBCODE: "",
        NITELIK: "",
        ACIKLAMA: "",
      },
      AMBCODEler: null,
      DEPOLAR: [], // Nitelik için placeholder, şimdilik kullanılmıyor
      zorunluNitelikKodu: null,
      NITELIKLER: null,
      TBLT: [
        {
          ID: "",
          KOD: "",
          KOD2: "",
          AD: "",
          SERINO: "",
          SF_MIKTAR: 0,
          SF_SF_UNIT: "",
        },
      ],
      columns: [
        {
          visibleIndex: 0,
          caption: "ID",
          dataField: "ID",
          dataType: "string",
          visible: false,
        },
        {
          visibleIndex: 1,
          caption: "Stok Kodu",
          dataField: "KOD",
          dataType: "string",
          allowEditing: false,
          visible: true,
        },
        {
          visibleIndex: 2,
          caption: "Stok Adı",
          dataField: "AD",
          dataType: "string",
          allowEditing: false,
          visible: true,
        },
        {
          visibleIndex: 3,
          width: "180",
          caption: "Lot No",
          dataField: "LOTNUMBER",
          allowEditing: true,
          cssClass: "ColumnsAutomatic",
          dataType: "string",
          visible: true,
        },

        {
          visibleIndex: 4,
          width: "180",
          caption: "Seri No",
          dataField: "SERINO",
          dataType: "string",
          allowEditing: true,
          cssClass: "ColumnsAutomatic",
          visible: true,
        },

        {
          visibleIndex: 5,
          caption: "Miktar",
          width: "150",
          dataField: "SF_MIKTAR",
          allowEditing: true,
          cssClass: "ColumnsAutomatic",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
        },
        {
          visibleIndex: 6,
          caption: "Birim",
          width: "60",
          allowEditing: false,
          dataField: "SF_SF_UNIT",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 7,
          caption: "Fiyat",
          width: "150",
          dataField: "OR_FIYAT",
          allowEditing: true,
          cssClass: "ColumnsAutomatic",
          format: "#,##0.####",
          dataType: "number",
          visible: true,
        },
        {
          visibleIndex: 8,
          width: "120px",
          caption: "Para Birimi",
          allowEditing: false,
          cssClass: "ColumnsAutomatic",
          visible: true,
          cellTemplate: "parabirimiX",
        },
        {
          visibleIndex: 9,
          caption: "Kur",
          width: "90",
          dataField: "KUR",
          allowEditing: true,
          cssClass: "ColumnsAutomatic",
          format: "#,##0.####",
          dataType: "number",
          visible: true,
        },
        {
          visibleIndex: 10,
          width: "180",
          caption: "Üretim Tarih",
          dataField: "SF_VRI_NUM1",
          allowEditing: true,
          cssClass: "ColumnsAutomatic",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 11,
          width: "180",
          caption: "SKT.Tarih",
          dataField: "SF_VRI_NUM2",
          allowEditing: true,
          cssClass: "ColumnsAutomatic",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 12,
          width: "180",
          caption: "V1",
          dataField: "SF_VRI_VR_R1",
          allowEditing: true,
          cssClass: "ColumnsAutomatic",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 13,
          width: "180",
          caption: "V2",
          dataField: "SF_VRI_VR_R2",
          allowEditing: true,
          cssClass: "ColumnsAutomatic",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 14,
          width: "180",
          caption: "V3",
          dataField: "SF_VRI_VR_R3",
          allowEditing: true,
          cssClass: "ColumnsAutomatic",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 15,
          width: "180",
          caption: "F",
          dataField: "FOKOD",
          allowEditing: true,
          cssClass: "ColumnsAutomatic",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 16,
          width: "180",
          caption: "C",
          dataField: "SF_VRI_VR_C",
          allowEditing: true,
          cssClass: "ColumnsAutomatic",
          dataType: "string",
          visible: true,
          cellTemplate: "sfcTemp",
        },
        {
          visibleIndex: 17,
          width: "180",
          caption: "R",
          dataField: "SF_VRI_RECETE",
          allowEditing: true,
          cssClass: "ColumnsAutomatic",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 18,
          width: "180",
          caption: "L1",
          dataField: "LOCATION1",
          allowEditing: true,
          cssClass: "ColumnsAutomatic",
          dataType: "string",
          visible: true,
          cellTemplate: "locationTemp1",
        },
        {
          visibleIndex: 19,
          width: "180",
          caption: "L2",
          dataField: "LOCATION2",
          allowEditing: true,
          cssClass: "ColumnsAutomatic",
          dataType: "string",
          visible: true,
          cellTemplate: "locationTemp2",
        },
        {
          visibleIndex: 20,
          width: "180",
          caption: "L3",
          dataField: "LOCATION3",
          allowEditing: true,
          cssClass: "ColumnsAutomatic",
          dataType: "string",
          visible: true,
          cellTemplate: "locationTemp3",
        },
        {
          visibleIndex: 21,
          width: "180",
          caption: "L4",
          dataField: "LOCATION4",
          allowEditing: true,
          cssClass: "ColumnsAutomatic",
          dataType: "string",
          visible: true,
          cellTemplate: "locationTemp4",
        },
      ],
      dataSourceDetay1: null,
      popupAdd: false,
      popupAdd2: false,
      kriterler1: {},
      oncekievrakno: "",
      urunler: [],
      selected: "",
      kriterler: {
        barkod: "",
        kodAdSource: {},
      },
      pageSizes: 20,
      options: [],
      languages: lang,
      secilenUrun: null,

      selectedRowKeys: [],
      secilililer: [],
      popupacilandata: null,
      selectedItemKeys: [],
      paraBirimleri: [],
      sfcDatas: [],
      locations1: [],
      locations2: [],
      locations3: [],
      locations4: [],

      selectionChanged: (data) => {
        this.selectedItemKeys = data.selectedRowKeys;
      },
      deleteRecords: () => {
        this.selectedItemKeys.forEach((key) => {
          this.dataSource.store().remove(key);
        });
        this.selectedItemKeys = [];
        this.dataSource.reload();
        this.$nextTick(() => this.updateGridHeight());
      },
    };
  },

  methods: {
    updateGridHeight() {
      updateContentHeight(this, "gridWrapper", "gridHeight");
    },
    hasTextKriter(value) {
      return value != null && String(value).trim() !== "";
    },
    hasDepoKriter(value) {
      return value != null && value !== "";
    },
    hasDateKriter(value) {
      return value != null && value !== "";
    },
    clearKriter(field) {
      if (field === "ACIKLAMA") {
        this.TBLE.ACIKLAMA = "";
        return;
      }
      if (field === "AMBCODE") {
        this.TBLE.AMBCODE = "";
        return;
      }
      if (field === "NITELIK") {
        this.TBLE.NITELIK = "";
        return;
      }
      if (field === "TARIH") {
        this.TBLE.TARIH = null;
      }
    },
    isKriterEmpty(field) {
      if (field === "TARIH") {
        return !this.hasDateKriter(this.TBLE.TARIH);
      }
      if (field === "AMBCODE") {
        return !this.hasDepoKriter(this.TBLE.AMBCODE);
      }
      return false;
    },
    isKriterLabelError(field) {
      if (!this.kriterShowErrors || !this.kriterInvalidFields.includes(field)) {
        return false;
      }
      return this.isKriterEmpty(field);
    },
    getKaydetRequiredKriterler() {
      return ["TARIH", "AMBCODE"];
    },
    validateKaydetKriterler() {
      this.kriterShowErrors = true;
      this.kriterInvalidFields = this.getKaydetRequiredKriterler().filter(
        (field) => this.isKriterEmpty(field)
      );
      return this.kriterInvalidFields.length === 0;
    },
    async initTable() {
      try {
        var settings = await this.$http.get(
          "v1/UserSetting/GetSettingByComponentKey?componentKey=" +
            this.comp.key
          //
        );
        var columsData = settings.data.data.settingText;

        if (columsData != "") {
          this.columns = eval(columsData);
        }
      } catch (error) {}
    },
    async saveLayout(state) {
      state.columns.forEach((element) => {
        var column_custom_ref = this.columns.filter(
          (x) => x.dataField == element.dataField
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
      var compKey = this.comp.key;
      var user = JSON.parse(localStorage.getItem("UserData"));
      var userId = user.id;

      for (var i = 0; i < this.columns.length; i++) {
        if (this.columns[i].allowEditing != undefined) {
          var satir = state.columns.filter(
            (s) => s.dataField == this.columns[i].dataField
          );

          if (satir != null) {
            satir[0].allowEditing = this.columns[i].allowEditing;
          }
        }
        if (this.columns[i].cssClass != undefined) {
          var satircss = state.columns.filter(
            (s) => s.dataField == this.columns[i].dataField
          );

          if (satircss != null) {
            satircss[0].cssClass = this.columns[i].cssClass;
          }
        }
      }

      var request = {
        userId: userId,
        componentKey: compKey,
        settingText: JSON.stringify(state.columns),
      };
      var response = await this.$http.post(
        "v1/UserSetting/AddSettingByComponent",
        request
      );
    },
    onSelectionChanged({ selectedRowKeys, selectedRowsData }) {
      this.secilililer = selectedRowsData;
    },
    async secilenStoklariEkle() {
      var satirdata = this.secilililer;
      var miktar = this.popupacilandata.data.SF_MIKTAR;
      const req = [];
      satirdata.forEach((or) => {
        const reqItem = {
          KOD: this.popupacilandata.data.KOD,
          KOD2: this.popupacilandata.data.KOD2,
          AD: this.popupacilandata.data.AD,
          SERINO: or.SERINO,
          SF_MIKTAR: or.SF_MIKTAR,
          SF_SF_UNIT: this.popupacilandata.data.SF_SF_UNIT,
        };
        miktar = miktar - or.SF_MIKTAR;
        req.push(reqItem);
      });
      if (miktar < 0) {
        this.dataSource.store().remove(this.popupacilandata.data.ID);
      } else if (miktar > 0 && miktar !== this.popupacilandata.data.SF_MIKTAR) {
        const reqItem = {
          ID: this.popupacilandata.data.ID,
          KOD: this.popupacilandata.data.KOD,
          KOD2: this.popupacilandata.data.KOD2,
          AD: this.popupacilandata.data.AD,
          SERINO: "",
          SF_MIKTAR: miktar,
          SF_SF_UNIT: this.popupacilandata.data.SF_SF_UNIT,
        };
        req.push(reqItem);
        this.dataSource.store().remove(this.popupacilandata.data.ID);
      }
      req.forEach((or) => {
        this.dataSource
          .store()
          .insert({
            KOD: or.KOD,
            KOD2: or.KOD2,
            AD: or.AD,
            SERINO: or.SERINO,
            SF_MIKTAR: or.SF_MIKTAR,
            SF_SF_UNIT: or.SF_SF_UNIT,
          })
          .then(() => {
            this.dataSource.reload();
            this.$nextTick(() => this.updateGridHeight());
          });
      });

      this.popupAdd2 = false;
    },

    async getAMBCODE(x) {
      if (this.AMBCODEler == null) {
        this.kriterler1 = {
          queryKey: "STOK24AMBCODEGetir",
        };
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.AMBCODEler = JSON.parse(response.data.data.dataJson);
      }

      // Parametre yoksa / boşsa sadece listeyi yükle, seçim yapma
      if (!x) {
        return;
      }

      if (Array.isArray(this.AMBCODEler) && this.AMBCODEler.length > 0) {
        const found = this.AMBCODEler.find((s) => s.KOD == x);
        if (found) {
          this.TBLE.AMBCODE = found.KOD;
        }
      }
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
    async yeniEvrak() {
      this.EkranTemizle();
      // this.$vs.loading();
      // var request15 = {
      //   FunctionName: "YeniEvrakOlustur",
      //   MacroName: "D7KSUP010",
      //   JsonParams: "STOK24",
      // };
      // var response0 = await this.$http.post(
      //   "Com/MacroRunnerWithAuth",
      //   request15
      // );
      // var responseM = JSON.parse(response0.data.data);
      // this.$vs.loading.close();
      // if (responseM.result == true) {
      //   this.TBLE.EVRAKNO = responseM.data;
      //   this.EvrakYukle(this.TBLE.EVRAKNO, "");
      // } else {
      //   this.$vs.dialog({
      //     color: "danger",
      //     title: "Hata",
      //     text: responseM.message,
      //     acceptText: "Kapat",
      //     accept: null,
      //   });
      // }
    },
    async kaydet() {
      if (!this.validateKaydetKriterler()) {
        if (this.isKriterEmpty("TARIH")) {
          notify("Tarih Seçimi Boş Olamaz !", "error", 2000);
        } else if (this.isKriterEmpty("AMBCODE")) {
          notify("Depo Seçimi Boş Olamaz !", "error", 2000);
        }
        return;
      }

      var satirdata = this.dataSource.store()._array;

      if (satirdata.length == 0) {
        notify("Satırlar Boş Olamaz !", "error", 2000);
        return;
      }
      const req = [];
      for (let i = 0; i < satirdata.length; i++) {
        const or = satirdata[i];
        if (or.SF_MIKTAR == 0 || or.SF_MIKTAR == "" || or.SF_MIKTAR == null) {
          notify("Miktar Boş Olamaz!", "error", 2000);
          return;
        }
        if (or.PUNIT_ORG == "" || or.PUNIT_ORG == null) {
          notify("Para Birimi Boş Olamaz..!!", "error", 2000);
          return;
        }
        if (or.PUNIT_ORG.trim() != "TL") {
          if (or.KUR == 0 || or.KUR == null || or.KUR == "") {
            notify("Kur Bilgisi Boş Olamaz..!!", "error", 2000);
            return;
          }
        }
        const reqItem = {
          ID: or.ID,
          KOD: or.KOD,
          AD: or.AD,
          SERINO: or.SERINO,
          GIREN_MIKTAR: or.SF_MIKTAR,
          SF_SF_UNIT: or.SF_SF_UNIT,
          OR_FIYAT: or.OR_FIYAT,
          PUNIT_ORG: or.PUNIT_ORG,
          LOTNUMBER: or.LOTNUMBER,
          KUR: or.KUR,
          SF_VRI_NUM1: or.SF_VRI_NUM1,
          SF_VRI_NUM2: or.SF_VRI_NUM2,
          LOCATION1: or.LOCATION1,
          LOCATION2: or.LOCATION2,
          LOCATION3: or.LOCATION3,
          LOCATION4: or.LOCATION4,
          SF_VRI_RECETE: or.SF_VRI_RECETE,
          FOKOD: or.FOKOD,
          SF_VRI_VR_R3: or.SF_VRI_VR_R3,
          SF_VRI_VR_R2: or.SF_VRI_VR_R2,
          SF_VRI_VR_R1: or.SF_VRI_VR_R1,
          SF_VRI_VR_C: or.SF_VRI_VR_C,
        };
        req.push(reqItem);
      }
      var tarih = moment(this.TBLE.TARIH).format("YYYY/MM/DD");

      try {
        this.$vs.loading();
        var jsonmodel = {
          EVRAKNO: this.TBLE.EVRAKNO,
          AMBCODE: this.TBLE.AMBCODE,
          TARIH: tarih,
          NITELIK: this.TBLE.NITELIK,
          ACIKLAMA: this.TBLE.ACIKLAMA,
          data: req,
        };

        var request = {
          FunctionName: "d7kRun",
          MacroName: "D7KSUP007",
          JsonParams: JSON.stringify(jsonmodel),
          MacroKey: "StokGirisCikisFisiOlustur",
        };
        await this.$http
          .post("Com/RunMacroWithAuth", request)
          .then((response) => {
            this.$vs.loading.close();
            if (response.data.succeeded == false) {
              this.$vs.loading.close();
              this.$vs.dialog({
                color: "danger",
                title: "Hata",
                text: response.data.message,
                acceptText: "Kapat",
                accept: null,
              });
              return;
            } else {
              this.$vs.loading.close();
              var cevap = JSON.parse(response.data.data);
              notify("Kayıt Başarılı..!", "success", 2000);
              this.EvrakYukle(cevap.data, "");
            }
          });
      } catch {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "bir sorun oluştu lütfen tekrar deneyin.!",
          acceptText: "Kapat",
          accept: null,
        });
      }
    },
    async EvrakSil() {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Silme`,
        text: "Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();

          this.oncekievrakno = this.TBLE.EVRAKNO;
          var JsonParams = {
            ModulName: "STOK24",
            DocNo: this.TBLE.EVRAKNO,
          };
          var jsonconvert = JSON.stringify(JsonParams);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "EvrakSil",
          };
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then((response0) => {
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "İşlem Başarılı.",
                  color: "success",
                  position: "top-center",
                });
                this.$vs.loading.close();
                this.EkranTemizle();
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text:
                    "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" +
                    response.message,
                  color: "danger",
                  position: "top-center",
                });
                return;
              }
            })
            .catch((response) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text:
                  "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
                color: "danger",
                position: "top-center",
              });
            });
        },
      });
    },
    async EkranTemizle() {
      this.TBLE.EVRAKNO = "";
      this.TBLE.AMBCODE = "";
      this.TBLE.TARIH = moment(new Date()).format("YYYY/MM/DD");
      this.TBLE.NITELIK = "";
      this.TBLE.ACIKLAMA = "";
      if (this.zorunluNitelikKodu != null) {
        this.TBLE.NITELIK = this.zorunluNitelikKodu;
      }
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.kriterShowErrors = false;
      this.kriterInvalidFields = [];
      this.$nextTick(() => this.updateGridHeight());
    },
    async IlkEvrakaGit() {
      this.EvrakYukle("", "ilkevrak");
    },
    async SonEvrakaGit() {
      this.EvrakYukle("", "sonevrak");
    },
    async BirOncekiEvrakaGit() {
      var evrakno = this.TBLE.EVRAKNO;
      if (this.TBLE.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.EvrakYukle(evrakno, "bironceki");
    },
    async BirSonrakiEvrakaGit() {
      var evrakno = this.TBLE.EVRAKNO;
      if (this.TBLE.EVRAKNO == "") {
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
          metin1: "STOK24E",
          queryKey: "SonEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.TBLE.EVRAKNO = ("          " + deger[0].EVRAKNO.trim()).substr(
            -10
          );
        }
      } else if (islem == "ilkevrak") {
        this.kriterler1 = {
          metin1: "STOK24E",
          queryKey: "IlkEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.TBLE.EVRAKNO = ("          " + deger[0].EVRAKNO.trim()).substr(
            -10
          );
        }
      } else if (islem == "bironceki") {
        this.kriterler1 = {
          metin1: "STOK24E WHERE",
          metin2: evrakno,
          queryKey: "BirOncekiEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.TBLE.EVRAKNO = ("          " + deger[0].EVRAKNO.trim()).substr(
            -10
          );
        }
      } else if (islem == "birsonraki") {
        this.kriterler1 = {
          metin1: "STOK24E WHERE",
          metin2: evrakno,
          queryKey: "BirSonrakiEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.TBLE.EVRAKNO = ("          " + deger[0].EVRAKNO.trim()).substr(
            -10
          );
        }
      } else if (islem == "") {
        this.TBLE.EVRAKNO = ("          " + evrakno).substr(-10);
      }

      if (evrakno != "" && this.TBLE.EVRAKNO == "") {
        this.TBLE.EVRAKNO = evrakno;
      }

      if (this.TBLE.EVRAKNO != "") {
        this.kriterler1 = {
          metin1: this.TBLE.EVRAKNO,
          queryKey: "Stok24eEvrakBilgileriniGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        var degerE = JSON.parse(response.data.data.dataJson);
        this.getAMBCODE(degerE[0].AMBCODE !== "" ? degerE[0].AMBCODE : null);
        this.TBLE.TARIH = degerE[0].TARIH;
        this.TBLE.NITELIK = degerE[0].NITELIK;
        this.TBLE.ACIKLAMA = degerE[0].ACIKLAMA;

        this.kriterler1 = {
          metin1: this.TBLE.EVRAKNO,
          queryKey: "Stok24tEvrakBilgileriniGetir",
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
            .then(() => {
              this.dataSource.reload();
              this.$nextTick(() => this.updateGridHeight());
            });
        });
      }

      this.$vs.loading.close();
      this.$nextTick(() => this.updateGridHeight());

      etiketServisi.evrakSec(
        "",
        "GetStok24E",
        "GetStok24T",
        "",
        "GetStok24T",
        "pasif",
        this.TBLE.EVRAKNO
      );
    },
    async satirEkle() {
      this.popupAdd = true;
    },
    async popupUrunGoster() {
      this.dataSource
        .store()
        .insert({
          KOD: this.secilenUrun.KOD,
          AD: this.secilenUrun.AD,
          GIREN_MIKTAR: 0,
          SERINO: "",
          SF_SF_UNIT: this.secilenUrun.IUNIT,
          OR_FIYAT: 0,
          PUNIT_ORG: "TL",
          LOTNUMBER: "",
          SF_VRI_NUM1: "",
          SF_VRI_NUM2: "",
          KUR: 1,
          LOCATION1: "",
          LOCATION2: "",
          LOCATION3: "",
          LOCATION4: "",
          SF_VRI_RECETE: "",
          SF_VRI_RECETE: "",
          FOKOD: "",
          SF_VRI_VR_R3: "",
          SF_VRI_VR_R2: "",
          SF_VRI_VR_R1: "",
          SF_VRI_VR_C: "",
        })
        .then(() => {
          this.dataSource.reload();
          this.$nextTick(() => this.updateGridHeight());
        });
      this.popupAdd = false;
    },
    formatDate(newDate) {
      return moment(newDate).format("YYYY/MM/DD");
    },
    async paraBirimleriGetir() {
      this.kriterler1 = {
        queryKey: "ParaBirimleriGetirKlasik",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.paraBirimleri = satirlar;
        });
    },
    async getGrupkodlari() {
      this.kriterler1 = {
        metin1: "GECOUST",
        metin2: "SCVAR1",
        queryKey: "DinamikGrupDataGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.sfcDatas = JSON.parse(response.data.data.dataJson);
    },
    async getlocation1() {
      this.kriterler1 = {
        metin1: "GECOUST",
        metin2: "LOCAT1",
        queryKey: "DinamikGrupDataGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.locations1 = JSON.parse(response.data.data.dataJson);
    },
    async getlocation2() {
      this.kriterler1 = {
        metin1: "GECOUST",
        metin2: "LOCAT2",
        queryKey: "DinamikGrupDataGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.locations2 = JSON.parse(response.data.data.dataJson);
    },
    async getlocation3() {
      this.kriterler1 = {
        metin1: "GECOUST",
        metin2: "LOCAT3",
        queryKey: "DinamikGrupDataGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.locations3 = JSON.parse(response.data.data.dataJson);
    },
    async getlocation4() {
      this.kriterler1 = {
        metin1: "GECOUST",
        metin2: "LOCAT4",
        queryKey: "DinamikGrupDataGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.locations4 = JSON.parse(response.data.data.dataJson);
    },
    async nitelikZorunlumu() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;
          yetkiKontrol.forEach((or) => {
            if (or.key == "StokGirisZorunluNitelikKodu") {
              this.zorunluNitelikKodu = Number(or.value);
              this.TBLE.NITELIK = this.zorunluNitelikKodu;
            }
          });
        });

      return;
    },
    async getNitelikler() {
      this.kriterler1 = {
        queryKey: "Stok21veStok24NitelikGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.NITELIKLER = JSON.parse(response.data.data.dataJson);
    },
  },
  created() {
    this.getGrupkodlari();
    this.initTable();
    this.paraBirimleriGetir();
    this.getNitelikler();
    this.getAMBCODE();
    this.nitelikZorunlumu();

    this.getlocation1();
    this.getlocation2();
    this.getlocation3();
    this.getlocation4();

    var self = this;
    emitter.on("EvragiYukleSTOK24", function (evrakno) {
      self.EvrakYukle(evrakno, "");
    });
    etiketServisi.evrakSec(
      "",
      "GetStok24E",
      "GetStok24T",
      "",
      "GetStok24T",
      "pasif",
      ""
    );
  },
  mounted() {
    setupContentAreaHeight(this, "gridWrapper", "gridHeight");
    this.$nextTick(() => this.updateGridHeight());
  },
  beforeDestroy() {
    teardownContentAreaHeight(this);
  },
};
</script>
<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>

<style>
#stok-giris-fisi-page {
  --kriter-field-height: 36px;
}

#stok-giris-fisi-page .stok-giris-form-col {
  min-width: 0;
}

#stok-giris-fisi-page .stok-giris-kriter-field {
  min-width: 0;
}

#stok-giris-fisi-page .stok-giris-kriter-row {
  margin-left: -4px;
  margin-right: -4px;
  margin-bottom: 0;
}

#stok-giris-fisi-page .stok-giris-kriter-row > .vx-col {
  padding-left: 4px;
  padding-right: 4px;
}

#stok-giris-fisi-page .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  padding: 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

#stok-giris-fisi-page .kriter-label-error {
  color: #ea5455 !important;
}

#stok-giris-fisi-page .kriter-input-wrap {
  position: relative;
  min-height: var(--kriter-field-height);
}

#stok-giris-fisi-page .kriter-input-wrap--readonly .vs-con-input,
#stok-giris-fisi-page .kriter-input-wrap--readonly .vs-con-input-label {
  width: 100%;
  margin-bottom: 0 !important;
}

#stok-giris-fisi-page .kriter-input-wrap--readonly .vs-input--input,
#stok-giris-fisi-page .kriter-input-wrap--readonly .con-select--disabled .vs-select--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  line-height: var(--kriter-field-height) !important;
  font-size: 14px !important;
  border-radius: 4px;
  box-sizing: border-box;
}

#stok-giris-fisi-page .kriter-input-wrap .vs-con-input,
#stok-giris-fisi-page .kriter-input-wrap .vs-con-input-label,
#stok-giris-fisi-page .vs-con-input.kriter-input,
#stok-giris-fisi-page .vs-con-input-label.kriter-input {
  width: 100%;
  margin-bottom: 0 !important;
}

#stok-giris-fisi-page .kriter-input-wrap .kriter-input .vs-input--input,
#stok-giris-fisi-page .vs-input.kriter-input .vs-input--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  padding-left: 9px !important;
  padding-right: 22px !important;
  line-height: var(--kriter-field-height) !important;
  font-size: 14px !important;
  border-radius: 4px;
  box-sizing: border-box;
}

#stok-giris-fisi-page .kriter-select-wrap .con-select {
  width: 100%;
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
  margin-bottom: 0 !important;
}

#stok-giris-fisi-page .kriter-select-wrap .vs-select {
  width: 100%;
}

#stok-giris-fisi-page .kriter-select-wrap .vs-select--input,
#stok-giris-fisi-page .kriter-select-wrap input.vs-select--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  padding-left: 9px !important;
  padding-right: 52px !important;
  line-height: var(--kriter-field-height) !important;
  font-size: 14px !important;
  border-radius: 4px;
  box-sizing: border-box;
}

#stok-giris-fisi-page .kriter-date-box.dx-datebox.dx-texteditor {
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
}

#stok-giris-fisi-page .kriter-input-wrap .kriter-clear-btn {
  position: absolute;
  right: 5px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  border: none;
  background: transparent;
  color: #b0b0b0;
  font-size: 12px;
  line-height: 1;
  padding: 0;
  cursor: pointer;
  z-index: 2;
}

#stok-giris-fisi-page .kriter-input-wrap.kriter-select-wrap .kriter-clear-btn {
  right: 28px;
}

#stok-giris-fisi-page .kriter-input-wrap .kriter-clear-btn:hover {
  color: #ea5455;
}

#stok-giris-fisi-page .ColumnsAutomatic {
  background-color: #ecf2ff !important;
}
</style>
