<template>
  <div id="uretim-fisi-girisi-page">
    <!-- butonlar grup -->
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
              @click="yeniUretim"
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
      <div class="vx-col w-full lg:w-7/12 uretim-fisi-form-col">
        <div class="vx-row uretim-fisi-kriter-row">
          <div class="vx-col w-full lg:w-2/12 uretim-fisi-kriter-field">
            <label class="kriter-label">Üretim No</label>
            <div class="kriter-input-wrap kriter-input-wrap--readonly">
              <vs-input
                disabled
                class="w-full kriter-input"
                v-model="STOK20E.EVRAKNO"
              />
            </div>
          </div>
          <div class="vx-col w-full lg:w-5/12 uretim-fisi-kriter-field">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('AMBCODE') }"
              >Ürün Deposu</label
            >
            <div class="kriter-input-wrap kriter-select-wrap">
              <vs-select
                :options="AMBCODEler"
                autocomplete
                class="w-full kriter-select"
                v-model="STOK20E.AMBCODE"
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
                v-if="hasDepoKriter(STOK20E.AMBCODE)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('AMBCODE')"
              >
                ×
              </button>
            </div>
          </div>
          <div class="vx-col w-full lg:w-5/12 uretim-fisi-kriter-field">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('IMALATAMBCODE') }"
              >İmalat Deposu</label
            >
            <div class="kriter-input-wrap kriter-select-wrap">
              <vs-select
                :options="IMALATAMBCODEler"
                autocomplete
                class="w-full kriter-select"
                v-model="STOK20E.IMALATAMBCODE"
                width="100%"
              >
                <vs-select-item
                  :key="index"
                  :value="item.KOD"
                  :text="item.AD"
                  v-for="(item, index) in IMALATAMBCODEler"
                />
              </vs-select>
              <button
                v-if="hasDepoKriter(STOK20E.IMALATAMBCODE)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('IMALATAMBCODE')"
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
        <label class="kriter-label uretim-fisi-grid-caption">Üretim Satırları</label>
        <div ref="gridWrapper" class="w-full uretim-fisi-grid-wrap">
        <DxDataGrid
          id="gridContainer"
          :data-source="dataSource"
          width="100%"
          :show-borders="true"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
          :column-auto-width="true"
          :row-alternation-enabled="true"
          :show-row-lines="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :selected-row-keys="selectedItemKeys"
          @selection-changed="selectionChanged"
          :height="gridHeight"
        >
        <DxEditing
          :allow-updating="true"
          :allow-adding="false"
          :allow-deleting="true"
          :use-icons="true"
          mode="cell"
        />
        <DxPaging :enabled="false" />
        <DxColumn data-field="ID" caption="ID" :visible="false" />
        <DxColumn :width="100" data-field="SIPARISNO" caption="Sipariş No" :allow-editing="false"></DxColumn>
        <DxColumn :width="180" data-field="MUSTERIKODU_AD" caption="Müşteri" :allow-editing="false"></DxColumn>
        <DxColumn
          :width="120"
          data-field="KOD"
          caption="Stok Kodu"
          :allow-editing="false"
          :visible="false"
        ></DxColumn>
        <DxColumn :width="400" data-field="KOD2" caption="Stok Kodu" :allow-editing="false"></DxColumn>
        <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false" />
        <DxColumn
          :width="120"
          data-field="SF_MIKTAR"
          caption="Miktar"
          alignment="right"
          format="#,##0.###"
          data-type="number"
        ></DxColumn>

        <DxColumn :width="60" data-field="SF_SF_UNIT" caption="Birim" :allow-editing="false"></DxColumn>
        <DxColumn :width="100" cellTemplate="cariKartTemplate"></DxColumn>

        <template #cariKartTemplate="{ data }">
          <div class="row">
            <vs-button
              style="
                padding: 0.15rem 2rem !important;
                padding-left: 0px !important;
                background-color: #6c7b8b !important;
                width: 40px;
              "
            >
              <vx-tooltip text="Yazdır" style="text-align: center; margin: auto">
                <vs-avatar
                  style="height: 100%"
                  icon-pack="feather"
                  icon="icon-printer"
                  @click="yazdirClick(data)"
                />
              </vx-tooltip>
            </vs-button>

            <vs-button
              style="
                margin-left: 1px;
                padding: 0.15rem 2rem !important;
                padding-left: 0px !important;
                background-color: #6c7b8b !important;
                width: 40px;
              "
            >
              <vx-tooltip text="Tekrar Üret & Yazdır" style="text-align: center; margin: auto">
                <vs-avatar
                  style="height: 100%"
                  icon-pack="feather"
                  icon="icon-box"
                  @click="TekrarUretYazdirClick(data)"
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

    <vs-popup class="holamundo" title="Stok Kartı Seçim Ekranı" :active.sync="popupAdd">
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
  DxItem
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

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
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
    DxAsyncRule
  },
  data() {
    return {
      gridHeight: 400,
      kriterShowErrors: false,
      kriterInvalidFields: [],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      STOK20E: {
        EVRAKNO: "",
        AMBCODE: "",
        IMALATAMBCODE: ""
      },
      AMBCODEler: null,
      IMALATAMBCODEler: null,
      STOK20T: [
        {
          ID: "",
          KOD: "",
          KOD2: "",
          AD: "",
          SF_MIKTAR: 0,
          SF_SF_UNIT: "",
          MUSTERIKODU_AD: "",
          SIPARTNO: "",
          SIPARISNO: ""
        }
      ],
      popupAdd: false,
      kriterler1: {},
      oncekievrakno: "",
      urunler: [],
      selected: "",
      kriterler: {
        barkod: "",
        kodAdSource: {}
      },
      options: [],
      languages: lang,
      secilenUrun: null,
      selectedItemKeys: [],
      selectionChanged: data => {
        this.selectedItemKeys = data.selectedRowKeys;
      },
      deleteRecords: () => {
        this.selectedItemKeys.forEach(key => {
          this.dataSource.store().remove(key);
        });
        this.selectedItemKeys = [];
        this.dataSource.reload();
        this.$nextTick(() => this.updateGridHeight());
      }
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
    hasDepoKriter(value) {
      return value != null && value !== "";
    },
    clearKriter(field) {
      if (field === "AMBCODE") {
        this.STOK20E.AMBCODE = "";
        return;
      }
      if (field === "IMALATAMBCODE") {
        this.STOK20E.IMALATAMBCODE = "";
      }
    },
    isKriterEmpty(field) {
      if (field === "AMBCODE") {
        return !this.hasDepoKriter(this.STOK20E.AMBCODE);
      }
      if (field === "IMALATAMBCODE") {
        return !this.hasDepoKriter(this.STOK20E.IMALATAMBCODE);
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
      return ["AMBCODE", "IMALATAMBCODE"];
    },
    validateKaydetKriterler() {
      this.kriterShowErrors = true;
      this.kriterInvalidFields = this.getKaydetRequiredKriterler().filter(
        (field) => this.isKriterEmpty(field)
      );
      return this.kriterInvalidFields.length === 0;
    },
    async yazdirClick(data) {
      yazdir(data);
    },

    async TekrarUretYazdirClick(data) {
      this.dataSource
        .store()
        .insert({
          KOD: data.data.KOD,
          KOD2: data.data.KOD2,
          AD: data.data.AD,
          SF_MIKTAR: data.data.SF_MIKTAR,
          SF_SF_UNIT: data.data.SF_SF_UNIT,
          MUSTERIKODU_AD: data.data.MUSTERIKODU_AD,
          SIPARTNO: data.data.SIPARTNO,
          SIPARISNO: data.data.SIPARISNO
        })
        .then(() => {
          this.dataSource.reload();
          this.$nextTick(() => this.updateGridHeight());
        });
      await this.kaydet();
      yazdir(data);
    },
    async getAMBCODE(x) {
      if (this.AMBCODEler == null) {
        this.kriterler1 = {
          queryKey: "STOK20AMBCODEGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.AMBCODEler = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.STOK20E.AMBCODE = this.AMBCODEler.filter(s => s.KOD == x)[0].KOD;
      }
    },
    async getIMALATAMBCODE(x) {
      if (this.IMALATAMBCODEler == null) {
        this.kriterler1 = {
          queryKey: "STOK20IMALATAMBCODEGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.IMALATAMBCODEler = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.STOK20E.IMALATAMBCODE = this.IMALATAMBCODEler.filter(
          s => s.KOD == x
        )[0].KOD;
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
    async yeniUretim() {
      this.EkranTemizle();
      this.$vs.loading();
      var request15 = {
        FunctionName: "YeniEvrakOlustur",
        MacroName: "D7KSUP010",
        JsonParams: "STOK20"
      };
      var response0 = await this.$http.post(
        "Com/MacroRunnerWithAuth",
        request15
      );
      var responseM = JSON.parse(response0.data.data);
      this.$vs.loading.close();
      if (responseM.result == true) {
        this.STOK20E.EVRAKNO = responseM.data;
        this.EvrakYukle(this.STOK20E.EVRAKNO, "");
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
        if (this.isKriterEmpty("AMBCODE")) {
          notify("Ürün deposu seçiniz!", "error", 2222);
        } else if (this.isKriterEmpty("IMALATAMBCODE")) {
          notify("İmalat deposu seçiniz!", "error", 2222);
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
          SF_MIKTAR: or.SF_MIKTAR,
          SF_SF_UNIT: or.SF_SF_UNIT,
          SIPARTNO: or.SIPARTNO
        };
        req.push(reqItem);
      });

      var jsonmodel = {
        EVRAKNO: this.STOK20E.EVRAKNO,
        AMBCODE: this.STOK20E.AMBCODE,
        IMALATAMBCODE: this.STOK20E.IMALATAMBCODE,
        data: req
      };
      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "YeniUretimFisiOlustur",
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
        this.EvrakYukle(this.STOK20E.EVRAKNO, "");
      }
    },
    async EvrakSil(deger) {
      this.oncekievrakno = this.STOK20E.EVRAKNO;
      var kriterler2 = {
        ModulName: "STOK20",
        DocNo: this.STOK20E.EVRAKNO
      };

      var request = {
        FunctionName: "EvrakSil",
        MacroName: "D7KSUP010",
        JsonParams: JSON.stringify(kriterler2)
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
          accept: null
        });
      } else {
        this.EkranTemizle();
      }
    },
    async EkranTemizle() {
      this.STOK20E.EVRAKNO = "";
      this.STOK20E.AMBCODE = "";
      this.STOK20E.IMALATAMBCODE = "";
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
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
      var evrakno = this.STOK20E.EVRAKNO;
      if (this.STOK20E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.EvrakYukle(evrakno, "bironceki");
    },
    async BirSonrakiEvrakaGit() {
      var evrakno = this.STOK20E.EVRAKNO;
      if (this.STOK20E.EVRAKNO == "") {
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
          metin1: "STOK20E",
          queryKey: "SonEvrakNoGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.STOK20E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "ilkevrak") {
        this.kriterler1 = {
          metin1: "STOK20E",
          queryKey: "IlkEvrakNoGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.STOK20E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "bironceki") {
        this.kriterler1 = {
          metin1: "STOK20E WHERE",
          metin2: evrakno,
          queryKey: "BirOncekiEvrakNoGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.STOK20E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "birsonraki") {
        this.kriterler1 = {
          metin1: "STOK20E WHERE",
          metin2: evrakno,
          queryKey: "BirSonrakiEvrakNoGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.STOK20E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "") {
        this.STOK20E.EVRAKNO = ("          " + evrakno).substr(-10);
      }

      if (evrakno != "" && this.STOK20E.EVRAKNO == "") {
        this.STOK20E.EVRAKNO = evrakno;
      }

      if (this.STOK20E.EVRAKNO != "") {
        this.kriterler1 = {
          metin1: this.STOK20E.EVRAKNO,
          queryKey: "Stok20eEvrakBilgileriniGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        var degerE = JSON.parse(response.data.data.dataJson);
        this.getAMBCODE(degerE[0].AMBCODE !== "" ? degerE[0].AMBCODE : null);
        this.getIMALATAMBCODE(
          degerE[0].IMALATAMBCODE !== "" ? degerE[0].IMALATAMBCODE : null
        );

        this.kriterler1 = {
          metin1: this.STOK20E.EVRAKNO,
          queryKey: "Stok20tEvrakBilgileriniGetir"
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
      this.$nextTick(() => this.updateGridHeight());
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
          MUSTERIKODU_AD: "",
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
    this.getIMALATAMBCODE();
    var self = this;

    emitter.on("EvragiYukleSTOK20", function(evrakno) {
      self.EvrakYukle(evrakno, "");
    });

    emitter.on("EvragaEkleSTOK20", function(satirdata) {
      const data = satirdata;

      data.forEach(or => {
        self.dataSource
          .store()
          .insert({
            KOD: or.KOD,
            KOD2: or.KOD2,
            AD: or.AD,
            SF_MIKTAR: or.SF_MIKTAR,
            SF_SF_UNIT: or.SF_SF_UNIT,
            MUSTERIKODU_AD: or.MUSTERIKODU_AD,
            SIPARTNO: or.ARTNO,
            SIPARISNO: or.ARTNO !== "" ? or.ARTNO.substr(1, 10) : ""
          })
            .then(() => {
              self.dataSource.reload();
              self.$nextTick(() => self.updateGridHeight());
            });
      });
    });
  }
};

function yazdir(data) {
  var printContent = ` <div style="border: 2px solid black;width:200px;height:100px;"
               "> ${data.data.KOD} </div>`;

  var disp_setting =
    "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=200, height=100";
  var myWindow = window.open("", "", disp_setting);
  myWindow.document.open();
  myWindow.document.write(printContent);
  myWindow.document.close();
  myWindow.focus();
  setTimeout(function() {
    myWindow.print();
    myWindow.close();
  }, 500);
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

.dropdown {
  position: relative;
  display: inline-block;
}

.dropdown-content {
  display: none;
  position: absolute;
  z-index: 1;
}

.dropdown-content a {
  text-decoration: none;
  display: block;
}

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

<style>
#uretim-fisi-girisi-page {
  --kriter-field-height: 36px;
}

#uretim-fisi-girisi-page .uretim-fisi-form-col {
  min-width: 0;
}

#uretim-fisi-girisi-page .uretim-fisi-kriter-field {
  min-width: 0;
}

#uretim-fisi-girisi-page .uretim-fisi-kriter-row {
  margin-left: -4px;
  margin-right: -4px;
  margin-bottom: 0;
}

#uretim-fisi-girisi-page .uretim-fisi-kriter-row > .vx-col {
  padding-left: 4px;
  padding-right: 4px;
}

#uretim-fisi-girisi-page .uretim-fisi-grid-caption {
  margin-bottom: 4px;
}

#uretim-fisi-girisi-page .uretim-fisi-grid-wrap {
  width: 100%;
  max-width: 100%;
  min-width: 0;
}

#uretim-fisi-girisi-page .uretim-fisi-grid-wrap .dx-datagrid {
  width: 100% !important;
  max-width: 100%;
}

#uretim-fisi-girisi-page .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  padding: 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

#uretim-fisi-girisi-page .kriter-label-error {
  color: #ea5455 !important;
}

