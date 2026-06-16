<template>
  <div id="malzeme-talebi-olustur2-page">
    <div class="vx-row">
      <div class="vx-col w-full lg:w-3/12 mt-6">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-3/12">
            <div class="vx-row">
              <div class="vx-col w-full sm:w-6/12 pr-2">
                <vs-button
                  color="orange"
                  icon="icon-chevrons-left"
                  icon-pack="feather"
                  class="w-full"
                  @click="ilkEvrakaGit"
                ></vs-button>
              </div>
              <div class="vx-col w-full lg:w-6/12 pl-2">
                <vs-button
                  color="orange"
                  icon="icon-chevrons-right"
                  icon-pack="feather"
                  class="w-full"
                  @click="sonEvrakaGit"
                ></vs-button>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full lg:w-6/12 pr-2">
                <vs-button
                  color="#ff7c00"
                  icon="icon-chevron-left"
                  icon-pack="feather"
                  class="w-full"
                  @click="birOncekiEvrakaGit"
                ></vs-button>
              </div>
              <div class="vx-col w-full lg:w-6/12 pl-2">
                <vs-button
                  color="#ff7c00"
                  icon="icon-chevron-right"
                  icon-pack="feather"
                  class="w-full"
                  @click="birSonrakiEvrakaGit"
                ></vs-button>
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-9/12">
            <div class="vx-row">
              <div class="vx-col w-full lg:w-3/12 pr-2 pl-2">
                <vs-button
                  color="success"
                  class="w-full"
                  size="small"
                  style="height: 83px; padding: 2px"
                  @click="ekranTemizle()"
                >
                  <feather-icon icon="PlusCircleIcon"></feather-icon>
                  <br />Yeni Evrak
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-3/12 pr-2 pl-2">
                <vs-button
                  color="warning"
                  class="w-full"
                  size="small"
                  style="height: 83px; padding: 2px"
                  @click="satirEkle()"
                >
                  <feather-icon icon="PlusIcon"></feather-icon>
                  <br />Ürün Ekle
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-3/12 pr-2 pl-2">
                <vs-button
                  color="success"
                  class="w-full"
                  size="small"
                  style="height: 83px; padding: 2px"
                  @click="talepOlustur()"
                >
                  <feather-icon icon="SaveIcon"></feather-icon>
                  <br />Kaydet
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-3/12 pr-2 pl-2">
                <vs-button
                  :disabled="ZU_MALZTAL10E.EVRAKNO == ''"
                  color="danger"
                  class="w-full"
                  size="small"
                  style="height: 83px; padding: 2px"
                  @click="evrakSil()"
                >
                  <feather-icon icon="TrashIcon"></feather-icon>
                  <br />Sil
                </vs-button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="vx-col w-full lg:w-9/12">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-2/12">
            <evraklari-Ac
              :evrakNo="ZU_MALZTAL10E.EVRAKNO"
              :module="'ZU_MALZTAL10E'"
            ></evraklari-Ac>
          </div>

          <div class="vx-col w-full lg:w-4/12">
            <label class="kriter-label">İş Emri Barkodu Okut</label>
            <div
              class="kriter-input-wrap kriter-input-wrap--icon kriter-input-wrap--barcode"
              :class="{ 'kriter-input-wrap--has-clear': hasTextKriter(barcodeCode) }"
            >
              <vs-input
                placeholder="Barkod"
                v-model="barcodeCode"
                @keyup.enter="barcodeCikis()"
                icon="menu"
                icon-no-border
                class="w-full kriter-input"
              />
              <button
                v-if="hasTextKriter(barcodeCode)"
                type="button"
                class="kriter-clear-btn kriter-clear-btn--before-action"
                title="Temizle"
                @click="clearKriter('barcodeCode')"
              >
                ×
              </button>
              <button
                type="button"
                class="kriter-action-btn"
                title="Tetikle"
                @click="barcodeCikis()"
              >
                <feather-icon icon="PlayIcon" class="kriter-action-btn__icon" />
              </button>
            </div>
          </div>

          <div class="vx-col w-full lg:w-3/12">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('VERENDEPO') }"
            >Veren Depo</label>
            <div class="kriter-input-wrap kriter-select-wrap">
              <vs-select
                autocomplete
                class="w-full kriter-select"
                v-model="ZU_MALZTAL10E.VERENDEPO"
              >
                <vs-select-item
                  :key="index"
                  :value="item.KOD"
                  :text="item.KOD + ' - ' + item.AD"
                  v-for="(item, index) in verenDepolar"
                />
              </vs-select>
              <button
                v-if="hasSelectKriter(ZU_MALZTAL10E.VERENDEPO)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('VERENDEPO')"
              >
                ×
              </button>
            </div>
          </div>
          <div class="vx-col w-full lg:w-3/12">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('ALANDEPO') }"
            >Alan Depo</label>
            <div class="kriter-input-wrap kriter-select-wrap">
              <vs-select
                autocomplete
                class="w-full kriter-select"
                v-model="ZU_MALZTAL10E.ALANDEPO"
              >
                <vs-select-item
                  :key="index"
                  :value="item.KOD"
                  :text="item.KOD + ' - ' + item.AD"
                  v-for="(item, index) in alanDepolar"
                />
              </vs-select>
              <button
                v-if="hasSelectKriter(ZU_MALZTAL10E.ALANDEPO)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('ALANDEPO')"
              >
                ×
              </button>
            </div>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-2/12">
            <label class="kriter-label">Tarih</label>
            <div class="kriter-input-wrap kriter-input-wrap--readonly">
              <vs-input
                v-model="ZU_MALZTAL10E.TARIHSAAT"
                class="w-full kriter-input"
                autocomplete="nope"
                disabled
              />
            </div>
          </div>
          <div class="vx-col w-full lg:w-3/12">
            <label class="kriter-label">Okutulan İş Emirleri</label>
            <div class="kriter-input-wrap kriter-input-wrap--readonly">
              <vs-input
                v-model="ZU_MALZTAL10E.OKUTULAN"
                class="w-full kriter-input"
                disabled
              />
            </div>
          </div>
          <div class="vx-col w-full lg:w-4/12">
            <label class="kriter-label">Açıklama</label>
            <div class="kriter-input-wrap">
              <vs-input
                v-model="ZU_MALZTAL10E.ACIKLAMA"
                class="w-full kriter-input"
                autocomplete="nope"
              />
              <button
                v-if="hasTextKriter(ZU_MALZTAL10E.ACIKLAMA)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('ACIKLAMA')"
              >
                ×
              </button>
            </div>
          </div>
          <div class="vx-col w-full lg:w-3/12">
            <label class="kriter-label">Proje</label>
            <div class="kriter-input-wrap kriter-select-wrap">
              <vs-select
                class="w-full kriter-select"
                autocomplete
                v-model="ZU_MALZTAL10E.CHPROJENO"
                :options="projeler"
              >
                <vs-select-item
                  :key="index"
                  :value="item.EVRAKNO"
                  :text="item.ACIKLAMA"
                  v-for="(item, index) in projeler"
                />
              </vs-select>
              <button
                v-if="hasSelectKriter(ZU_MALZTAL10E.CHPROJENO)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('CHPROJENO')"
              >
                ×
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="vx-row mt-5">
      <div class="vx-col w-full">
        <div ref="gridWrapper">
        <DxDataGrid
          :data-source="dataSource"
          :show-row-lines="true"
          :show-borders="true"
          :column-auto-width="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
          :row-alternation-enabled="false"
          :word-wrap-enabled="true"
          :columns="columns"
          @context-menu-preparing="onContextMenuPreparing"
          :height="gridHeight"
        >
          <DxStateStoring
            :enabled="true"
            type="custom"
            storage-key="storage"
            :customSave="saveLayout"
          />
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxExport :enabled="false" :allow-export-selected-data="true" />
          <DxPaging :enabled="true" />
          <DxColumnFixing :enabled="false" />
          <DxColumnChooser :enabled="false" />
          <DxHeaderFilter :visible="false" />
          <DxFilterRow :visible="false" />
          <DxFilterPanel :visible="false" />
          <DxEditing
            :allow-updating="true"
            :allow-adding="false"
            mode="cell"
            :allow-deleting="false"
            :use-icons="true"
          />
          <DxGroupPanel :visible="false" />
          <DxGrouping :auto-expand-all="false" />

          <template #acikkapaliTemplate="{ data }">
            <div class="vx-row w-full" style="padding: 0px; margin: 0px">
              <div class="w-full" style="padding: 0px; margin: 0px">
                <vs-select
                  style="padding: 0px; margin: 0px"
                  autocomplete
                  class="w-full"
                  v-model="data.data.ACIKKAPALI"
                >
                  <vs-select-item :value="'A'" text="A" />
                  <vs-select-item :value="'K'" text="K" />
                </vs-select>
              </div>
            </div>
          </template>

          <template #duzenleSatir="{ data }">
            <div class="vx-row" style="margin: auto; width: 120px; float: left">
              <vx-tooltip
                text="iptal"
                style="margin-left: 5px; margin-right: 5px"
              >
                <vs-button
                  radius
                  size="small"
                  alignment="cener"
                  color="danger"
                  @click="satirSil(data.data)"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-trash"
                ></vs-button>
              </vx-tooltip>
            </div>
          </template>
        </DxDataGrid>
        </div>
      </div>
    </div>

    <vs-popup
      style="z-index: 9 !important"
      class="holamundo"
      title="Stok Kartı Seçim Ekranı"
      :active.sync="popupAdd"
    >
      <div class="vx-row mt-3">
        <div class="vx-col w-full lg:w-6/12"></div>

        <div class="vx-col w-full lg:w-6/12">
          <vs-button
            color="success"
            icon-pack="feather"
            class="w-full"
            @click="popupUrunGoster"
            >Ekle
          </vs-button>
        </div>
      </div>
      <div class="vx-row mt-3">
        <div class="vx-col w-full">
          <vs-input class="w-full" label="Ürün Ara" v-model="urunsearchInput" />
        </div>
      </div>
      <div class="vx-row mt-3">
        <div class="vx-col w-full">
          <DxDataGrid
            id="gridContainer"
            :data-source="urunler"
            :show-borders="true"
            :show-row-lines="true"
            :remote-operations="false"
            :column-min-width="80"
            :row-alternation-enabled="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            column-resizing-mode="widget"
            @selection-changed="onSelectionChanged"
            height="65vh"
          >
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              :allow-deleting="false"
              mode="cell"
            />
            <DxSelection mode="multiple" :allowSelectAll="true" :width="40" />
            <DxPaging :enabled="true" />
            <DxHeaderFilter :visible="false" />
            <DxFilterRow :visible="true" />
            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />
            <DxColumn data-field="ID" caption="ID" :visible="false" />

            <DxColumnFixing :enabled="true" />
            <DxColumn
              :width="80"
              data-field="PICTURE"
              caption="Resim"
              :allow-editing="false"
              cellTemplate="pictureTemplate"
              :visible="true"
            ></DxColumn>
            <template #pictureTemplate="{ data }">
              <div class="row">
                <div class="vx-col w-full d-flex justify-content-center">
                  <img
                    :src="getImageUrl(data.data.PICTURE)"
                    style="height: 50px"
                    @error="setDefaultIcon"
                    @click="viewImage(data.data.PICTURE)"
                  />
                </div>
              </div>
            </template>

            <DxColumn
              cssClass="ColumnsColor"
              :width="110"
              data-field="KOD"
              caption="Kod"
              alignment="right"
            ></DxColumn>

            <DxColumn
              :width="200"
              data-field="AD"
              caption="Ad"
              :allow-editing="false"
            />
            <DxColumn data-field="AD2" caption="Ad2" :allow-editing="false" />
            <DxColumn
              :width="90"
              data-field="IUNIT"
              :allow-editing="false"
              caption="Birim"
            ></DxColumn>
            <DxColumn
              data-field="ST_MIKTAR"
              caption="Stok"
              data-type="number"
              :allow-editing="false"
              width="90"
              format="#,##0.###"
              alignment="right"
              :allow-filtering="true"
            />

            <DxColumn
              :width="90"
              data-field="GK_1_AD"
              :allow-editing="false"
              caption="GK1"
            ></DxColumn>
            <DxColumn
              :width="90"
              data-field="GK_2_AD"
              :allow-editing="false"
              caption="GK2"
            ></DxColumn>
            <DxColumn
              :width="90"
              data-field="GK_3_AD"
              :allow-editing="false"
              caption="GK3"
            ></DxColumn>
            <DxColumn
              :width="90"
              data-field="GK_4_AD"
              :allow-editing="false"
              caption="GK4"
            ></DxColumn>
          </DxDataGrid>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      style="z-index: 100 !important"
      class="holamundo"
      title="Ürün Resmi"
      height="auto"
      :active.sync="popupImage"
    >
      <div class="vx-row">
        <div class="vx-col sm:w-3/12 w-full"></div>
        <div class="vx-col sm:w-6/12 w-full flex justify-center">
          <img
            :src="getImageUrl(Image)"
            @error="setDefaultIcon"
            style="height: auto; max-height: 600px"
          />
        </div>
        <div class="vx-col sm:w-3/12 w-full"></div>
      </div>
    </vs-popup>
  </div>
