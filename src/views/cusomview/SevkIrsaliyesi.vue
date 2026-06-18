<template>
  <div id="sevk-irsaliyesi-page">
    <!-- butonlar grup -->
    <div class="vx-row">
      <div class="vx-col w-full">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-2/12">
            <div class="vx-row">
              <div class="vx-col w-full lg:w-6/12" style="padding-left: 3px; padding-right: 3px">
                <vs-button
                  color="orange"
                  icon="icon-chevrons-left"
                  icon-pack="feather"
                  class="lg:w-full"
                  @click="IlkEvrakaGit"
                ></vs-button>
              </div>
              <div class="vx-col w-full lg:w-6/12" style="padding-left: 3px; padding-right: 3px">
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
              <div class="vx-col w-full lg:w-6/12" style="padding-left: 3px; padding-right: 3px">
                <vs-button
                  color="#ff7c00"
                  icon="icon-chevron-left"
                  icon-pack="feather"
                  class="lg:w-full"
                  @click="BirOncekiEvrakaGit"
                ></vs-button>
              </div>
              <div class="vx-col w-full lg:w-6/12" style="padding-left: 3px; padding-right: 3px">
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
              <div class="vx-col w-full lg:w-3/12" style="padding-left: 3px; padding-right: 3px">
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
              <div class="vx-col w-full lg:w-3/12" style="padding-left: 3px; padding-right: 3px">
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
              <div class="vx-col w-full lg:w-3/12" style="padding-left: 3px; padding-right: 3px">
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
              <div class="vx-col w-full lg:w-3/12" style="padding-left: 3px; padding-right: 3px">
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
          <div class="vx-col w-full lg:w-7/12 sevk-irsaliyesi-form-col">
            <div class="vx-row sevk-irsaliyesi-kriter-row">
              <div class="vx-col w-full lg:w-2/12 sevk-irsaliyesi-kriter-field">
                <label class="kriter-label">Sevk No</label>
                <div class="kriter-input-wrap kriter-input-wrap--readonly">
                  <vs-input
                    label
                    disabled
                    class="w-full kriter-input"
                    v-model="STOK60E.EVRAKNO"
                  />
                </div>
              </div>

              <div class="vx-col w-full lg:w-2/12 sevk-irsaliyesi-kriter-field">
                <label
                  class="kriter-label"
                  :class="{ 'kriter-label-error': isKriterLabelError('TARIH') }"
                  >Tarih</label
                >
                <DxDateBox
                  class="kriter-date-box"
                  :value="bugun"
                  type="date"
                  v-model="STOK60E.TARIH"
                  :format="kriterDateFormat"
                  :show-clear-button="true"
                />
              </div>

              <div class="vx-col w-full lg:w-2/12 sevk-irsaliyesi-kriter-field">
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
                    v-model="STOK60E.AMBCODE"
                    width="100%"
                  >
                    <vs-select-item
                      :key="index"
                      :value="item.KOD"
                      :text="item.AD"
                      v-for="(item, index) in AMBCODEler"
                    />
                  </vs-select>
                  <button
                    v-if="hasDepoKriter(STOK60E.AMBCODE)"
                    type="button"
                    class="kriter-clear-btn"
                    title="Temizle"
                    @click="clearKriter('AMBCODE')"
                  >
                    ×
                  </button>
                </div>
              </div>

              <div class="vx-col w-full lg:w-6/12 sevk-irsaliyesi-kriter-field">
                <label
                  class="kriter-label"
                  :class="{
                    'kriter-label-error': isKriterLabelError('secilenMusteri'),
                  }"
                  >Müşteri</label
                >
                <div class="kriter-input-wrap kriter-v-select-wrap">
                  <v-select
                    class="w-full kriter-v-select"
                    :filterable="false"
                    :clearable="true"
                    :options="musteriler"
                    v-model="secilenMusteri"
                    :getOptionLabel="(musteriler) => musteriler.AD"
                    @search="musterionSearch"
                  >
                    <template slot="no-options">Müşteri ara..</template>
                    <template slot="option" slot-scope="option">
                      <div class="d-center">{{ option["AD"] }}</div>
                    </template>
                    <template slot="selected-option" slot-scope="option">
                      <div class="selected d-center">{{ option["AD"] }}</div>
                    </template>
                  </v-select>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- <vs-divider />

    <vs-divider />-->
    <div class="vx-row mt-2">
      <div class="vx-col w-full">
        <div ref="gridWrapper" class="w-full">
        <DxDataGrid
          id="gridContainer"
          :data-source="dataSource"
          :height="gridHeight"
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
        >
          <DxEditing
            :allow-updating="true"
            :allow-adding="false"
            :allow-deleting="true"
            mode="cell"
          />
          <DxPaging :enabled="false" />
          <DxColumn data-field="ID" caption="ID" :visible="false" />
          <DxColumn :width="100" data-field="SIPARISNO" caption="Sipariş No" :allow-editing="false"></DxColumn>
          <DxColumn
            :width="120"
            data-field="KOD"
            caption="Stok Kodu"
            :allow-editing="false"
            :visible="true"
          ></DxColumn>

          <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false" />
          <DxColumn data-field="LOTNUMBER" caption="Lot No" :allow-editing="false" :width="100" />
          <DxColumn data-field="SERINO" caption="Seri No" :allow-editing="false" :width="140" />

          <DxColumn
            :width="120"
            data-field="SF_MIKTAR"
            caption="Miktar"
            alignment="right"
            format="#,##0.###"
            data-type="number"
          ></DxColumn>

          <DxColumn :width="60" data-field="SF_SF_UNIT" caption="Birim" :allow-editing="false"></DxColumn>

          <DxColumn
            :width="60"
            :fixed="true"
            fixedPosition="right"
            cellTemplate="stoktanBulTemplate"
          ></DxColumn>

          <template #stoktanBulTemplate="{ data }">
            <div class="row">
              <vs-button
                style="
                padding: 0.15rem 2rem !important;
                padding-left: 0px !important;
                background-color: #6c7b8b !important;
                width: 40px;
              "
              >
                <vx-tooltip text="Stok Seç" style="text-align: center; margin: auto">
                  <vs-avatar
                    style="height: 100%"
                    icon-pack="feather"
                    icon="icon-box"
                    @click="stokBulClick(data)"
                  />
                </vx-tooltip>
              </vs-button>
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
      class="sevk-irsaliyesi-urun-popup"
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
              >Ekle</vs-button>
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
            <div class="d-center">{{ option["AD"] }}</div>
          </template>
          <template slot="selected-option" slot-scope="option">
            <div class="selected d-center">{{ option["AD"] }}</div>
          </template>
        </v-select>
      </div>
      <div class="wx-row" style="height: 300px"></div>
    </vs-popup>
    <vs-popup
      fullscreen
      class="sevk-irsaliyesi-stok-secim-popup"
      title="Stok Seçim Ekranı"
      :active.sync="popupAdd2"
      style="z-index: 9 !important"
    >
      <div class="vx-row" style="margin: auto">
        <div class="vx-col" style="width: 90%; margin: 0px !important">
          <div
            class="vx-row sevk-irsaliyesi-popup-grid-row w-full"
            style="width: 100%; margin-top: 10px"
          >
            <DxDataGrid
              :data-source="dataSourceDetay1"
              width="100%"
              height="650px"
              :word-wrap-enabled="false"
              :columns="columnsDetay1"
              :show-borders="true"
              :show-row-lines="true"
              :row-alternation-enabled="true"
              :allow-column-reordering="true"
              :allow-column-resizing="true"
              :column-auto-width="true"
              :remote-operations="false"
              @selection-changed="onSelectionChanged"
              column-resizing-mode="widget"
              :column-min-width="50"
            >
              <DxPager
                :show-page-size-selector="true"
                :allowed-page-sizes="pageSizes"
                :show-info="true"
              />
              <DxPaging :page-size="50" />
              <DxColumnFixing :enabled="true" />
              <DxStateStoring
                :enabled="true"
                type="custom"
                storage-key="sevk-irsaliyesi-stok-secim-popup-grid"
              />
              <DxColumnChooser :enabled="true" />
              <DxGroupPanel :visible="true" />
              <DxHeaderFilter :visible="true" />
              <DxFilterRow :visible="true" />
              <DxFilterPanel :visible="true" style="z-index: 10 !important" />
              <DxGrouping :auto-expand-all="true" />
              <DxExport :enabled="true" />
              <DxSelection mode="multiple" :allowSelectAll="true" :width="40" />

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
        <div class="vx-col" style="width: 10%; margin: 0px; margin-top: 10px">
          <vs-button
            class="w-full"
            color="success"
            type="border"
            @click="secilenStoklariEkle()"
          >Siçilenleri Ekle</vs-button>
        </div>
      </div>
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
  DxEditing,
  DxFormat,
  DxLookup,
  DxToolbar,
  DxItem,
  DxScrolling
} from "devextreme-vue/data-grid";
import { FormWizard, TabContent } from "vue-form-wizard";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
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
import yaziciServisi from "../../yaziciServisi";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";
var emitter = require("tiny-emitter/instance");
import {
  DxValidator,
  DxRequiredRule,
  DxCompareRule,
  DxEmailRule,
  DxPatternRule,
  DxStringLengthRule,
  DxRangeRule,
  DxAsyncRule
} from "devextreme-vue/validator";
import vSelect from "vue-select";