#uretim-fisi-girisi-page .kriter-input-wrap {
  position: relative;
  min-height: var(--kriter-field-height);
}

#uretim-fisi-girisi-page .kriter-input-wrap--readonly .vs-con-input,
#uretim-fisi-girisi-page .kriter-input-wrap--readonly .vs-con-input-label {
  width: 100%;
  margin-bottom: 0 !important;
}

#uretim-fisi-girisi-page .kriter-input-wrap--readonly .vs-input--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  line-height: var(--kriter-field-height) !important;
  font-size: 14px !important;
  border-radius: 4px;
  box-sizing: border-box;
}

#uretim-fisi-girisi-page .kriter-input-wrap .vs-con-input,
#uretim-fisi-girisi-page .kriter-input-wrap .vs-con-input-label,
#uretim-fisi-girisi-page .vs-con-input.kriter-input,
#uretim-fisi-girisi-page .vs-con-input-label.kriter-input {
  width: 100%;
  margin-bottom: 0 !important;
}

#uretim-fisi-girisi-page .kriter-input-wrap .kriter-input .vs-input--input,
#uretim-fisi-girisi-page .vs-input.kriter-input .vs-input--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  padding-left: 9px !important;
  padding-right: 9px !important;
  line-height: var(--kriter-field-height) !important;
  font-size: 14px !important;
  border-radius: 4px;
  box-sizing: border-box;
}