</template>
<script>
import {
  DxDataGrid,
  DxColumn,
  DxExport,
  DxGroupPanel,
  DxGrouping,
  DxFilterRow,
  DxColumnFixing,
  DxHeaderFilter,
  DxFilterPanel,
  DxColumnChooser,
  DxPager,
  DxPaging,
  DxEditing,
  DxStateStoring,
  DxSelection,
} from "devextreme-vue/data-grid";
import DxDateBox from "devextreme-vue/date-box";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import "flatpickr/dist/flatpickr.css";
import DatePicker from "vue2-datepicker";
import "vue2-datepicker/index.css";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import Item from "./customSelect/Item";
import yaziciServisi from "../../yaziciServisi";
var emitter = require("tiny-emitter/instance");
import vSelect from "vue-select";
import contextMenu from "../ui-elements/MixingMenu";
import evraklariAc from "../cusomview/customSelect/EvraklariAc.vue";
import moment from "moment";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";
export default {
  props: ["url", "comp"],
  mixins: [contextMenu],
  components: {
    DxSelection,
    DxDateBox,
    Item,
    DxDataGrid,
    DxColumn,
    DxExport,
    vSelect,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxColumnFixing,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxPaging,
    DatePicker,
    DxEditing,
    DxStateStoring,
    evraklariAc,
    moment,
  },
  data() {
    return {
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
      bugun: {
        year: new Date().getFullYear(),
        month: new Date().getMonth(),
        day: new Date().getDay(),
      },
      tabIndex: 0,
      pageSizes: [50, 100, 200, 500],
      gridHeight: 400,
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      urunler: [],
      verenDepo: null,
      verenDepolar: [],
      alanDepolar: [],
      secilenUrun: null,
      addPopup: false,
      barcodeCode: "",
      ZU_MALZTAL10E: {
        EVRAKNO: "",
        ACIKLAMA: "",
        EMAIL: "",
        MAIL: "",
        SAAT: "",
        TARIH: "",
        VERENDEPO: "",
        ALANDEPO: "",
        TARIHSAAT: "",
        OKUTULAN: "",
        CHPROJENO: "",
      },
      ZU_MALZTAL10T: {
        EVRAKNO: "",
        ACIKKAPALI: "",
        ACIKLAMA: "",
        SKOD: "",
        AD: "",
        ALANDEPO: "",
        VERENDEPO: "",
        SF_MIKTAR: 0,
        IUNIT: "",
        BK_MIKTAR: 0,
        KP_MIKTAR: 0,
        ARTNO: "",
        TRNUM: "",
        SRNUM: "",
      },
      oncekievrakno: "",
      projeler: [],
      columns: [
        {
          dataField: "ID",
          caption: "ID",
          visible: false,
        },
        {
          dataField: "ACIKKAPALI",
          caption: "A/K",
          alignment: "left",
          allowEditing: false,
          cssClass: "ColumnsAutomatic",
          cellTemplate: "acikkapaliTemplate",
          width: 60,
        },
        {
          dataField: "SKOD",
          caption: "Kod",
          allowEditing: false,
          width: 160,
        },
        {
          dataField: "AD",
          caption: "Ad",
          alignment: "left",
          allowEditing: false,
        },
        {
          dataField: "ACIKLAMA",
          caption: "Açıklama",
          alignment: "left",
          cssClass: "ColumnsAutomatic",
          allowEditing: true,
        },
        {
          dataField: "SF_MIKTAR",
          caption: "Talep Miktar",
          format: "#,##0.###",
          alignment: "right",
          allowEditing: true,
          dataType: "number",
          cssClass: "ColumnsAutomatic",
          width: 160,
        },
        {
          dataField: "KP_MIKTAR",
          caption: "Kapanan Miktar",
          format: "#,##0.###",
          alignment: "right",
          dataType: "number",
          allowEditing: false,
          width: 160,
        },
        {
          dataField: "BK_MIKTAR",
          caption: "Bakiye Miktar",
          format: "#,##0.###",
          alignment: "right",
          dataType: "number",
          allowEditing: false,
          width: 160,
        },

        {
          dataField: "IUNIT",
          caption: "Birim",
          alignment: "right",
          allowEditing: false,
          width: 80,
        },
        {
          dataField: "ST_MIKTAR",
          caption: "Stok Miktar",
          format: "#,##0.###",
          alignment: "right",
          dataType: "number",
          allowEditing: false,
          width: 160,
        },
        {
          caption: "İşlemler",
          alignment: "left",
          allowEditing: false,
          cellTemplate: "duzenleSatir",
          width: 180,
        },
      ],
      options: [],
      urunsearchInput: "",
      rowCount: 0,
      selectedRows: [],
      urunler: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      popupAdd: false,
      Image: "",
      popupImage: false,
      kriterShowErrors: false,
      kriterInvalidFields: [],
    };
  },
  watch: {
    urunsearchInput(newVal) {
      if (newVal.length > 3) {
        this.urunsearch(newVal);
        //this.urunsearchInput = "";
      }
    },
  },
  created() {
    this.initTable();
    this.depolariGetir();
    this.getProjeler();
    var self = this;
    emitter.on("EvragiYukleZU_MALZTAL10E", function (evrakno) {
      self.evrakYukle(evrakno, "");
    });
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
    hasSelectKriter(value) {
      return value != null && value !== "";
    },
    clearKriter(field) {
      if (field === "barcodeCode") {
        this.barcodeCode = "";
        return;
      }
      const zuFields = ["ACIKLAMA", "VERENDEPO", "ALANDEPO", "CHPROJENO"];
      if (zuFields.includes(field)) {
        this.ZU_MALZTAL10E[field] = "";
      }
    },
    isKriterEmpty(field) {
      if (field === "VERENDEPO" || field === "ALANDEPO" || field === "CHPROJENO") {
        return !this.hasSelectKriter(this.ZU_MALZTAL10E[field]);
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
      return ["VERENDEPO", "ALANDEPO"];
    },
    validateKaydetKriterler() {
      this.kriterShowErrors = true;
      const required = this.getKaydetRequiredKriterler();
      this.kriterInvalidFields = required.filter((field) => this.isKriterEmpty(field));
      return this.kriterInvalidFields.length === 0;
    },
    urunsearch(search) {
      this.urunler = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.$vs.loading();
      this.kriterler1 = {
        metin1: search,
        queryKey: "UrunkodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.$vs.loading.close();
          var satirlar = JSON.parse(res.data.data.dataJson);
          var list = [];
          for (var i = 0; i < satirlar.length; i++) {
            var satir = {
              ID: i,
              KDV: satirlar[i].KDV || 0,
              KOD: satirlar[i].KOD,
              PICTURE: satirlar[i].PICTURE,
              KOD2: satirlar[i].KOD2,
              AD: satirlar[i].AD,
              AD2: satirlar[i].AD2,
              SON_KUL: satirlar[i].SON_KUL,
              IUNIT: satirlar[i].IUNIT,
              GK_1_AD: satirlar[i].GK_1_AD,
              GK_2_AD: satirlar[i].GK_2_AD,
              GK_3_AD: satirlar[i].GK_3_AD,
              GK_4_AD: satirlar[i].GK_4_AD,
              GK_5_AD: satirlar[i].GK_5_AD,
              ST_MIKTAR: satirlar[i].ST_MIKTAR,
              ORT_GUN: satirlar[i].ORT_GUN,
            };
            list.push(satir);
          }

          this.urunler = new DataSource({
            store: new ArrayStore({
              data: list,
            }),
          });
        });
    },
    async popupUrunGoster() {
      var satirlar = this.selectedRows;
      //   console.log(this.selectedRows);
      for (var i = 0; i < satirlar.length; i++) {
        var or = satirlar[i];

        this.dataSource.store().insert({
          ARTNO: "",
          EVRAKNO: this.ZU_MALZTAL10E.EVRAKNO,
          ACIKKAPALI: "A",
          ACIKLAMA: "",
          SKOD: or.KOD,
          AD: or.AD.trim(),
          IUNIT: or.IUNIT,
          ALANDEPO: this.ZU_MALZTAL10E.ALANDEPO,
          VERENDEPO: this.ZU_MALZTAL10E.VERENDEPO,
          SF_MIKTAR: 0,
          BK_MIKTAR: 0,
          KP_MIKTAR: 0,
          TRNUM: "",
          SRNUM: "",
        });
      }
      // console.log(this.dataSource.store()._array);
      this.dataSource.reload();
      this.selectedRows = [];
      this.popupAdd = false;
    },
    formatDate(newDate) {
      return moment(newDate).format("YYYY/MM/DD");
    },
    addDays(date, days) {
      const result = new Date(date);
      result.setDate(result.getDate() + days);
      return result;
    },
    getImageUrl(imagePath) {
      const timestamp = new Date().getTime(); // Zaman damgası
      return `${imagePath}?t=${timestamp}`;
    },
    setDefaultIcon(event) {
      event.target.src = "https://link.d7ksuper.com/linkal/noimage.png"; // Varsayılan ikon yolu burada
    },
    async viewImage(image) {
      this.popupImage = true;
      this.Image = image;
    },
    async onSelectionChanged(e) {
      var satirlar = e.selectedRowsData;
      for (var i = 0; i < satirlar.length; i++) {
        var satir = this.selectedRows.filter((s) => s.ID == satirlar[i].ID);
        if (satir.length == 0) {
          this.selectedRows.push(satirlar[i]);
        }
      }
      this.rowCount = this.selectedRows.length;
    },
    async listeyeDon() {
      this.urunsearchInput = "";
      this.urunler = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
    },
    async okutulanlarGoster() {
      this.urunler = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.selectedRows.forEach((or) => {
        this.urunler
          .store()
          .insert(or)
          .then(() => this.urunler.reload());
      });
    },
    async satirEkle() {
      this.urunler = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.urunsearchInput = "";
      this.selectedRows = [];

      this.popupAdd = true;
    },
    //
    async getProjeler() {
      this.kriterler1 = {
        queryKey: "ProjeTanimlariGetirAktifler" /* Proje sorgu getir sorgusu */,
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.projeler = JSON.parse(res.data.data.dataJson);
        });
    },
    async initTable() {
      try {
        var settings = await this.$http.get(
          "v1/UserSetting/GetSettingByComponentKey?componentKey=" +
            this.comp.key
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
        if (this.columns[i].alignment != undefined) {
          var satiraling = state.columns.filter(
            (s) => s.dataField == this.columns[i].dataField
          );

          if (satiraling != null) {
            satiraling[0].alignment = this.columns[i].alignment;
          }
        }
      }
      var compKey = this.comp.key;
      var user = JSON.parse(localStorage.getItem("UserData"));
      var userId = user.id;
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
    async ilkEvrakaGit() {
      this.evrakYukle("", "ilkevrak");
    },
    async sonEvrakaGit() {
      this.evrakYukle("", "sonevrak");
    },
    async birOncekiEvrakaGit() {
      var evrakno = this.ZU_MALZTAL10E.EVRAKNO;
      if (this.ZU_MALZTAL10E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.evrakYukle(evrakno, "bironceki");
    },
    async birSonrakiEvrakaGit() {
      var evrakno = this.ZU_MALZTAL10E.EVRAKNO;
      if (this.ZU_MALZTAL10E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.evrakYukle(evrakno, "birsonraki");
    },
    async evrakYukle(evrakno, islem) {
      this.ekranTemizle();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      if (islem == "sonevrak") {
        this.kriterler1 = {
          metin1: "ZU_MALZTAL10E",
          queryKey: "SonEvrakNoGetir" /* son evrak için */,
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.ZU_MALZTAL10E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "ilkevrak") {
        this.kriterler1 = {
          metin1: "ZU_MALZTAL10E",
          queryKey: "IlkEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.ZU_MALZTAL10E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "bironceki") {
        this.kriterler1 = {
          metin1: "ZU_MALZTAL10E WHERE",
          metin2: evrakno,
          queryKey: "BirOncekiEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.ZU_MALZTAL10E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "birsonraki") {
        this.kriterler1 = {
          metin1: "ZU_MALZTAL10E WHERE",
          metin2: evrakno,
          queryKey: "BirSonrakiEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.ZU_MALZTAL10E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "") {
        this.ZU_MALZTAL10E.EVRAKNO = ("          " + evrakno).substr(-10);
      }
      if (evrakno != "" && this.ZU_MALZTAL10E.EVRAKNO == "") {
        this.ZU_MALZTAL10E.EVRAKNO = evrakno;
      }

      if (this.ZU_MALZTAL10E.EVRAKNO != "") {
        this.kriterler1 = {
          metin1: this.ZU_MALZTAL10E.EVRAKNO,
          queryKey: "ZU_MALZTAL10EEvrakGetir",
        };

        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then(async (response) => {
            this.$vs.loading.close();
            if (response.status == 200) {
              var evrak = JSON.parse(response.data.data.dataJson);
              evrak = evrak[0];

              this.ZU_MALZTAL10E.VERENDEPO = evrak.VERENDEPO;
              this.ZU_MALZTAL10E.ALANDEPO = evrak.ALANDEPO;
              this.ZU_MALZTAL10E.ACIKLAMA = evrak.ACIKLAMA;
              this.ZU_MALZTAL10E.CHPROJENO = evrak.CHPROJENO;
              this.ZU_MALZTAL10E.TARIH = evrak.TARIH;
              this.ZU_MALZTAL10E.SAAT = evrak.SAAT;
              this.ZU_MALZTAL10E.MAIL = evrak.MAIL;
              this.ZU_MALZTAL10E.EMAIL = evrak.EMAIL;
              this.ZU_MALZTAL10E.EVRAKNO = evrak.EVRAKNO;
              this.ZU_MALZTAL10E.TARIHSAAT = moment(evrak.TARIH).format(
                "DD/MM/YYYY"
              );
              this.ZU_MALZTAL10E.OKUTULAN = evrak.OKUTULAN;

              var kriterler1 = {
                metin1: evrak.EVRAKNO,
                queryKey: "ZU_MALZTAL10TSatirlariGetir",
              };
              await this.$http
                .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
                .then((resX) => {
                  var degerT = JSON.parse(resX.data.data.dataJson);

                  degerT.forEach((or) => {
                    this.dataSource
                      .store()
                      .insert(or)
                      .then(() => this.dataSource.reload());
                  });
                })
                .catch((er) => {
                  this.$vs.loading.close();
                  this.$vs.notify({
                    title: "Hata",
                    text: er.response.data.Message,
                    color: "red",
                    position: "top-center",
                  });
                });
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
      }
      yaziciServisi.evrakSec(
        this.ZU_MALZTAL10E.EVRAKNO,
        this.comp.key,
        this.$http
      );
    },
    // Yeni Evrak
    async ekranTemizle() {
      this.secilenUrun = null;
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.ZU_MALZTAL10E.EVRAKNO = "";
      this.ZU_MALZTAL10E.ACIKLAMA = "";
      this.ZU_MALZTAL10E.CHPROJENO = "";
      this.ZU_MALZTAL10E.EMAIL = "";
      this.ZU_MALZTAL10E.MAIL = "";
      this.ZU_MALZTAL10E.SAAT = "";
      this.ZU_MALZTAL10E.TARIH = "";
      this.ZU_MALZTAL10E.VERENDEPO = "";
      this.ZU_MALZTAL10E.ALANDEPO = "";
      this.ZU_MALZTAL10E.TARIHSAAT = "";
      this.ZU_MALZTAL10E.OKUTULAN = "";
      this.kriterShowErrors = false;
      this.kriterInvalidFields = [];
    },
    // satır ekle
    async addProductSend() {
      if (this.secilenUrun == null || this.secilenUrun == "") {
        notify("Lütfen Ürün Seçiniz..!", "error", 2000);
        return;
      }
      var satirlar = this.dataSource.store()._array;
      const hasError = satirlar.some(
        (row) => row.SKOD === this.secilenUrun.KOD
      );

      if (hasError) {
        notify("Tekrar eden ürün tespit edildi..!", "error", 2000);
        this.addPopup = false;
        return;
      } else {
        this.dataSource
          .store()
          .insert({
            ARTNO: "",
            EVRAKNO: this.ZU_MALZTAL10E.EVRAKNO,
            ACIKKAPALI: "A",
            ACIKLAMA: "",
            SKOD: this.secilenUrun.KOD,
            AD: this.secilenUrun.AD.trim(),
            IUNIT: this.secilenUrun.IUNIT.trim(),
            ALANDEPO: this.ZU_MALZTAL10E.ALANDEPO,
            VERENDEPO: this.ZU_MALZTAL10E.VERENDEPO,
            SF_MIKTAR: 0,
            BK_MIKTAR: 0,
            KP_MIKTAR: 0,
            TRNUM: "",
            SRNUM: "",
          })
          .then(() => this.dataSource.reload());
        this.addPopup = false;
      }
    },
    async addProduct() {
      this.secilenUrun = null;
      this.addPopup = true;
    },
    // Evrak Sil
    async evrakSil() {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Evrak Sil`,
        text: "Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          var JsonParams = {
            ModulName: "ZU_MALZTAL",
            DocNo: this.ZU_MALZTAL10E.EVRAKNO,
          };
          var jsonconvert = JSON.stringify(JsonParams);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "EvrakSil",
          };
          this.$vs.loading();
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
                this.ekranTemizle();
                this.$vs.loading.close();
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
    //Satır Sil
    async satirSil(data) {
      var satir = data;
      if (satir.KP_MIKTAR > 0) {
        notify(
          "Kapanan miktar mevcut. Silme işlemi yapamazsınız..!",
          "error",
          2000
        );
        return;
      }
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Satır Sil`,
        text: "Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.notify({
            color: "success",
            title: "Başarılı",
            text: "Silme İşlemi Başarılı",
          });
          this.$vs.loading.close();
          this.dataSource.store().remove(satir.ID);
          this.dataSource.reload();
        },
      });
    },
    //Kaydet
    async talepOlustur() {
      if (!this.validateKaydetKriterler()) {
        if (!this.hasSelectKriter(this.ZU_MALZTAL10E.VERENDEPO)) {
          notify("Veren Depo Seçimi Boş Olamaz..!", "error", 2000);
        } else if (!this.hasSelectKriter(this.ZU_MALZTAL10E.ALANDEPO)) {
          notify("Alan Depo Seçimi Boş Olamaz..!", "error", 2000);
        }
        return;
      }

      var satirlar = this.dataSource.store()._array;
      if (satirlar.length == 0) {
        notify("Malzeme talebi satırları boş olamaz..!", "error", 2000);
        return;
      }
      this.$vs.loading();
      var json = {
        EVRAKNO: this.ZU_MALZTAL10E.EVRAKNO,
        ACIKLAMA: this.ZU_MALZTAL10E.ACIKLAMA,
        VERENDEPO: this.ZU_MALZTAL10E.VERENDEPO,
        ALANDEPO: this.ZU_MALZTAL10E.ALANDEPO,
        OKUTULAN: this.ZU_MALZTAL10E.OKUTULAN,
        CHPROJENO: this.ZU_MALZTAL10E.CHPROJENO,
        SATIRLAR: satirlar,
      };
      var jsonconvert = JSON.stringify(json);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "MalzemeTalebi2Olustur",
      };

      try {
        await this.$http
          .post("Com/RunMacroWithAuth", request)
          .then((response) => {
            if (response.status == 200) {
              if (response.data.succeeded == false) {
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "danger",
                  title: "Makro Hatası",
                  text: response.data.message,
                  acceptText: "Kapat",
                  accept: null,
                });
                return;
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  color: "success",
                  title: "Başarılı",
                  text: "İşlem Başarılı",
                });
                var response = JSON.parse(response.data.data);
                this.ekranTemizle();
                this.evrakYukle(response.data, "");
              }
            } else {
              console.log(response);
              // Api dönüş hatasına bakıcam
              this.$vs.loading.close();
              this.$vs.dialog({
                color: "danger",
                title: "Api Hatası",
                text: response.data.message,
                position: "top-center",
              });
            }
          });
      } catch {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Web Hatası",
          text: "Web tarafın bir sorun oluştu sistem yöneticiniz ile görüşünüz.!",
          acceptText: "Kapat",
          accept: null,
        });
      }
    },
    async depolariGetir() {
      this.kriterler1 = {
        queryKey: "DepolariGetirKlasik",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.verenDepolar = JSON.parse(response.data.data.dataJson);
      this.alanDepolar = JSON.parse(response.data.data.dataJson);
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
        queryKey: "UrunkodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.urunler = JSON.parse(res.data.data.dataJson);

          loading(false);
        });
    },
    getOkutulanList() {
      if (!this.ZU_MALZTAL10E.OKUTULAN) return [];
      return this.ZU_MALZTAL10E.OKUTULAN.split(" - ")
        .map((s) => s.trim())
        .filter(Boolean);
    },
    addOkutulanIsEmri(barcode) {
      const kod = (barcode || "").trim();
      if (!kod) return;
      const list = this.getOkutulanList();
      if (!list.includes(kod)) {
        list.push(kod);
      }
      this.ZU_MALZTAL10E.OKUTULAN = list.join(" - ") + " - ";
    },
    async barcodeCikis() {
      if (
        this.ZU_MALZTAL10E.ALANDEPO == null ||
        this.ZU_MALZTAL10E.ALANDEPO == ""
      ) {
        notify("Önce Talep Eden Bölümü seçiniz.", "error", 1000);
        this.barcodeCode = "";
        return;
      }
      if (
        this.ZU_MALZTAL10E.VERENDEPO == null ||
        this.ZU_MALZTAL10E.VERENDEPO == ""
      ) {
        notify("Önce Veren Depoyu seçiniz.", "error", 1000);
        this.barcodeCode = "";
        return;
      }

      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.barcodeCode,
        queryKey: "MMPS10TSatirlariGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            if (satirlar.length > 0) {
              const barkod = (this.barcodeCode || "").trim();
              if (this.getOkutulanList().includes(barkod)) {
                notify("Bu İş Emri Daha Önce Okutuldu..!", "error", 2000);
                this.barcodeCode = "";

                this.$vs.loading.close();
                return;
              }
              this.addOkutulanIsEmri(barkod);
              this.$vs.notify({
                title: "Başarılı",
                text: "İşlem Başarılı.",
                color: "success",
                position: "top-center",
              });
            } else {
              notify(
                "Bu İş Emri Kapalıdır, Lütfen Planlama ile Görüşünüz..!",
                "error",
                2000
              );
            }

            var table = this.dataSource.store()._array;
            for (var i = 0; i < satirlar.length; i++) {
              var satir = table.filter((s) => s.SKOD == satirlar[i].SKOD);
              if (satir.length > 0) {
                satir[0].SF_MIKTAR =
                  Number(satirlar[i].SF_MIKTAR) + Number(satir[0].SF_MIKTAR);
              } else {
                this.dataSource
                  .store()
                  .insert({
                    ARTNO: "",
                    EVRAKNO: this.ZU_MALZTAL10E.EVRAKNO,
                    ACIKKAPALI: "A",
                    ACIKLAMA: "",
                    SKOD: satirlar[i].SKOD,
                    AD: satirlar[i].AD.trim(),
                    IUNIT: satirlar[i].IUNIT.trim(),
                    ALANDEPO: this.ZU_MALZTAL10E.ALANDEPO,
                    VERENDEPO: this.ZU_MALZTAL10E.VERENDEPO,
                    SF_MIKTAR: satirlar[i].SF_MIKTAR,
                    BK_MIKTAR: 0,
                    KP_MIKTAR: 0,
                    TRNUM: "",
                    SRNUM: "",
                  })
                  .then(() => this.dataSource.reload());
              }
            }

            this.barcodeCode = "";
            this.$vs.loading.close();
          }
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.message,
            color: "danger",
            position: "top-center",
          });
          this.$vs.loading.close();
        });
    },
  },
};
</script>