import contextMenu from "../ui-elements/MixingMenu";

export default {
  props: ["url", "comp"],
  mixins: [contextMenu],
  components: {
    DxScrolling,
    DxList,
    DxCheckBox,
    GrupPopup,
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
    DxAsyncRule
  },
  data() {
    return {
      checkBoxesMode: "always",
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
      bugun: {
        year: new Date().getFullYear(),
        month: new Date().getMonth(),
        day: new Date().getDay()
      },
      STOK60E: {
        EVRAKNO: "",
        TARIH: null,
        AMBCODE: ""
      },
      AMBCODEler: null,

      STOK60T: [
        {
          ID: "",
          KOD: "",
          KOD2: "",
          AD: "",
          SERINO: "",
          SF_MIKTAR: 0,
          SF_SF_UNIT: "",
          CH_KODU_AD: "",
          SIPARTNO: "",
          SIPARISNO: ""
        }
      ],
      columnsDetay1: [
        {
          visibleIndex: 0,
          caption: "ID",
          dataField: "ID",
          dataType: "string",
          visible: false
        },
        {
          visibleIndex: 1,
          caption: "Stok Kodu",
          dataField: "KOD",
          dataType: "string",
          visible: true
        },
        {
          visibleIndex: 2,
          caption: "Stok Adı",
          dataField: "AD",
          dataType: "string",
          visible: true
        },
        {
          visibleIndex: 3,
          caption: "Ambalaj No (KOLİ/ÇUVAL)",
          dataField: "SERINO",
          dataType: "string",
          visible: true
        },
        {
          visibleIndex: 8,
          caption: "Miktar",
          dataField: "SF_MIKTAR",
          format: "#,##0.000",
          dataType: "number",
          visible: true
        },
        {
          visibleIndex: 12,
          caption: "Birim",
          dataField: "SF_UNIT",
          dataType: "string",
          visible: true
        }
      ],
      dataSourceDetay1: null,
      popupAdd: false,
      popupAdd2: false,
      kriterler1: {},
      oncekievrakno: "",
      urunler: [],
      musteriler: [],
      secilenMusteri: null,
      selected: "",
      kriterler: {
        barkod: "",
        kodAdSource: {}
      },
      pageSizes: [50, 100, 200, 500],
      options: [],
      languages: lang,
      secilenUrun: null,

      selectedRowKeys: [],
      secilililer: [],
      popupacilandata: null,
      selectedItemKeys: [],
      gridHeight: 400,
      kriterShowErrors: false,
      kriterInvalidFields: [],
      selectionChanged: data => {
        this.selectedItemKeys = data.selectedRowKeys;
      },
      deleteRecords: () => {
        this.selectedItemKeys.forEach(key => {
          this.dataSource.store().remove(key);
        });
        this.selectedItemKeys = [];
        this.dataSource.reload();
      }
    };
  },

  methods: {
    updateGridHeight() {
      updateContentHeight(this, "gridWrapper", "gridHeight");
    },
    normalizeMusteriKodu(kod) {
      return String(kod == null ? "" : kod)
        .trim()
        .toUpperCase()
        .replace(/[\s.]/g, "");
    },
    getSiparisMusteriKodu(row) {
      if (!row) {
        return "";
      }
      const kod =
        (row.MUSTERIKODU != null && String(row.MUSTERIKODU).trim() !== ""
          ? row.MUSTERIKODU
          : null) ||
        row.CH_KODU ||
        row.MUSTERIKOD ||
        "";
      return String(kod).trim();
    },
    getSecilenMusteriKodu() {
      if (!this.secilenMusteri) {
        return "";
      }
      return String(
        this.secilenMusteri.KOD == null ? "" : this.secilenMusteri.KOD
      ).trim();
    },
    musteriKodlariEsit(kod1, kod2) {
      const a = this.normalizeMusteriKodu(kod1);
      const b = this.normalizeMusteriKodu(kod2);
      return a !== "" && a === b;
    },
    handleEvragaEkleSTOK60(data) {
      if (!data || !data.length) {
        notify("Satır seçiniz.", "error", 2000);
        return;
      }

      const secmus = this.getSecilenMusteriKodu();
      if (!secmus) {
        notify("Müşteri seçiniz!", "error", 2000);
        return;
      }

      const mismatch = data.find((or) => {
        const rowMus = this.getSiparisMusteriKodu(or);
        if (!rowMus) {
          return false;
        }
        return !this.musteriKodlariEsit(rowMus, secmus);
      });

      if (mismatch) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "Seçiminiz İle Müşteri Uyuşmuyor.!",
          acceptText: "Kapat",
          accept: null,
        });
        return;
      }

      data.forEach((or) => {
        this.dataSource
          .store()
          .insert({
            KOD: or.KOD,
            KOD2: or.KOD2,
            AD: or.AD,
            SF_MIKTAR: or.SF_MIKTAR,
            SF_SF_UNIT: or.SF_SF_UNIT,
            CH_KODU_AD: or.CH_KODU_AD || or.MUSTERIKODU_AD || "",
            SIPARTNO: or.ARTNO,
            SIPARISNO: or.ARTNO !== "" ? or.ARTNO.substr(1, 10) : "",
          })
          .then(() => {
            this.dataSource.reload();
            this.$nextTick(() => this.updateGridHeight());
          });
      });
    },
    hasDepoKriter(value) {
      return value != null && value !== "";
    },
    hasDateKriter(value) {
      return value != null && value !== "";
    },
    hasMusteriKriter(value) {
      return value != null && value !== "" && value.KOD;
    },
    clearKriter(field) {
      if (field === "AMBCODE") {
        this.STOK60E.AMBCODE = "";
        return;
      }
      if (field === "TARIH") {
        this.STOK60E.TARIH = null;
        return;
      }
      if (field === "secilenMusteri") {
        this.secilenMusteri = null;
      }
    },
    isKriterEmpty(field) {
      if (field === "TARIH") {
        return !this.hasDateKriter(this.STOK60E.TARIH);
      }
      if (field === "AMBCODE") {
        return !this.hasDepoKriter(this.STOK60E.AMBCODE);
      }
      if (field === "secilenMusteri") {
        return !this.hasMusteriKriter(this.secilenMusteri);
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
      return ["TARIH", "AMBCODE", "secilenMusteri"];
    },
    validateKaydetKriterler() {
      this.kriterShowErrors = true;
      this.kriterInvalidFields = this.getKaydetRequiredKriterler().filter(
        (field) => this.isKriterEmpty(field)
      );
      return this.kriterInvalidFields.length === 0;
    },
    onSelectionChanged({ selectedRowKeys, selectedRowsData }) {
      this.secilililer = selectedRowsData;
    },
    async secilenStoklariEkle() {
      var satirdata = this.secilililer;
      var miktar = this.popupacilandata.data.SF_MIKTAR;
      const req = [];
      satirdata.forEach(or => {
        const reqItem = {
          KOD: this.popupacilandata.data.KOD,
          KOD2: this.popupacilandata.data.KOD2,
          AD: this.popupacilandata.data.AD,
          SERINO: or.SERINO,
          SF_MIKTAR: or.SF_MIKTAR,
          SF_SF_UNIT: this.popupacilandata.data.SF_SF_UNIT,
          SIPARTNO: this.popupacilandata.data.SIPARTNO,
          SIPARISNO: this.popupacilandata.data.SIPARISNO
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
          SIPARTNO: this.popupacilandata.data.SIPARTNO,
          SIPARISNO: this.popupacilandata.data.SIPARISNO
        };
        req.push(reqItem);
        this.dataSource.store().remove(this.popupacilandata.data.ID);
      }
      req.forEach(or => {
        this.dataSource
          .store()
          .insert({
            KOD: or.KOD,
            KOD2: or.KOD2,
            AD: or.AD,
            SERINO: or.SERINO,
            SF_MIKTAR: or.SF_MIKTAR,
            SF_SF_UNIT: or.SF_SF_UNIT,
            SIPARTNO: or.SIPARTNO,
            SIPARISNO: or.SIPARISNO
          })
          .then(() => {
            this.dataSource.reload();
            this.$nextTick(() => this.updateGridHeight());
          });
      });

      this.popupAdd2 = false;
    },

    async stokBulClick(data) {
      this.popupacilandata = data;

      if (data.data.SERINO !== undefined && data.data.SERINO !== "") {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "Ambalaj No seçilmemiş Satırlara Stok Eklenebilir.",
          acceptText: "Kapat",
          accept: null
        });
      } else {
        this.popupAdd2 = true;
        this.$vs.loading();
        var orgu = "STOK01.KOD = '" + data.data.KOD + "' ";

        if (this.STOK60E.AMBCODE != "") {
          orgu =
            orgu +
            " and STOK01.AMBCODE = '" +
            this.STOK60E.AMBCODE.trim() +
            "' ";
        }

        this.kriterler1 = {
          metin1: orgu,
          queryKey: "SevkSecimIcinStoklariGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response !== null) {
          this.dataSourceDetay1 = JSON.parse(response.data.data.dataJson);
        }
        this.$vs.loading.close();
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
        queryKey: "CarikodAdSource"
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(res => {
          vm.musteriler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async getAMBCODE(x) {
      if (this.AMBCODEler == null) {
        this.kriterler1 = {
          queryKey: "STOK60AMBCODEGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.AMBCODEler = JSON.parse(response.data.data.dataJson);
      }
      if (x) {
        const match = this.AMBCODEler.find(s => s.KOD == x);
        if (match) {
          this.STOK60E.AMBCODE = match.KOD;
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
        queryKey: "UrunkodAdSource"
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(res => {
          vm.urunler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async yeniEvrak() {
      this.EkranTemizle();
      this.$vs.loading();
      var request15 = {
        FunctionName: "YeniEvrakOlustur",
        MacroName: "D7KSUP010",
        JsonParams: "STOK60"
      };
      var response0 = await this.$http.post(
        "Com/MacroRunnerWithAuth",
        request15
      );
      var responseM = JSON.parse(response0.data.data);
      this.$vs.loading.close();
      if (responseM.result == true) {
        this.STOK60E.EVRAKNO = responseM.data;
        this.EvrakYukle(this.STOK60E.EVRAKNO, "");
      } else {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: responseM.message,
          acceptText: "Kapat",
          accept: null
        });
      }
    },
    async kaydet() {
      if (!this.validateKaydetKriterler()) {
        if (this.isKriterEmpty("TARIH")) {
          notify("Tarih boş olamaz!", "error", 2222);
        } else if (this.isKriterEmpty("AMBCODE")) {
          notify("Depo seçiniz!", "error", 2222);
        } else if (this.isKriterEmpty("secilenMusteri")) {
          notify("Müşteri seçiniz!", "error", 2222);
        }
        return;
      }

      var satirdata = this.dataSource.store()._array;
      const req = [];
      satirdata.forEach(or => {
        const reqItem = {
          ID: or.ID,
          KOD: or.KOD,
          KOD2: or.KOD2,
          AD: or.AD,
          SERINO: or.SERINO,
          SF_MIKTAR: or.SF_MIKTAR,
          SF_SF_UNIT: or.SF_SF_UNIT,
          SIPARTNO: or.SIPARTNO
        };
        req.push(reqItem);
      });

      var jsonmodel = {
        EVRAKNO: this.STOK60E.EVRAKNO,
        AMBCODE: this.STOK60E.AMBCODE,
        TARIH: this.STOK60E.TARIH,
        CH_KODU: this.secilenMusteri.KOD,
        data: req
      };
      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "YeniSevkFisiOlustur",
        MacroName: "D7KSUP010",
        JsonParams: jsonconvert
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
          accept: null
        });
        return;
      }

      if (response.result == false) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: response.message,
          acceptText: "Kapat",
          accept: null
        });
      } else {
        this.$vs.dialog({
          color: "success",
          title: "Başarılı",
          text: "İşlem Başarılı Bir Şekilde Gerçekleştirildi",
          acceptText: "Kapat",
          accept: null
        });
        this.EvrakYukle(this.STOK60E.EVRAKNO, "");
      }
    },
    async EvrakSil(deger) {
      if (this.STOK60E.EVRAKNO == "" || this.STOK60E.EVRAKNO == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Evrak numarası boş olamaz..!",
          color: "danger",
          position: "top-right"
        });
        return;
      }
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Evrak Sil`,
        text: "Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          var JsonParams = {
            ModulName: "STOK60",
            DocNo: this.STOK60E.EVRAKNO
          };
          var jsonconvert = JSON.stringify(JsonParams);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "EvrakSil"
          };
          this.$vs.loading();
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(response0 => {
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "İşlem Başarılı.",
                  color: "success",
                  position: "top-center"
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
                  position: "top-center"
                });
                return;
              }
            })
            .catch(response => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text:
                  "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
                color: "danger",
                position: "top-center"
              });
            });
        }
      });
    },
    async EkranTemizle() {
      this.STOK60E.EVRAKNO = "";
      this.STOK60E.AMBCODE = "";
      this.secilenMusteri = {
        AD: "",
        KOD: ""
      };
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
    },
    async IlkEvrakaGit() {
      this.EvrakYukle("", "ilkevrak");
    },
    async SonEvrakaGit() {
      this.EvrakYukle("", "sonevrak");
    },
    async BirOncekiEvrakaGit() {
      var evrakno = this.STOK60E.EVRAKNO;
      if (this.STOK60E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.EvrakYukle(evrakno, "bironceki");
    },
    async BirSonrakiEvrakaGit() {
      var evrakno = this.STOK60E.EVRAKNO;
      if (this.STOK60E.EVRAKNO == "") {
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
          key: "ID"
        })
      });

      if (islem == "sonevrak") {
        this.kriterler1 = {
          metin1: "STOK60E WHERE IADEMI = 0",
          queryKey: "SonEvrakNoGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.STOK60E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "ilkevrak") {
        this.kriterler1 = {
          metin1: "STOK60E WHERE IADEMI = 0",
          queryKey: "IlkEvrakNoGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.STOK60E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "bironceki") {
        this.kriterler1 = {
          metin1: "STOK60E WHERE IADEMI = 0 AND",
          metin2: evrakno,
          queryKey: "BirOncekiEvrakNoGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.STOK60E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "birsonraki") {
        this.kriterler1 = {
          metin1: "STOK60E WHERE IADEMI = 0 AND",
          metin2: evrakno,
          queryKey: "BirSonrakiEvrakNoGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.STOK60E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "") {
        this.STOK60E.EVRAKNO = ("          " + evrakno).substr(-10);
      }

      if (evrakno != "" && this.STOK60E.EVRAKNO == "") {
        this.STOK60E.EVRAKNO = evrakno;
      }

      if (this.STOK60E.EVRAKNO != "") {
        this.kriterler1 = {
          metin1: this.STOK60E.EVRAKNO,
          queryKey: "STOK60EEvrakBilgileriniGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        var degerE = JSON.parse(response.data.data.dataJson);
        this.getAMBCODE(degerE[0].AMBCODE !== "" ? degerE[0].AMBCODE : null);
        this.STOK60E.TARIH = degerE[0].TARIH;
        this.secilenMusteri = {
          AD: degerE[0].CH_KODU_AD,
          KOD: degerE[0].CH_KODU
        };

        this.kriterler1 = {
          metin1: this.STOK60E.EVRAKNO,
          queryKey: "STOK60TEvrakBilgileriniGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        var degerT = JSON.parse(response.data.data.dataJson);
        degerT.forEach(or => {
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
      yaziciServisi.evrakSec(this.STOK60E.EVRAKNO, this.comp.key, this.$http);
    },
    async satirEkle() {
      this.popupAdd = true;
    },
    async popupUrunGoster() {
      this.dataSource
        .store()
        .insert({
          KOD: this.secilenUrun.KOD,
          KOD2: this.secilenUrun.KOD2,
          AD: this.secilenUrun.AD,
          SF_MIKTAR: 0,
          SF_SF_UNIT: this.secilenUrun.IUNIT,
          CH_KODU_AD: "",
          SIPARTNO: ""
        })
        .then(() => {
          this.dataSource.reload();
          this.$nextTick(() => this.updateGridHeight());
        });
      this.popupAdd = false;
    },
    formatDate(newDate) {
      return moment(newDate).format("YYYY/MM/DD");
    }
  },
  created() {
    this.getAMBCODE();
    var self = this;

    emitter.on("EvragiYukleSTOK60", function(evrakno) {
      self.EvrakYukle(evrakno, "");
    });

    emitter.on("EvragaEkleSTOK60", function(satirdata) {
      self.handleEvragaEkleSTOK60(satirdata);
    });
  },
  mounted() {
    setupContentAreaHeight(this, "gridWrapper", "gridHeight");
    this.$nextTick(() => this.updateGridHeight());
  },
  beforeDestroy() {
    teardownContentAreaHeight(this);
  }
};
</script>

<style>
#sevk-irsaliyesi-page {
  --kriter-field-height: 36px;
}

#sevk-irsaliyesi-page .sevk-irsaliyesi-form-col {
  min-width: 0;
}

#sevk-irsaliyesi-page .sevk-irsaliyesi-kriter-field {
  min-width: 0;
}

#sevk-irsaliyesi-page .sevk-irsaliyesi-kriter-row {
  margin-left: -4px;
  margin-right: -4px;
  margin-bottom: 0;
}

#sevk-irsaliyesi-page .sevk-irsaliyesi-kriter-row > .vx-col {
  padding-left: 4px;
  padding-right: 4px;
}

#sevk-irsaliyesi-page .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  padding: 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

#sevk-irsaliyesi-page .kriter-label-error {
  color: #ea5455 !important;
}

#sevk-irsaliyesi-page .kriter-input-wrap {
  position: relative;
  min-height: var(--kriter-field-height);
}

#sevk-irsaliyesi-page .kriter-input-wrap--readonly .vs-con-input,
#sevk-irsaliyesi-page .kriter-input-wrap--readonly .vs-con-input-label {
  width: 100%;
  margin-bottom: 0 !important;
}

#sevk-irsaliyesi-page .kriter-input-wrap--readonly .vs-input--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  line-height: var(--kriter-field-height) !important;
  font-size: 14px !important;
  box-sizing: border-box;
}

#sevk-irsaliyesi-page .kriter-input-wrap .vs-con-input,
#sevk-irsaliyesi-page .kriter-input-wrap .vs-con-input-label,
#sevk-irsaliyesi-page .vs-con-input.kriter-input,
#sevk-irsaliyesi-page .vs-con-input-label.kriter-input {
  width: 100%;
  margin-bottom: 0 !important;
}

#sevk-irsaliyesi-page .kriter-input-wrap .kriter-input .vs-input--input,
#sevk-irsaliyesi-page .vs-input.kriter-input .vs-input--input {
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

#sevk-irsaliyesi-page .kriter-select-wrap .con-select {
  width: 100%;
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
  margin-bottom: 0 !important;
}

#sevk-irsaliyesi-page .kriter-select-wrap .vs-select {
  width: 100%;
}

#sevk-irsaliyesi-page .kriter-select-wrap .vs-select--input,
#sevk-irsaliyesi-page .kriter-select-wrap input.vs-select--input {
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

#sevk-irsaliyesi-page .kriter-v-select-wrap .kriter-v-select {
  width: 100%;
}

#sevk-irsaliyesi-page .kriter-v-select-wrap .vs__dropdown-toggle {
  min-height: var(--kriter-field-height);
  height: var(--kriter-field-height);
  padding-top: 0;
  padding-bottom: 0;
  padding-right: 0;
  border-radius: 4px;
  font-size: 14px;
}

#sevk-irsaliyesi-page .kriter-v-select-wrap .vs__selected-options {
  min-height: calc(var(--kriter-field-height) - 2px);
  padding: 0 4px;
  flex-wrap: nowrap;
  overflow: hidden;
}

#sevk-irsaliyesi-page .kriter-v-select-wrap .vs__selected {
  display: block;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

#sevk-irsaliyesi-page .kriter-v-select-wrap .vs__search {
  min-width: 0;
  margin: 0;
  padding: 0;
  font-size: 14px;
}

#sevk-irsaliyesi-page .kriter-v-select-wrap .vs__actions {
  padding: 0 6px 0 2px;
}

#sevk-irsaliyesi-page .kriter-v-select-wrap {
  width: 100%;
}

#sevk-irsaliyesi-page .kriter-date-box.dx-datebox.dx-texteditor {
  width: 100%;
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
}

#sevk-irsaliyesi-page .kriter-input-wrap .kriter-clear-btn {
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

#sevk-irsaliyesi-page .kriter-input-wrap.kriter-select-wrap .kriter-clear-btn {
  right: 28px;
}

#sevk-irsaliyesi-page .kriter-input-wrap .kriter-clear-btn:hover {
  color: #ea5455;
}

.sevk-irsaliyesi-stok-secim-popup .sevk-irsaliyesi-popup-grid-row {
  padding: 20px;
  background-color: rgba(191, 191, 191, 0.15);
}
</style>