#uretim-fisi-girisi-page .kriter-select-wrap .con-select {
  width: 100%;
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
  margin-bottom: 0 !important;
}

#uretim-fisi-girisi-page .kriter-select-wrap .vs-select {
  width: 100%;
}

#uretim-fisi-girisi-page .kriter-select-wrap .vs-select--input,
#uretim-fisi-girisi-page .kriter-select-wrap input.vs-select--input {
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

#uretim-fisi-girisi-page .kriter-input-wrap .kriter-clear-btn {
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

#uretim-fisi-girisi-page .kriter-input-wrap.kriter-select-wrap .kriter-clear-btn {
  right: 28px;
}

#uretim-fisi-girisi-page .kriter-input-wrap .kriter-clear-btn:hover {
  color: #ea5455;
}
</style>

<style>
#uretim-fisi-girisi-page {
  --kriter-field-height: 36px;
}

#uretim-fisi-girisi-page .uretim-fisi-form-col {
  min-width: 0;
}

#uretim-fisi-girisi-page .uretim-fisi-kriter-field {
  min-width: 0;
}

#uretim-fisi-girisi-page .uretim-fisi-kriter-row {
  margin-left: -4px;
  margin-right: -4px;
  margin-bottom: 0;
}

#uretim-fisi-girisi-page .uretim-fisi-kriter-row > .vx-col {
  padding-left: 4px;
  padding-right: 4px;
}