<style>
.ColumnsAutomatic {
  background-color: #ecf2ff !important;
}

.preserve-whitespace {
  white-space: pre;
}

.kriter-input-wrap {
  position: relative;
}

#malzeme-talebi-olustur2-page {
  --kriter-field-height: 36px;
}

#malzeme-talebi-olustur2-page .kriter-label,
#malzeme-talebi-olustur2-page .evraklari-ac-field .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  padding: 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

#malzeme-talebi-olustur2-page .kriter-input-wrap .vs-con-input,
#malzeme-talebi-olustur2-page .kriter-input-wrap .vs-con-input-label {
  width: 100%;
}

#malzeme-talebi-olustur2-page .kriter-input-wrap .kriter-input .vs-input--input,
#malzeme-talebi-olustur2-page .vs-con-input.kriter-input .vs-input--input,
#malzeme-talebi-olustur2-page .kriter-input .vs-input--input {
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  padding-left: 9px !important;
  line-height: var(--kriter-field-height);
  font-size: 14px;
  border-radius: 4px;
  box-sizing: border-box;
}

#malzeme-talebi-olustur2-page .kriter-input-wrap .kriter-input .vs-input--input {
  padding-right: 28px !important;
}

#malzeme-talebi-olustur2-page .kriter-input-wrap--readonly .kriter-input .vs-input--input,
#malzeme-talebi-olustur2-page .kriter-input-wrap--readonly .vs-con-input.kriter-input .vs-input--input,
#malzeme-talebi-olustur2-page .evraklari-ac-field .kriter-input .vs-input--input,
#malzeme-talebi-olustur2-page .evraklari-ac-field .vs-con-input.kriter-input .vs-input--input {
  padding-right: 9px !important;
}

