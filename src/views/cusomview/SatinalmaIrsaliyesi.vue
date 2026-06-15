<template>
  <div id="satinalma-irsaliyesi-page">
    <!-- butonlar grup -->
    <div class="vx-row satinalma-irsaliyesi-header-row">
      <div class="vx-col w-full lg:w-2/12 mt-5">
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

      <div class="vx-col w-full lg:w-3/12 mt-5">
        <div class="vx-row">
          <div
            class="vx-col w-full lg:w-2/12"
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
            class="vx-col w-full lg:w-2/12"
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
            class="vx-col w-full lg:w-2/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="success"
              class="lg:w-full"
              style="height: 83px; padding: 0"
              @click="kaydet()"
            >
              <feather-icon icon="SaveIcon"></feather-icon>
              <br />Kaydet
            </vs-button>
          </div>

          <div
            class="vx-col w-full lg:w-2/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="light"
              class="w-full"
              style="height: 83px; padding: 0; color: black"
              @click="rapor"
            >
              <feather-icon icon="ListIcon" style="color: black"></feather-icon>
              <br />Rapor
            </vs-button>
          </div>
          <div
            class="vx-col w-full lg:w-2/12"
            style="padding-left: 3px; padding-right: 3px"
          ></div>
          <div
            class="vx-col w-full lg:w-2/12"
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
      <div class="vx-col w-full lg:w-7/12">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-2/12">
            <label class="kriter-label">Evrak No</label>
            <vs-input
              disabled
              class="w-full kriter-input"
              v-model="STOK29E.EVRAKNO"
            />
          </div>

          <div class="vx-col w-full lg:w-3/12">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('TARIH') }"
            >Tarih</label>
            <DxDateBox
              placeholder="Tarih"
              type="date"
              v-model="STOK29E.TARIH"
              class="kriter-date-box"
              style="width: 100% !important"
              :format="kriterDateFormat"
              :show-clear-button="true"
            />
          </div>
          <div class="vx-col w-full lg:w-7/12">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('secilenMusteri') }"
            >Tedarikçi Seçiniz</label>
            <div class="kriter-input-wrap kriter-v-select-wrap">
              <v-select
                class="w-full kriter-v-select"
                label="AD"
                :filterable="false"
                :options="musteriler"
                v-model="secilenMusteri"
                :getOptionLabel="(musteriler) => musteriler.AD"
                @search="musterionSearch"
              >
                <template slot="no-options">Tedarikçi ara..</template>
                <template slot="option" slot-scope="option">
                  <div class="d-center">
                    {{ option["KOD"] + " - " + option["AD"] }}
                  </div>
                </template>
                <template slot="selected-option" slot-scope="option">
                  <div class="selected d-center">
                    {{ option["KOD"] + " - " + option["AD"] }}
                  </div>
                </template>
              </v-select>
              <button
                v-if="hasMusteriKriter(secilenMusteri)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('secilenMusteri')"
              >
                ×
              </button>
            </div>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-6/12">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('AMBCODE') }"
            >Depolar</label>
            <div class="kriter-input-wrap kriter-select-wrap">
              <vs-select
                :options="AMBCODEler"
                autocomplete
                class="w-full kriter-select"
                v-model="STOK29E.AMBCODE"
              >
                <vs-select-item
                  :key="index"
                  :value="item.KOD"
                  :text="item.KOD + ' - ' + item.AD"
                  v-for="(item, index) in AMBCODEler"
                />
              </vs-select>
              <button
                v-if="hasDepoKriter(STOK29E.AMBCODE)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('AMBCODE')"
              >
                ×
              </button>
            </div>
          </div>
          <div class="vx-col w-full lg:w-3/12">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('OREVRAKSN') }"
            >İrsaliye Sıra No</label>
            <div class="kriter-input-wrap">
              <vs-input
                placeholder="İrsaliye Sıra No"
                class="w-full kriter-input"
                v-model="STOK29E.OREVRAKSN"
              />
              <button
                v-if="hasTextKriter(STOK29E.OREVRAKSN)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('OREVRAKSN')"
              >
                ×
              </button>
            </div>
          </div>
          <div class="vx-col w-full lg:w-3/12">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('XIRSALIYENO') }"
            >İrsaliye Seri No</label>
            <div class="kriter-input-wrap">
              <vs-input
                placeholder="İrsaliye Seri No"
                class="w-full kriter-input"
                v-model="STOK29E.XIRSALIYENO"
              />
              <button
                v-if="hasTextKriter(STOK29E.XIRSALIYENO)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('XIRSALIYENO')"
              >
                ×
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="vx-row mt-2 mb-0">
      <div class="vx-col w-full">
        <div ref="gridWrapper" class="w-full">
        <DxDataGrid
          id="gridContainer"
          width="100%"
          :data-source="dataSource"
          :show-borders="true"
          :show-row-lines="true"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
          :column-auto-width="true"
          :row-alternation-enabled="false"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :word-wrap-enabled="true"
          :height="gridHeight"
          @option-changed="onOptionChanged"
          :selected-row-keys="selectedItemKeys"
          @selection-changed="selectionChanged"
          @context-menu-preparing="onContextMenuPreparing"
        >
          <DxStateStoring
            :enabled="true"
            type="custom"
            :custom-load="loadLayout"
            :custom-save="saveLayout"
          />

          <DxColumnFixing :enabled="true" />
          <DxEditing
            :allow-updating="true"
            :allow-adding="false"
            :allow-deleting="true"
            mode="cell"
          />
          <DxPaging :enabled="false" />
          <DxColumn data-field="ID" caption="ID" :visible="false" />
          <DxColumn
            :width="100"
            data-field="SIPARISNO"
            caption="Sipariş No"
            :allow-editing="false"
          ></DxColumn>
          <DxColumn
            :width="120"
            data-field="KOD"
            caption="Stok Kodu"
            :allow-editing="false"
            :visible="true"
          ></DxColumn>

          <DxColumn
            data-field="AD"
            caption="Stok Adı"
            :allow-editing="false"
          />
          <DxColumn
            data-field="SERINO"
            :width="130"
            caption="Seri No"
            :allow-editing="false"
          />
          <DxColumn
            :width="120"
            data-field="SF_MIKTAR"
            caption="Miktar"
            alignment="right"
            format="#,##0.###"
            data-type="number"
          ></DxColumn>

          <DxColumn
            :width="60"
            data-field="SF_SF_UNIT"
            caption="Birim"
            :allow-editing="false"
          ></DxColumn>
          <DxSummary>
            <DxTotalItem
              column="SF_MIKTAR"
              value-format="#,##0.000"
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
            <div class="d-center">
              {{ option["KOD"] + " - " + option["AD"] }}
            </div>
          </template>
          <template slot="selected-option" slot-scope="option">
            <div class="selected d-center">
              {{ option["KOD"] + " - " + option["AD"] }}
            </div>
          </template>
        </v-select>
      </div>
      <div class="wx-row" style="height: 300px"></div>
    </vs-popup>

    <vs-popup
      fullscreen
      class="holamundo"
      title="İhtiyaç Listesi"
      :active.sync="popupAddBorc"
      style="z-index: 9 !important"
    >
      <div
        class="vx-row options w-full"
        style="
          width: 100%;
          margin: auto;
          margin-top: 0px;
          padding-top: 5px;
          padding-bottom: 5px;
        "
      >
        <DxDataGrid
          ref="gridBorc"
          id="dataGridBorc"
          :data-source="dataSourceBorc"
          width="100%"
          height="650px"
          :word-wrap-enabled="false"
          :columns="columnsBorc"
          :show-borders="true"
          :show-row-lines="true"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          :remote-operations="false"
          :hover-state-enabled="true"
          column-resizing-mode="widget"
          :column-min-width="50"
          @option-changed="onOptionChangedBorc"
        >
          <DxStateStoring
            :enabled="true"
            type="custom"
            :custom-load="loadLayoutBorc"
            :custom-save="saveLayoutBorc"
          />
          <DxPaging :enabled="false" />

          <DxScrolling column-rendering-mode="virtual" />
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxColumnFixing :enabled="true" />
          <DxColumnChooser :enabled="true" />
          <DxGroupPanel :visible="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" style="z-index: 10 !important" />
          <DxGrouping :auto-expand-all="true" />
          <DxExport :enabled="true" />
        </DxDataGrid>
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
import etiketServisi from "../../etiketServisi.js";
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
  DxAsyncRule,
} from "devextreme-vue/validator";
import vSelect from "vue-select";
import ozelTab from "../ozelTab.vue";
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
      gridHeight: 400,
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      dataSourceBorc: new DataSource({
        store: new ArrayStore({
          data: [],
          key: "SIRANO",
        }),
      }),
      pageSizes: [10, 20, 50, 100],
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
      kriterShowErrors: false,
      kriterInvalidFields: [],

      STOK29E: {
        EVRAKNO: "",
        TARIH: new Date(),
        AMBCODE: {},
        XIRSALIYENO: "",
        OREVRAKSN: "",
      },
      AMBCODEler: null,

      STOK29T: [
        {
          ID: "",
          KOD: "",
          KOD2: "",
          AD: "",
          SF_MIKTAR: 0,
          SF_SF_UNIT: "",
          CH_KODU_AD: "",
          SIPARTNO: "",
          SIPARISNO: "",
        },
      ],
      popupAdd: false,
      kriterler1: {},
      oncekievrakno: "",
      urunler: [],
      musteriler: [],
      secilenMusteri: {
        AD: "",
        KOD: "",
      },
      selected: "",
      kriterler: {
        barkod: "",
        kodAdSource: {},
      },
      columnsBorc: [
        {
          visibleIndex: 0,
          caption: "SN",
          dataField: "SIRANO",
          format: "#,##0",
          dataType: "number",
          visible: true,
          width: "30px",
        },
        {
          visibleIndex: 1,
          caption: "Proje",
          dataField: "CHPROJE",
          dataType: "string",
          visible: true,
          width: "100px",
        },
        {
          visibleIndex: 2,
          caption: "Talep No",
          dataField: "EVRAKNO",
          dataType: "string",
          visible: true,
          width: "100px",
        },

        {
          visibleIndex: 3,
          caption: "Stok Kodu",
          dataField: "KOD",
          dataType: "string",
          visible: true,
          width: "100px",
        },
        {
          visibleIndex: 4,
          caption: "Stok Adı",
          dataField: "AD",
          dataType: "string",
          visible: true,
          width: "200px",
        },
        {
          visibleIndex: 5,
          caption: "Talep",
          dataField: "SF_MIKTAR",
          format: "#,##0",
          dataType: "number",
          visible: true,
          width: "80px",
        },
        {
          visibleIndex: 6,
          caption: "Kapanan",
          dataField: "KP_MIKTAR",
          format: "#,##0",
          dataType: "number",
          visible: true,
          width: "80px",
        },

        {
          visibleIndex: 8,
          caption: "Bakiye",
          dataField: "BK_MIKTAR",
          format: "#,##0",
          dataType: "number",
          visible: true,
          width: "80px",
        },
        {
          visibleIndex: 9,
          caption: "Stok",
          dataField: "ST_MIKTAR",
          format: "#,##0",
          dataType: "number",
          visible: true,
          width: "80px",
        },
        {
          visibleIndex: 10,
          caption: "Lokasyon",
          dataField: "DEFAULT_LOCATION",
          dataType: "string",
          visible: true,
          width: "60px",
        },
        {
          visibleIndex: 11,
          caption: "Açıklama",
          dataField: "ACIKLAMA",
          dataType: "string",
          visible: true,
          //width: "60px",
        },
      ],

      popupAddBorc: false,
      options: [],
      languages: lang,
      secilenUrun: null,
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
    updateGridHeight() {
      updateContentHeight(this, "gridWrapper", "gridHeight");
    },
    hasTextKriter(value) {
      return value != null && String(value).trim() !== "";
    },
    hasDepoKriter(value) {
      return value != null && value !== "";
    },
    hasMusteriKriter(value) {
      return value != null && this.hasTextKriter(value.KOD);
    },
    clearKriter(field) {
      if (field === "secilenMusteri") {
        this.secilenMusteri = { AD: "", KOD: "" };
        return;
      }
      if (field === "TARIH") {
        this.STOK29E.TARIH = null;
        return;
      }
      if (field === "AMBCODE") {
        this.STOK29E.AMBCODE = "";
        return;
      }
      if (["OREVRAKSN", "XIRSALIYENO"].includes(field)) {
        this.STOK29E[field] = "";
      }
    },
    isKriterEmpty(field) {
      if (field === "secilenMusteri") {
        return !this.hasMusteriKriter(this.secilenMusteri);
      }
      if (field === "TARIH") {
        return this.STOK29E.TARIH == "" || this.STOK29E.TARIH == null;
      }
      if (field === "AMBCODE") {
        return !this.hasDepoKriter(this.STOK29E.AMBCODE);
      }
      if (field === "OREVRAKSN") {
        return !this.hasTextKriter(this.STOK29E.OREVRAKSN);
      }
      if (field === "XIRSALIYENO") {
        return !this.hasTextKriter(this.STOK29E.XIRSALIYENO);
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
      return [
        "TARIH",
        "AMBCODE",
        "OREVRAKSN",
        "XIRSALIYENO",
        "secilenMusteri",
      ];
    },
    validateKaydetKriterler() {
      this.kriterShowErrors = true;
      const required = this.getKaydetRequiredKriterler();
      this.kriterInvalidFields = required.filter((field) =>
        this.isKriterEmpty(field)
      );
      return this.kriterInvalidFields.length === 0;
    },
    async onOptionChanged(e) {
      const keysToTrack = [
        "columns",
        "grouping",
        "sorting",
        "paging",
        "filterValue",
        "columnChooser",
        "columnFixing",
      ];

      if (keysToTrack.includes(e.name)) {
        // DevExtreme grid objesine erişip state al:
        const grid = e.component;
        const state = grid.state();
        await this.saveLayout(state);
      }
    },
    async saveLayout(state) {
      const json = JSON.stringify(state);
      var user = JSON.parse(localStorage.getItem("UserData"));

      const request = {
        userId: user.id,
        componentKey: this.comp.key,
        settingText: json,
      };

      await this.$http.post("v1/UserSetting/AddSettingByComponent", request);
    },
    async loadLayout() {
      const response = await this.$http.get(
        `v1/UserSetting/GetSettingByComponentKey?componentKey=${this.comp.key}`
      );
      const json = response.data.data.settingText;
      if (!json) return null;

      const parsedState = JSON.parse(json);
      return parsedState;
    },
    async onOptionChangedBorc(e) {
      const track = [
        "columns",
        "grouping",
        "sorting",
        "paging",
        "filterValue",
        "columnChooser",
        "columnFixing",
      ];
      if (track.includes(e.name)) {
        const grid = e.component; // Grid instance
        const state = grid.state(); // Tüm ayarlar
        await this.saveLayoutBorc(state); // Kaydet
      }
    },
    async saveLayoutBorc(state) {
      const json = JSON.stringify(state);
      const user = JSON.parse(localStorage.getItem("UserData"));
      const keyBor = `${this.comp.key}_borc`; // 🔸 FARKLI KEY

      //console.log(keyBor);
      const request = {
        userId: user.id,
        componentKey: keyBor, // ← burada kullanıyoruz
        settingText: json,
      };

      await this.$http.post("v1/UserSetting/AddSettingByComponent", request);
    },
    async loadLayoutBorc() {
      // 1) Benzersiz anahtar
      const keyBor =
        (this.comp && this.comp.key ? this.comp.key : "") + "_borc";

      try {
        // 2) Sunucudan kayıt çek
        const resp = await this.$http.get(
          "v1/UserSetting/GetSettingByComponentKey",
          { params: { componentKey: keyBor } } // axios param biçimi
        );

        // 3) Güvenli okuma                   ↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓
        var jsonText = null;
        if (resp && resp.data && resp.data.data && resp.data.data.settingText) {
          jsonText = resp.data.data.settingText;
        }
        // console.log("settingText(raw) →", jsonText);

        // 4) Kayıt yoksa varsayılan düzen
        if (!jsonText) return null;

        // 5) JSON olup olmadığını kontrol et
        try {
          return JSON.parse(jsonText); // Grid state objesi
        } catch (e) {
          console.warn("settingText JSON parse hatası:", e);
          return null;
        }
      } catch (err) {
        console.warn("loadLayoutBorc error:", err);
        return null; // İstek hatası → varsayılan
      }
    },
    async rapor() {
      if (!this.STOK29E.EVRAKNO) {
        notify("Bir Evrak Yükleyiniz..!", "error", 2000);
        return;
      }

      this.popupAddBorc = true;

      try {
        const kriter = {
          metin1: this.STOK29E.EVRAKNO,
          queryKey: "Stok29tBorcGetir",
        };

        const { data } = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriter
        );
        const degerT = JSON.parse(data.data.dataJson);

        // Eski veriyi sil – opsiyonel
        this.dataSourceBorc.store().clear();

        // Yeni satırları ekle
        for (const or of degerT) {
          await this.dataSourceBorc.store().insert(or);
        }

        await this.dataSourceBorc.reload(); // data tamam
      } catch (er) {
        this.$vs.notify({
          title: "Hata",
          text:
            (_context3.t1.response &&
              _context3.t1.response.data &&
              _context3.t1.response.data.Message) ||
            _context3.t1.message,
          color: "red",
          position: "top-center",
        });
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
      if (x != null) {
        this.STOK29E.AMBCODE = this.AMBCODEler.filter((s) => s.KOD == x)[0].KOD;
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
    },
    async kaydet() {
      if (!this.validateKaydetKriterler()) {
        if (this.isKriterEmpty("TARIH")) {
          this.$vs.notify({
            title: "Uyarı",
            text: "Tarih Alanı Boş Olamaz...!",
            position: "top-center",
            color: "danger",
          });
          return;
        }
        if (this.isKriterEmpty("AMBCODE")) {
          this.$vs.notify({
            title: "Uyarı",
            text: "Depo Seçimi Boş Olamaz...!",
            position: "top-center",
            color: "danger",
          });
          return;
        }
        if (
          this.isKriterEmpty("XIRSALIYENO") ||
          this.isKriterEmpty("OREVRAKSN")
        ) {
          this.$vs.notify({
            title: "Uyarı",
            text: "İrsaliye Alanları Boş Olamaz...!",
            position: "top-center",
            color: "danger",
          });
          return;
        }
        if (this.isKriterEmpty("secilenMusteri")) {
          this.$vs.notify({
            title: "Uyarı",
            text: "Tedarikçi Seçimi Boş Olamaz...!",
            position: "top-center",
            color: "danger",
          });
          return;
        }
      }
      var satirdata = this.dataSource.store()._array;
      const req = [];
      satirdata.forEach((or) => {
        const reqItem = {
          ID: or.ID,
          KOD: or.KOD,
          AD: or.AD,
          SF_MIKTAR: or.SF_MIKTAR,
          SF_SF_UNIT: or.SF_SF_UNIT,
          SIPARTNO: or.SIPARTNO,
          SERINO: or.SERINO,
        };
        req.push(reqItem);
      });

      var jsonmodel = {
        EVRAKNO: this.STOK29E.EVRAKNO,
        AMBCODE: this.STOK29E.AMBCODE,
        TARIH: moment(this.STOK29E.TARIH).format("YYYY/MM/DD"),
        CH_KODU: this.secilenMusteri.KOD,
        XIRSALIYENO: this.STOK29E.XIRSALIYENO,
        OREVRAKSN: this.STOK29E.OREVRAKSN,
        data: req,
      };
      var jsonconvert = JSON.stringify(jsonmodel);

      this.$vs.loading();
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "YeniSatinalmaFisiOlustur",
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
            this.EkranTemizle();
            this.EvrakYukle(response.data, "");
            this.$vs.loading.close();
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" + response.message,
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
            text: "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async EvrakSil() {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Evrak Sil`,
        text: "Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          var kriterler2 = {
            ModulName: "STOK29",
            DocNo: this.STOK29E.EVRAKNO,
          };

          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: JSON.stringify(kriterler2),
            MacroKey: "EvrakSil",
          };
          this.$vs.loading();
          var response0 = await this.$http.post(
            "Com/RunMacroWithAuth",
            request
          );
          var response = JSON.parse(response0.data.data);
          this.EkranTemizle();
          this.$vs.loading.close();

          if (response.result == false) {
            this.$vs.dialog({
              color: "danger",
              title: "Hata",
              text: response.message,
              acceptText: "Kapat",
              accept: null,
            });
          }
          this.dataSource.reload();
          this.$nextTick(() => this.updateGridHeight());
        },
      });
    },
    async EkranTemizle() {
      this.STOK29E.EVRAKNO = "";
      this.STOK29E.AMBCODE = "";
      this.STOK29E.TARIH = new Date();
      this.STOK29E.XIRSALIYENO = "";
      this.STOK29E.OREVRAKSN = "";
      this.secilenMusteri = {
        AD: "",
        KOD: "",
      };
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      emitter.emit("EvrakDocumentNo", this.STOK29E.EVRAKNO);
      this.$nextTick(() => this.updateGridHeight());
    },
    async IlkEvrakaGit() {
      this.EvrakYukle("", "ilkevrak");
    },
    async SonEvrakaGit() {
      this.EvrakYukle("", "sonevrak");
    },
    async BirOncekiEvrakaGit() {
      var evrakno = this.STOK29E.EVRAKNO;
      if (this.STOK29E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.EvrakYukle(evrakno, "bironceki");
    },
    async BirSonrakiEvrakaGit() {
      var evrakno = this.STOK29E.EVRAKNO;
      if (this.STOK29E.EVRAKNO == "") {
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
          metin1: "STOK29E WHERE IADEMI = 0",
          queryKey: "SonEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.STOK29E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "ilkevrak") {
        this.kriterler1 = {
          metin1: "STOK29E WHERE IADEMI = 0",
          queryKey: "IlkEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.STOK29E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "bironceki") {
        this.kriterler1 = {
          metin1: "STOK29E WHERE IADEMI = 0 AND",
          metin2: evrakno,
          queryKey: "BirOncekiEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.STOK29E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "birsonraki") {
        this.kriterler1 = {
          metin1: "STOK29E WHERE IADEMI = 0 AND",
          metin2: evrakno,
          queryKey: "BirSonrakiEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.STOK29E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "") {
        this.STOK29E.EVRAKNO = ("          " + evrakno).substr(-10);
      }

      if (evrakno != "" && this.STOK29E.EVRAKNO == "") {
        this.STOK29E.EVRAKNO = evrakno;
      }

      if (this.STOK29E.EVRAKNO != "") {
        this.kriterler1 = {
          metin1: this.STOK29E.EVRAKNO,
          queryKey: "STOK29EEvrakBilgileriniGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        var degerE = JSON.parse(response.data.data.dataJson);

        this.getAMBCODE(degerE[0].AMBCODE !== "" ? degerE[0].AMBCODE : null);

        this.STOK29E.TARIH = degerE[0].TARIH;
        this.STOK29E.XIRSALIYENO = degerE[0].XIRSALIYENO;
        this.STOK29E.OREVRAKSN = degerE[0].OREVRAKSN;
        this.secilenMusteri = {
          AD: degerE[0].CH_KODU_AD,
          KOD: degerE[0].CH_KODU,
        };

        this.kriterler1 = {
          metin1: this.STOK29E.EVRAKNO,
          queryKey: "STOK29TEvrakBilgileriniGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        var degerT = JSON.parse(response.data.data.dataJson);
        // console.log("degerT : ", degerT);
        degerT.forEach((or) => {
          this.dataSource
            .store()
            .insert(or)
            .then(() => this.dataSource.reload());
        });
        emitter.emit("EvrakDocumentNo", this.STOK29E.EVRAKNO);
        // evrakNo, evrakSorgu, satirSorgu, evrakEtiket, satirEtiket, kontrol
        // ilk Sıra Evrak No, İkinci EvrakSorgusu, 3. Satırlar Sorgusu, 4.Evrak Etiket,5.Satır Etiket, 6. auto (aktif/pasif)
        etiketServisi.evrakSec(
          "",
          "GetStok29E",
          "GetStok29T",
          "",
          "GetStok29T",
          "pasif",
          ""
        );
      }

      this.$vs.loading.close();
      this.$nextTick(() => this.updateGridHeight());
    },
    // Auto Önceki Evrak Görüntüleme
    async evrakManuel() {
      if (this.STOK29E.EVRAKNO != "") {
        etiketServisi.evrakSec(
          this.STOK29E.EVRAKNO,
          "GetStok29E",
          "GetStok29T",
          "",
          "GetStok29T",
          "pasif",
          ""
        );
        emitter.emit("EvrakGoruntuleAc", this.STOK29E.EVRAKNO.trim());
      } else {
        notify("Evrak Boş Olamaz..!", "error", 2500);
        return;
      }
    },
    async evrakAuto() {
      if (this.STOK29E.EVRAKNO != "") {
        etiketServisi.evrakSec(
          this.STOK29E.EVRAKNO,
          "GetStok29E",
          "GetStok29T",
          "",
          "GetStok29T",
          "aktif",
          ""
        );
        emitter.emit("EvrakGoruntuleAc", this.STOK29E.EVRAKNO.trim());
      } else {
        notify("Evrak Boş Olamaz..!", "error", 2500);
        return;
      }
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
          SF_MIKTAR: 0,
          SF_SF_UNIT: this.secilenUrun.IUNIT,
          CH_KODU_AD: "",
          SIPARTNO: "",
          SERINO: "",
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
  },
  mounted() {
    setupContentAreaHeight(this, "gridWrapper", "gridHeight");
    this.$nextTick(() => this.updateGridHeight());
  },

  beforeDestroy() {
    teardownContentAreaHeight(this);
  },

  created() {
    this.getAMBCODE();
    var self = this;
    emitter.on("EvragiYukleSTOK29", function (evrakno) {
      self.EvrakYukle(evrakno, "");
    });
    emitter.on("EvragaEkleSTOK29", function (satirlar) {
      if (satirlar.length > 0) {
        if (self.secilenMusteri != null) {
          if (self.secilenMusteri.KOD == "") {
            self.secilenMusteri.KOD = satirlar[0].MUSTERIKODU;
            self.secilenMusteri.AD = satirlar[0].MUSTERIKODU_AD;
          }
        } else {
          self.secilenMusteri = {
            AD: satirlar[0].MUSTERIKODU_AD,
            KOD: satirlar[0].MUSTERIKODU,
          };
        }
        for (var i = 0; i < satirlar.length; i++) {
          self.dataSource
            .store()
            .insert({
              KOD: satirlar[i].KOD,
              AD: satirlar[i].AD,
              SF_MIKTAR: satirlar[i].BAKIYE_MIKTAR,
              SF_SF_UNIT: satirlar[i].SF_SF_UNIT,
              CH_KODU_AD: satirlar[i].MUSTERIKODU_AD,
              SIPARTNO: satirlar[i].ARTNO,
              SIPARISNO: satirlar[i].EVRAKNO,
              SERINO: "",
            })
            .then(() => {
              self.dataSource.reload();
              if (i === satirlar.length - 1) {
                self.$nextTick(() => self.updateGridHeight());
              }
            });
        }
      } else {
        notify("Satırlar Gönderilmedi..", "error", 2500);
      }
    });
  },
};
</script>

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
.kriter-input-wrap {
  position: relative;
}

#satinalma-irsaliyesi-page {
  --kriter-field-height: 36px;
}

#satinalma-irsaliyesi-page .satinalma-irsaliyesi-header-row {
  padding-top: 8px;
}

#satinalma-irsaliyesi-page .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  padding: 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

#satinalma-irsaliyesi-page .kriter-label-error {
  color: #ea5455 !important;
}

#satinalma-irsaliyesi-page .kriter-input-wrap .vs-con-input,
#satinalma-irsaliyesi-page .kriter-input-wrap .vs-con-input-label,
#satinalma-irsaliyesi-page .vs-input.kriter-input .vs-input--input {
  width: 100%;
  margin-bottom: 0 !important;
}

#satinalma-irsaliyesi-page .kriter-input-wrap .kriter-input .vs-input--input,
#satinalma-irsaliyesi-page .vs-input.kriter-input .vs-input--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  padding-left: 9px !important;
  padding-right: 28px !important;
  line-height: var(--kriter-field-height) !important;
  font-size: 14px !important;
  border-radius: 4px;
  box-sizing: border-box;
}