#uretim-fisi-girisi-page .uretim-fisi-grid-caption {
  margin-bottom: 4px;
}

#uretim-fisi-girisi-page .uretim-fisi-grid-wrap {
  width: 100%;
  max-width: 100%;
  min-width: 0;
}

#uretim-fisi-girisi-page .uretim-fisi-grid-wrap .dx-datagrid {
  width: 100% !important;
  max-width: 100%;
}

#uretim-fisi-girisi-page .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  padding: 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

#uretim-fisi-girisi-page .kriter-label-error {
  color: #ea5455 !important;
}

#uretim-fisi-girisi-page .kriter-input-wrap {
  position: relative;
  min-height: var(--kriter-field-height);
}

#uretim-fisi-girisi-page .kriter-input-wrap--readonly .vs-con-input,
#uretim-fisi-girisi-page .kriter-input-wrap--readonly .vs-con-input-label {
  width: 100%;
  margin-bottom: 0 !important;
}

#uretim-fisi-girisi-page .kriter-input-wrap--readonly .vs-input--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  line-height: var(--kriter-field-height) !important;
  font-size: 14px !important;
  border-radius: 4px;
  box-sizing: border-box;
}

#uretim-fisi-girisi-page .kriter-input-wrap .vs-con-input,
#uretim-fisi-girisi-page .kriter-input-wrap .vs-con-input-label,
#uretim-fisi-girisi-page .vs-con-input.kriter-input,
#uretim-fisi-girisi-page .vs-con-input-label.kriter-input {
  width: 100%;
  margin-bottom: 0 !important;
}

#uretim-fisi-girisi-page .kriter-input-wrap .kriter-input .vs-input--input,
#uretim-fisi-girisi-page .vs-input.kriter-input .vs-input--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  padding-left: 9px !important;
  padding-right: 9px !important;
  line-height: var(--kriter-field-height) !important;
  font-size: 14px !important;
  border-radius: 4px;
  box-sizing: border-box;
}

#uretim-fisi-girisi-page .kriter-select-wrap .con-select {
  width: 100%;
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
  margin-bottom: 0 !important;
}

#uretim-fisi-girisi-page .kriter-select-wrap .vs-select {
  width: 100%;
}

#uretim-fisi-girisi-page .kriter-select-wrap .vs-select--input,
#uretim-fisi-girisi-page .kriter-select-wrap input.vs-select--input {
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

#uretim-fisi-girisi-page .kriter-input-wrap .kriter-clear-btn {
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

#uretim-fisi-girisi-page .kriter-input-wrap.kriter-select-wrap .kriter-clear-btn {
  right: 28px;
}

#uretim-fisi-girisi-page .kriter-input-wrap .kriter-clear-btn:hover {
  color: #ea5455;
}
</style>