#malzeme-talebi-olustur2-page .kriter-input-wrap--icon .kriter-input .vs-input--input {
  padding-left: 36px !important;
}

#malzeme-talebi-olustur2-page .kriter-input-wrap--icon .vs-con-input .vs-input--icon {
  top: 50% !important;
  transform: translateY(-50%);
  margin-top: 0 !important;
  padding: 0 !important;
  left: 10px !important;
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
  height: 16px;
}

#malzeme-talebi-olustur2-page .kriter-input-wrap--barcode .kriter-input .vs-input--input,
#malzeme-talebi-olustur2-page .kriter-input-wrap--barcode .vs-con-input.kriter-input .vs-input--input {
  padding-right: 36px !important;
}

#malzeme-talebi-olustur2-page .kriter-input-wrap--barcode .kriter-clear-btn--before-action {
  right: 32px;
}

#malzeme-talebi-olustur2-page .kriter-input-wrap--barcode.kriter-input-wrap--has-clear .kriter-input .vs-input--input,
#malzeme-talebi-olustur2-page .kriter-input-wrap--barcode.kriter-input-wrap--has-clear .vs-con-input.kriter-input .vs-input--input {
  padding-right: 56px !important;
}

#malzeme-talebi-olustur2-page .kriter-action-btn {
  position: absolute;
  right: 6px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border: none;
  background: transparent;
  color: #ff7c00;
  padding: 0;
  cursor: pointer;
  z-index: 2;
}

