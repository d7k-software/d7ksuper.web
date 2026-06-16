<template>
  <div id="stok-cikis-fisi-page">
    <div class="vx-row stok-cikis-fisi-header-row">
      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-6/12" style="padding-right: 3px">
            <vs-button
              color="orange"
              icon="icon-chevrons-left"
              icon-pack="feather"
              class="lg:w-full"
              @click="IlkEvrakaGit"
            ></vs-button>
          </div>
          <div class="vx-col w-full lg:w-6/12" style="padding-right: 3px">
            <vs-button
              color="orange"
              icon="icon-chevrons-right"
              icon-pack="feather"
              class="lg:w-full"
              @click="SonEvrakaGit"
            ></vs-button>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-6/12" style="padding-right: 3px">
            <vs-button
              color="#ff7c00"
              icon="icon-chevron-left"
              icon-pack="feather"
              class="lg:w-full"
              @click="BirOncekiEvrakaGit"
            ></vs-button>
          </div>
          <div class="vx-col w-full lg:w-6/12" style="padding-right: 3px">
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
              @click="satirEkle('TUMU')"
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
      <div class="vx-col w-full lg:w-7/12">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-2/12">
            <label class="kriter-label">Evrak No</label>
            <vs-input
              disabled
              class="w-full kriter-input"
              v-model="TBLE.EVRAKNO"
            />
          </div>

          <div class="vx-col w-full lg:w-2/12">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('TARIH') }"
            >Tarih</label>
            <DxDateBox
              type="date"
              v-model="TBLE.TARIH"
              class="kriter-date-box"
              style="width: 100% !important"
              :format="kriterDateFormat"
              :show-clear-button="true"
            />
          </div>

          <div class="vx-col w-full lg:w-4/12">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('VERENDEPO') }"
            >Depolar</label>
            <div class="kriter-input-wrap kriter-select-wrap">
              <vs-select
                :options="DEPOLAR"
                autocomplete
                class="w-full kriter-select"
                v-model="TBLE.VERENDEPO"
              >
                <vs-select-item
                  :key="index"
                  :value="item.KOD"
                  :text="item.KOD + ' - ' + item.AD"
                  v-for="(item, index) in DEPOLAR"
                />
              </vs-select>
              <button
                v-if="hasDepoKriter(TBLE.VERENDEPO)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('VERENDEPO')"
              >
                ×
              </button>
            </div>
          </div>

          <div class="vx-col w-full lg:w-4/12">
            <label class="kriter-label">Nitelik</label>
            <div
              class="kriter-input-wrap kriter-select-wrap"
              :class="{ 'kriter-input-wrap--readonly': zorunluNitelikKodu > 0 }"
            >
              <vs-select
                :options="DEPOLAR"
                autocomplete
                class="w-full kriter-select"
                v-model="TBLE.NITELIK"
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
                v-if="hasDepoKriter(TBLE.NITELIK) && !(zorunluNitelikKodu > 0)"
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
    <div class="vx-row mt-2">
      <div class="vx-col w-full">
        <label class="kriter-label">Not Alanı</label>
        <div class="kriter-input-wrap">
          <vs-input class="w-full kriter-input" v-model="TBLE.NOTES" />
          <button
            v-if="hasTextKriter(TBLE.NOTES)"
            type="button"
            class="kriter-clear-btn"
            title="Temizle"
            @click="clearKriter('NOTES')"
          >
            ×
          </button>
        </div>
      </div>
    </div>
    <div class="vx-row mt-2 mb-0">
      <div class="vx-col w-full">
        <div ref="gridWrapper">
        <DxDataGrid
          :data-source="sendSource"
          :height="gridHeight"
          :word-wrap-enabled="false"
          :show-borders="true"
          :show-row-lines="true"
          :row-alternation-enabled="false"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          :remote-operations="true"
          @row-updated="fazlaGonderme"
          :column-min-width="120"
        >
          <DxPaging :enabled="true" />

          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxColumnFixing :enabled="false" />
          <DxColumnChooser :enabled="false" />
          <DxGroupPanel :visible="false" />
          <DxHeaderFilter :visible="false" />
          <DxFilterRow :visible="false" />
          <DxFilterPanel :visible="false" />
          <DxGrouping :auto-expand-all="false" />
          <DxExport :enabled="false" :allow-export-selected-data="false" />
          <DxEditing
            :allow-updating="true"
            :allow-adding="false"
            :allow-deleting="false"
            :allow-editing="true"
            mode="cell"
          />
          <DxColumn
            data-field="ID"
            caption="ID"
            data-type="string"
            :allow-editing="false"
            :visible="false"
          />
          <DxColumn
            data-field="KOD"
            caption="Stok Kodu"
            data-type="string"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="AD"
            caption="Stok Adı"
            data-type="string"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="LOTNUMBER"
            caption="Lot No"
            data-type="string"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="SERINO"
            caption="Seri No"
            data-type="string"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="SF_MIKTAR"
            caption="Stok Miktar"
            format="#,##0.###"
            data-type="number"
            :allow-editing="false"
            :visible="false"
          />

          <DxColumn
            data-field="NW_MIKTAR"
            caption="Stok Miktarı"
            format="#,##0.###"
            data-type="number"
            :allow-editing="true"
            cssClass="ColumnsAutomatic"
          />
          <DxColumn
            data-field="SF_UNIT"
            caption="Birim"
            data-type="string"
            :allow-editing="false"
            :visible="true"
          />

          <DxColumn
            data-field="SF_VRI_NUM1"
            caption="Üretim Tarih"
            data-type="string"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="SF_VRI_NUM2"
            caption="SKT.Tarih"
            data-type="string"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="SF_VRI_VR_R1"
            caption="V1"
            data-type="string"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="SF_VRI_VR_R2"
            caption="V2"
            data-type="string"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="SF_VRI_VR_R3"
            caption="V3"
            data-type="string"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="FOKOD"
            caption="F"
            data-type="string"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="SF_VRI_RECETE"
            caption="R"
            data-type="string"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="LOCATION1"
            caption="L1"
            data-type="string"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="LOCATION2"
            caption="L2"
            data-type="string"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="LOCATION3"
            caption="L3"
            data-type="string"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="LOCATION4"
            caption="L4"
            data-type="string"
            :allow-editing="false"
            :visible="true"
          />
        </DxDataGrid>
        </div>
      </div>
    </div>
    <vs-popup
      fullscreen
      class="holamundo"
      title="Ürün Seç"
      :active.sync="urunPopup"
      style="z-index: 9 !important"
    >
      <div class="vx-row mt-4">
        <div class="vx-col w-full lg:w-9/12"></div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-button
            class="w-full mt-6"
            color="success"
            @click="okutulanlarıEkle()"
            >Seçilenleri Ekle - {{ rowCount }}</vs-button
          >
        </div>
      </div>
      <div class="vx-row mt-1">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="dataSource"
            height="650px"
            :word-wrap-enabled="true"
            :show-borders="true"
            :show-row-lines="true"
            :row-alternation-enabled="false"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            :remote-operations="false"
            column-resizing-mode="widget"
            :column-min-width="50"
            @selection-changed="onSelectionChanged"
          >
            <DxSelection mode="multiple" :allowSelectAll="true" :width="40" />
            <DxPaging :enabled="true" />

            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />
            <DxColumnFixing :enabled="true" />
            <DxColumnChooser :enabled="false" />
            <DxGroupPanel :visible="true" />
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxGrouping :auto-expand-all="true" />
            <DxExport :enabled="false" :allow-export-selected-data="false" />
            <DxEditing
              :allow-updating="true"
              :allow-adding="false"
              :allow-deleting="false"
              :allow-editing="false"
              mode="cell"
            />

            <DxColumn
              data-field="ID"
              caption="ID"
              data-type="string"
              :allow-editing="false"
              :visible="false"
            />
            <DxColumn
              data-field="KOD"
              caption="Stok Kodu"
              data-type="string"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="AD"
              caption="Stok Adı"
              data-type="string"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="LOTNUMBER"
              caption="Lot No"
              data-type="string"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="SERINO"
              caption="Seri No"
              data-type="string"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="SF_MIKTAR"
              caption="Stok Miktar"
              format="#,##0.###"
              data-type="number"
              :allow-editing="false"
              :visible="false"
            />

            <DxColumn
              data-field="NW_MIKTAR"
              caption="Stok Miktarı"
              format="#,##0.###"
              data-type="number"
              :allow-editing="false"
              cssClass="ColumnsAutomatic"
            />
            <DxColumn
              data-field="SF_SF_UNIT"
              caption="Birim"
              data-type="string"
              :allow-editing="false"
              :visible="true"
            />

            <DxColumn
              data-field="SF_VRI_NUM1"
              caption="Üretim Tarih"
              data-type="string"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="SF_VRI_NUM2"
              caption="SKT.Tarih"
              data-type="string"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="SF_VRI_VR_R1"
              caption="V1"
              data-type="string"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="SF_VRI_VR_R2"
              caption="V2"
              data-type="string"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="SF_VRI_VR_R3"
              caption="V3"
              data-type="string"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="FOKOD"
              caption="F"
              data-type="string"
              :allow-editing="false"
              :visible="true"
            />

            <DxColumn
              data-field="SF_VRI_RECETE"
              caption="R"
              data-type="string"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="LOCATION1"
              caption="L1"
              data-type="string"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="LOCATION2"
              caption="L2"
              data-type="string"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="LOCATION3"
              caption="L3"
              data-type="string"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="LOCATION4"
              caption="L4"
              data-type="string"
              :allow-editing="false"
              :visible="true"
            />
          </DxDataGrid>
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
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      pageSizes: [50, 100, 200, 500],
      gridHeight: 400,
      kriterShowErrors: false,
      kriterInvalidFields: [],
      languages: lang,
      sendSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      addSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },

      TBLE: {
        EVRAKNO: "",
        TARIH: new Date(),
        VERENDEPO: "",
        NOTES: "",
        NITELIK: "",
      },
      zorunluNitelikKodu: null,
      DEPOLAR: null,
      NITELIKLER: null,
      urunPopup: false,
      selectedRows: [],
      rowCount: 0,
      barcodeCode: "",
    };
  },

  mounted() {
    setupContentAreaHeight(this, "gridWrapper", "gridHeight");
    this.$nextTick(() => this.updateGridHeight());
  },

  beforeDestroy() {
    teardownContentAreaHeight(this);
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
      const tbleFields = ["VERENDEPO", "NOTES", "TARIH", "NITELIK"];
      if (!tbleFields.includes(field)) return;
      if (field === "NITELIK" && this.zorunluNitelikKodu > 0) return;
      this.TBLE[field] = field === "TARIH" ? null : "";
    },
    isKriterEmpty(field) {
      if (field === "VERENDEPO") {
        return !this.hasDepoKriter(this.TBLE.VERENDEPO);
      }
      if (field === "TARIH") {
        return !this.hasDateKriter(this.TBLE.TARIH);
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
      return ["VERENDEPO"];
    },
    validateKaydetKriterler() {
      this.kriterShowErrors = true;
      const required = this.getKaydetRequiredKriterler();
      this.kriterInvalidFields = required.filter((field) =>
        this.isKriterEmpty(field)
      );
      return this.kriterInvalidFields.length === 0;
    },

    async okutulanlarıEkle() {
      var aktifSatirlar = this.sendSource.store()._array;
      var eklenecekSatirlar = this.addSource.store()._array;
      if (aktifSatirlar.length == 0) {
        eklenecekSatirlar.forEach((or) => {
          this.sendSource
            .store()
            .insert(or)
            .then(() => this.sendSource.reload());
        });
        this.urunPopup = false;
      } else {
        eklenecekSatirlar.forEach((or) => {
          // Aktif satırlarda aynı SERINO ve KOD değerine sahip öğe olup olmadığını kontrol et
          const satirMevcut = aktifSatirlar.some(
            (aktifSatir) =>
              aktifSatir.SERINO === or.SERINO &&
              aktifSatir.KOD === or.KOD &&
              aktifSatir.LOTNUMBER === or.LOTNUMBER &&
              aktifSatir.LOCATION1 === or.LOCATION1 &&
              aktifSatir.LOCATION2 === or.LOCATION2 &&
              aktifSatir.LOCATION3 === or.LOCATION3 &&
              aktifSatir.LOCATION4 === or.LOCATION4 &&
              aktifSatir.SF_VRI_NUM1 === or.SF_VRI_NUM1 &&
              aktifSatir.SF_VRI_NUM2 === or.SF_VRI_NUM2 &&
              aktifSatir.SF_VRI_RECETE === or.SF_VRI_RECETE &&
              aktifSatir.SF_VRI_VR_C === or.SF_VRI_VR_C &&
              aktifSatir.SF_VRI_VR_R1 === or.SF_VRI_VR_R1 &&
              aktifSatir.SF_VRI_VR_R2 === or.SF_VRI_VR_R2 &&
              aktifSatir.SF_VRI_VR_R3 === or.SF_VRI_VR_R3 &&
              aktifSatir.FOKOD === or.FOKOD
          );
          // Eğer böyle bir satır yoksa ekle
          if (!satirMevcut) {
            this.sendSource
              .store()
              .insert(or)
              .then(() => this.sendSource.reload());
          } else {
            this.$vs.notify({
              title: "Hatalı",
              text:
                "Eklemek istediğiniz KOD ve SERİNO lu ürün zaten mevcut..KOD: " +
                or.KOD,
              color: "danger",
              position: "top-right",
            });
          }
        });
        this.urunPopup = false;
      }
    },
    async onSelectionChanged(e) {
      this.selectedRows = e.selectedRowsData;
      this.rowCount = this.selectedRows.length;

      this.addSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.selectedRows.forEach((or) => {
        this.addSource
          .store()
          .insert(or)
          .then(() => this.addSource.reload());
      });
    },
    async fazlaGonderme(e) {
      var satir = e.data;

      if (satir.SF_MIKTAR < satir.NW_MIKTAR) {
        notify(
          "Stok Miktarından Büyük Olamaz, Yetersiz Stok Miktarı",
          "error",
          2000
        );
        satir.NW_MIKTAR = satir.SF_MIKTAR;
        return;
      }
    },
    async satirEkle(tip) {
      var seriNo = this.barcodeCode;
      this.barcodeCode = "";

      if (this.TBLE.VERENDEPO == null || this.TBLE.VERENDEPO == "") {
        this.validateKaydetKriterler();
        notify("Veren Depo Seçimi Boş Olamaz", "error", 1000);
        return;
      }
      this.$vs.loading();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.kriterler1 = {
        metin1: this.TBLE.VERENDEPO,
        metin2: seriNo,
        metin3: tip,
        queryKey: "StokGirisFisiStokGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center",
            });
            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach((or) => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });
            this.urunPopup = true;
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    async yeniEvrak() {
      this.TBLE.EVRAKNO = "";
      this.TBLE.VERENDEPO = "";
      this.TBLE.NITELIK = "";
      if (this.zorunluNitelikKodu != null) {
        this.TBLE.NITELIK = this.zorunluNitelikKodu;
      }
      this.TBLE.NOTES = "";
      this.TBLE.TARIH = moment(new Date()).format("YYYY/MM/DD");
      this.sendSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.$nextTick(() => this.updateGridHeight());
    },
    async kaydet() {
      if (!this.validateKaydetKriterler()) {
        if (this.isKriterEmpty("VERENDEPO")) {
          notify("Veren Depo Seçimi Boş Olamaz", "error", 1000);
        }
        return;
      }

      var satirdata = this.sendSource.store()._array;

      const req = [];
      satirdata.forEach((or) => {
        const reqItem = {
          ID: or.ID,
          KOD: or.KOD,
          AD: or.AD,
          SERINO: or.SERINO,
          LOTNUMBER: or.LOTNUMBER,
          SF_MIKTAR: or.SF_MIKTAR,
          NW_MIKTAR: or.NW_MIKTAR,
          SF_SF_UNIT: or.SF_UNIT,
          LOCATION1: or.LOCATION1,
          LOCATION2: or.LOCATION2,
          LOCATION3: or.LOCATION3,
          LOCATION4: or.LOCATION4,
          FOKOD: or.FOKOD,
          SF_VRI_RECETE: or.SF_VRI_RECETE,
          SF_VRI_VR_C: or.SF_VRI_VR_C,
          SF_VRI_VR_R1: or.SF_VRI_VR_R1,
          SF_VRI_VR_R2: or.SF_VRI_VR_R2,
          SF_VRI_VR_R3: or.SF_VRI_VR_R3,
          SF_VRI_NUM1: or.SF_VRI_NUM1,
          SF_VRI_NUM2: or.SF_VRI_NUM2,
          AMBCODE: this.TBLE.VERENDEPO,
        };
        req.push(reqItem);
      });

      var tarih = moment(this.TBLE.TARIH).format("YYYY/MM/DD");
      try {
        this.$vs.loading();
        var jsonmodel = {
          EVRAKNO: this.TBLE.EVRAKNO,
          AMBCODE: this.TBLE.VERENDEPO,
          TARIH: tarih,
          NOTES: this.TBLE.NOTES,
          NITELIK: this.TBLE.NITELIK,
          data: req,
        };

        var request = {
          FunctionName: "d7kRun",
          MacroName: "D7KSUP007",
          JsonParams: JSON.stringify(jsonmodel),
          MacroKey: "WebStokGirisCikisFisiOlustur",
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
              this.updateGridHeight();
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
            ModulName: "STOK21",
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
                this.yeniEvrak();
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text: response.message,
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
      this.yeniEvrak();
      this.sendSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      if (islem == "sonevrak") {
        this.kriterler1 = {
          metin1: "STOK21E",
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
          metin1: "STOK21E",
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
          metin1: "STOK21E WHERE",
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
          metin1: "STOK21E WHERE",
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
          queryKey: "Stok21eEvrakBilgileriniGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        var degerE = JSON.parse(response.data.data.dataJson);

        if (degerE.length > 0) {
          this.TBLE.TARIH = degerE[0].TARIH;
          this.TBLE.VERENDEPO = degerE[0].AMBCODE;
          this.TBLE.NOTES = degerE[0].NOTES;
          this.TBLE.NITELIK = degerE[0].NITELIK;
          this.kriterler1 = {
            metin1: this.TBLE.EVRAKNO,
            queryKey: "Stok21tEvrakBilgileriniGetir",
          };
          var response = await this.$http.post(
            "v1/Dynamic/GetQueryReplaceData",
            this.kriterler1
          );

          var degerT = JSON.parse(response.data.data.dataJson);
          degerT.forEach((or) => {
            this.sendSource
              .store()
              .insert(or)
              .then(() => this.sendSource.reload());
          });
        }

        this.$vs.loading.close();
      } else {
        this.$vs.loading.close();
      }
      this.$nextTick(() => this.updateGridHeight());
    },

    async getAMBCODE() {
      this.kriterler1 = {
        queryKey: "STOK21AMBCODEGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.DEPOLAR = JSON.parse(response.data.data.dataJson);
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
    formatDate(newDate) {
      return moment(newDate).format("YYYY/MM/DD");
    },
    async nitelikZorunlumu() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;
          yetkiKontrol.forEach((or) => {
            if (or.key == "StokCikisZorunluNitelikKodu") {
              this.zorunluNitelikKodu = Number(or.value);
              this.TBLE.NITELIK = this.zorunluNitelikKodu;
            }
          });
        });

      return;
    },
  },
  created() {
    this.getNitelikler();
    this.getAMBCODE();
    this.nitelikZorunlumu();
    var self = this;
    emitter.on("EvragiYukleSTOK21", function (evrakno) {
      self.EvrakYukle(evrakno, "");
    });
  },
};
</script>
<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
<style>
.kriter-input-wrap {
  position: relative;
}