#satinalma-irsaliyesi-page .vs-input.kriter-input[disabled] .vs-input--input {
  padding-right: 9px !important;
}

#satinalma-irsaliyesi-page .kriter-select-wrap .con-select {
  width: 100%;
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
  margin-bottom: 0 !important;
}

#satinalma-irsaliyesi-page .kriter-select-wrap .vs-select {
  width: 100%;
}

#satinalma-irsaliyesi-page .kriter-select-wrap .vs-select--input,
#satinalma-irsaliyesi-page .kriter-select-wrap input.vs-select--input {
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

#satinalma-irsaliyesi-page .kriter-date-box.dx-datebox.dx-texteditor {
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
}

#satinalma-irsaliyesi-page .kriter-v-select-wrap .kriter-v-select {
  width: 100%;
}

#satinalma-irsaliyesi-page .kriter-v-select-wrap .vs__dropdown-toggle {
  min-height: var(--kriter-field-height);
  height: var(--kriter-field-height);
  padding-top: 0;
  padding-bottom: 0;
  padding-right: 28px;
  border-radius: 4px;
  font-size: 14px;
}

#satinalma-irsaliyesi-page .kriter-v-select-wrap .vs__selected-options {
  min-height: calc(var(--kriter-field-height) - 2px);
  padding: 0 0 0 4px;
}

#satinalma-irsaliyesi-page .kriter-v-select-wrap .vs__search {
  margin: 0;
  padding: 0;
  font-size: 14px;
}

.kriter-input-wrap .kriter-clear-btn {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: transparent;
  color: #b0b0b0;
  font-size: 18px;
  line-height: 1;
  padding: 0 4px;
  cursor: pointer;
  z-index: 2;
}

.kriter-input-wrap.kriter-select-wrap .kriter-clear-btn,
.kriter-input-wrap.kriter-v-select-wrap .kriter-clear-btn {
  right: 28px;
}

.kriter-input-wrap .kriter-clear-btn:hover {
  color: #ea5455;
}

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