#malzeme-talebi-olustur2-page .kriter-action-btn__icon {
  width: 16px;
  height: 16px;
}

#malzeme-talebi-olustur2-page .kriter-action-btn:hover {
  color: rgba(var(--vs-primary), 1);
}

#malzeme-talebi-olustur2-page .kriter-input-wrap--append .vx-input-group,
#malzeme-talebi-olustur2-page .kriter-input-wrap--group .vx-input-group {
  margin-bottom: 0;
  align-items: stretch;
  height: var(--kriter-field-height);
}

#malzeme-talebi-olustur2-page .kriter-input-wrap--group .kriter-prepend {
  border: 1px solid rgba(0, 0, 0, 0.2);
  border-right: none;
  border-radius: 4px 0 0 4px;
  height: var(--kriter-field-height);
  flex-shrink: 0;
  overflow: hidden;
  background: #fff;
}

#malzeme-talebi-olustur2-page .kriter-input-wrap--append .vx-input-group-append,
#malzeme-talebi-olustur2-page .kriter-input-wrap--group .vx-input-group-prepend {
  display: flex;
  align-items: stretch;
  padding: 0;
  margin: 0;
}

#malzeme-talebi-olustur2-page .kriter-input-wrap--append .append-text,
#malzeme-talebi-olustur2-page .kriter-input-wrap--group .prepend-text {
  width: 100%;
  height: 100%;
  min-height: var(--kriter-field-height);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 12px !important;
  font-size: 14px;
  line-height: 1;
  box-sizing: border-box;
  cursor: pointer;
  border: none !important;
  border-radius: 0 !important;
  background: transparent;
}