#stok-cikis-fisi-page {
  --kriter-field-height: 36px;
}

#stok-cikis-fisi-page .stok-cikis-fisi-header-row {
  padding-top: 8px;
}

#stok-cikis-fisi-page .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  padding: 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

#stok-cikis-fisi-page .kriter-label-error {
  color: #ea5455 !important;
}

#stok-cikis-fisi-page .kriter-input-wrap .vs-con-input,
#stok-cikis-fisi-page .kriter-input-wrap .vs-con-input-label,
#stok-cikis-fisi-page .vs-input.kriter-input .vs-input--input {
  width: 100%;
  margin-bottom: 0 !important;
}

#stok-cikis-fisi-page .kriter-input-wrap .kriter-input .vs-input--input,
#stok-cikis-fisi-page .vs-input.kriter-input .vs-input--input {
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

#stok-cikis-fisi-page .vs-input.kriter-input[disabled] .vs-input--input {
  padding-right: 9px !important;
}

#stok-cikis-fisi-page .kriter-select-wrap .con-select {
  width: 100%;
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
  margin-bottom: 0 !important;
}

#stok-cikis-fisi-page .kriter-select-wrap .vs-select {
  width: 100%;
}

#stok-cikis-fisi-page .kriter-select-wrap .vs-select--input,
#stok-cikis-fisi-page .kriter-select-wrap input.vs-select--input {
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

#stok-cikis-fisi-page .kriter-date-box.dx-datebox.dx-texteditor {
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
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

.kriter-input-wrap.kriter-select-wrap .kriter-clear-btn {
  right: 28px;
}

.kriter-input-wrap .kriter-clear-btn:hover {
  color: #ea5455;
}
</style>