#malzeme-talebi-olustur2-page .kriter-input-wrap--group .prepend-text {
  color: #ff7c00 !important;
  border-right: 1px solid rgba(0, 0, 0, 0.2) !important;
}

#malzeme-talebi-olustur2-page .kriter-input-wrap--group .prepend-text span {
  line-height: 1;
  white-space: nowrap;
}

#malzeme-talebi-olustur2-page .kriter-input-wrap--group .vx-input-group-default {
  display: flex;
  align-items: stretch;
  min-height: var(--kriter-field-height);
}

#malzeme-talebi-olustur2-page .kriter-input-wrap--group .vx-input-group-default .vs-con-input.kriter-input {
  margin-bottom: 0 !important;
  width: 100%;
  min-height: var(--kriter-field-height);
}

#malzeme-talebi-olustur2-page .kriter-input-wrap--group .vx-input-group-prepend .prepend-text {
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}

#malzeme-talebi-olustur2-page .kriter-input-wrap--group .vx-input-group-default .kriter-input .vs-input--input,
#malzeme-talebi-olustur2-page .kriter-input-wrap--group .vx-input-group-default .vs-con-input.kriter-input .vs-input--input {
  border: 1px solid rgba(0, 0, 0, 0.2) !important;
  border-left: none !important;
  border-top-left-radius: 0 !important;
  border-bottom-left-radius: 0 !important;
  border-top-right-radius: 4px !important;
  border-bottom-right-radius: 4px !important;
}

#malzeme-talebi-olustur2-page .kriter-input-wrap--append .vx-input-group-default .kriter-input .vs-input--input,
#malzeme-talebi-olustur2-page .kriter-input-wrap--append .vx-input-group-default .vs-con-input.kriter-input .vs-input--input {
  border-top-right-radius: 0 !important;
  border-bottom-right-radius: 0 !important;
}

#malzeme-talebi-olustur2-page .kriter-input-wrap--append .vx-input-group-append .append-text {
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
}

#malzeme-talebi-olustur2-page .kriter-input-wrap--group .kriter-clear-btn {
  right: 10px;
}

#malzeme-talebi-olustur2-page .kriter-select-wrap .con-select {
  width: 100%;
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
}

#malzeme-talebi-olustur2-page .kriter-select-wrap .vs-select {
  width: 100%;
}

#malzeme-talebi-olustur2-page .kriter-select-wrap .vs-select--input,
#malzeme-talebi-olustur2-page .kriter-select-wrap input.vs-select--input {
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

.kriter-label-error {
  color: #ea5455 !important;
}
</style>
