<template>
  <div id="kalite-kontrol-plani-page">
    <div class="vx-row">
      <div class="vx-col w-full lg:w-3/12 mt-5">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-3/12">
            <div class="vx-row">
              <div class="vx-col w-full sm:w-6/12" style="padding-left: 3px; padding-right: 3px">
                <vs-button color="orange" icon="icon-chevrons-left" icon-pack="feather" class="w-full"
                  @click="ilkEvrakaGit"></vs-button>
              </div>
              <div class="vx-col w-full lg:w-6/12" style="padding-left: 3px; padding-right: 3px">
                <vs-button color="orange" icon="icon-chevrons-right" icon-pack="feather" class="w-full"
                  @click="sonEvrakaGit"></vs-button>
              </div>
            </div>
            <div class="vx-row" style="margin-top: 5px !important">
              <div class="vx-col w-full lg:w-6/12" style="padding-left: 3px; padding-right: 3px">
                <vs-button color="#ff7c00" icon="icon-chevron-left" icon-pack="feather" class="w-full"
                  @click="birOncekiEvrakaGit"></vs-button>
              </div>
              <div class="vx-col w-full lg:w-6/12" style="padding-left: 3px; padding-right: 3px">
                <vs-button color="#ff7c00" icon="icon-chevron-right" icon-pack="feather" class="w-full"
                  @click="birSonrakiEvrakaGit"></vs-button>
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-9/12">
            <div class="vx-row">
              <div class="vx-col w-full lg:w-3/12">
                <vs-button color="success" class="w-full" size="small" style="height: 83px; padding:3px"
                  @click="ekranTemizle()">
                  <feather-icon icon="PlusCircleIcon"></feather-icon>
                  <br />Yeni Evrak
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-3/12">
                <vs-button color="warning" class="w-full" size="small" style="height: 83px; padding:3px"
                  @click="addProduct()">
                  <feather-icon icon="PlusIcon"></feather-icon>
                  <br />Satır Ekle
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-3/12">
                <vs-button color="danger" class="w-full" size="small" style="height: 83px; padding:3px"
                  @click="talepOlustur()">
                  <feather-icon icon="SaveIcon"></feather-icon>
                  <br />Kaydet
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-3/12">
                <vs-button color="success" class="w-full" size="small" style="height: 83px; padding:3px"
                  @click="popupAc('KALİTE PARAMETRELERİ', 'GECOUST', 'QVALSC', parametreler)">
                  <feather-icon icon="PlusIcon"></feather-icon>
                  <br />Parametre Ekle
                </vs-button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="vx-col w-full lg:w-8/12 kk-plani-form-col">
        <div class="vx-row kk-plani-kriter-row">
          <div class="vx-col w-full lg:w-3/12 kk-plani-kriter-field">
            <evraklari-Ac :evrakNo="QVAL10E.EVRAKNO" :module="'QVAL10E'"></evraklari-Ac>
          </div>

          <div class="vx-col w-full lg:w-9/12 kk-plani-kriter-field">
            <label class="kriter-label">Açıklama</label>
            <div class="kriter-input-wrap">
              <vs-input
                v-model="QVAL10E.NOTES"
                label
                class="w-full kriter-input"
                autocomplete="nope"
              />
              <button
                v-if="hasTextKriter(QVAL10E.NOTES)"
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
        <div class="vx-row kk-plani-kriter-row mt-2">
          <div class="vx-col w-full lg:w-5/12 kk-plani-kriter-field">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('KRITERVALUE_2') }"
              >Müşteri</label
            >
            <div class="kriter-input-wrap kriter-v-select-wrap">
              <v-select
                class="w-full kriter-v-select"
                :filterable="false"
                :clearable="true"
                :options="musteriler"
                v-model="QVAL10E.KRITERVALUE_2"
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
          <div class="vx-col w-full lg:w-2/12 kk-plani-kriter-field">
            <label class="kriter-label kriter-label--spacer">&nbsp;</label>
            <vs-switch v-model="urunOrCins" class="w-full kk-plani-switch">
              <span slot="on">Ürün Seçimi</span>
              <span slot="off">Ürün Cinsi</span>
            </vs-switch>
          </div>
          <div class="vx-col w-full lg:w-5/12 kk-plani-kriter-field" v-if="urunOrCins == true">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('secilenUrun') }"
              >Ürün Seç</label
            >
            <div class="kriter-input-wrap kriter-v-select-wrap">
              <v-select
                class="w-full kriter-v-select"
                :filterable="false"
                :clearable="true"
                :options="urunler"
                v-model="secilenUrun"
                :getOptionLabel="(urunler) => urunler.AD"
                @search="urunonSearch"
              >
                <template slot="no-options">Ürün ara..</template>
                <template slot="option" slot-scope="option">
                  <div class="d-center">
                    <b>{{ option["KOD"] }}</b>
                    - {{ option["AD"] }}
                  </div>
                </template>
                <template slot="selected-option" slot-scope="option">
                  <div class="selected d-center">
                    {{ option["KOD"] + " - " + option["AD"] }}
                  </div>
                </template>
              </v-select>
            </div>
          </div>
          <div class="vx-col w-full lg:w-5/12 kk-plani-kriter-field" v-if="urunOrCins == false">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('secilenGrup') }"
              >Ürün Cinsi</label
            >
            <div class="kriter-input-wrap kriter-select-wrap">
              <vs-select
                :options="grup3ler"
                class="w-full kriter-select"
                v-model="secilenGrup"
                width="100%"
              >
                <vs-select-item
                  :key="index"
                  :value="item.KOD"
                  :text="item.KOD + ' - ' + item.AD"
                  v-for="(item, index) in grup3ler"
                />
              </vs-select>
              <button
                v-if="hasDepoKriter(secilenGrup)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('secilenGrup')"
              >
                ×
              </button>
            </div>
          </div>
        </div>
      </div>
      <div class="vx-col w-full lg:w-1/12 mt-6">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-3/12"></div>
          <div class="vx-col w-full lg:w-9/12">
            <vs-button :disabled="QVAL10E.EVRAKNO == ''" color="danger" class="w-full" size="small"
              style="height: 83px; padding:3px" @click="evrakSil()">
              <feather-icon icon="TrashIcon"></feather-icon>
              <br />Sil
            </vs-button>
          </div>
        </div>
      </div>
    </div>

    <div class="vx-row mt-2">
      <div class="vx-col w-full">
        <div ref="gridWrapper" class="w-full">
        <DxDataGrid
          :data-source="dataSource"
          :height="gridHeight"
          :show-row-lines="true"
          :show-borders="true"
          :column-auto-width="true"
          :word-wrap-enabled="false"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :remote-operations="false"
          :columns="columns"
          @context-menu-preparing="onContextMenuPreparing"
        >
          <DxStateStoring
            :enabled="true"
            type="custom"
            storage-key="kalite-kontrol-plani-grid"
            :customSave="saveLayout"
          />
          <DxPager :show-page-size-selector="true" :allowed-page-sizes="pageSizes" :show-info="true" />
          <DxExport :enabled="false" :allow-export-selected-data="true" />
          <DxPaging :enabled="true" />
          <DxColumnFixing :enabled="false" />
          <DxColumnChooser :enabled="false" />
          <DxHeaderFilter :visible="false" />
          <DxFilterRow :visible="false" />
          <DxFilterPanel :visible="false" />
          <DxEditing :allow-updating="true" :allow-adding="false" mode="cell" :allow-deleting="false"
            :use-icons="true" />
          <DxGroupPanel :visible="false" />
          <DxGrouping :auto-expand-all="false" />
          <template #kodTemplate="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-select class="w-full" autocomplete v-model="data.data.VARCODE">
                  <vs-select-item :key="index" :value="item.KOD" :text="item.AD + ' - ' + item.KOD"
                    v-for="(item, index) in parametreler" />
                </vs-select>
              </div>
            </div>
          </template>

          <template #typeTemplate="{ data }">
            <div class="vx-row w-full" style="padding: 0px; margin: 0px">
              <div class="w-full" style="padding: 0px; margin: 0px">
                <vs-select style="padding: 0px; margin: 0px" autocomplete class="w-full" v-model="data.data.VARTYPE">
                  <vs-select-item :key="index" :value="item.KOD" :text="item.KOD + ' - ' + item.AD"
                    v-for="(item, index) in satirTipi" />
                </vs-select>
              </div>
            </div>
          </template>
          <template #grupKoduTemplate="{ data }">
            <div class="vx-row w-full" style="padding: 0px; margin: 0px">
              <div class="w-full" style="padding: 0px; margin: 0px">
                <vs-select class="w-full" autocomplete v-model="data.data.VERIFIKASYONTEXT3">
                  <vs-select-item :key="index" :value="item.KOD" :text="item.KOD"
                    v-for="(item, index) in grupKodlari" />
                </vs-select>
              </div>
            </div>
          </template>

          <template #duzenleSatir="{ data }">
            <div class="vx-row" style="margin: auto; width: 120px; float: left">
              <vx-tooltip text="iptal" style="margin-left: 5px; margin-right: 5px">
                <vs-button radius size="small" alignment="cener" color="danger" @click="satirSil(data.data)"
                  type="filled" icon-pack="feather" icon="icon-trash"></vs-button>
              </vx-tooltip>
            </div>
          </template>
        </DxDataGrid>
        </div>
      </div>
    </div>
    <vs-popup class="holamundo" title="Ürün Ekle" height="auto" :active.sync="addPopup">
      <div class="vx-row" style="height:300px">
        <div class="vx-col w-full"></div>
      </div>
      <div class="vx-row">
        <div class="vx-col sm:w-1/2 w-full"></div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button class="w-full" color="danger" type="border" @click="addProductSend()">Ekle</vs-button>
        </div>
      </div>
    </vs-popup>

    <grup-popup class="holamundo" :title="aktifPopupBaslik" :tabloAdi="aktifPopupTablo" :kosul="aktifPopupEvrakNo"
      :veriler="aktifPopupVeriler" :active.sync="aktifPopupAc" @veridegisimiemit="veridegisimi" />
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
  DxStateStoring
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
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";
var emitter = require("tiny-emitter/instance");
import vSelect from "vue-select";
import contextMenu from "../ui-elements/MixingMenu";
import evraklariAc from "../cusomview/customSelect/EvraklariAc.vue";
import GrupPopup from "../grupPopup.vue"; //gruplar için ekleniyor.
export default {
  props: ["url", "comp"],
  mixins: [contextMenu],
  components: {
    GrupPopup,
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
    evraklariAc
  },
  data() {
    return {
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
      bugun: {
        year: new Date().getFullYear(),
        month: new Date().getMonth(),
        day: new Date().getDay()
      },
      pageSizes: [50, 100, 200, 500],
      gridHeight: 400,
      kriterShowErrors: false,
      kriterInvalidFields: [],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      grup3ler: null,
      aktifPopupBaslik: "",
      aktifPopupTablo: "",
      aktifPopupEvrakNo: "",
      aktifPopupVeriler: [],
      aktifPopupAc: false,
      parametreler: [],
      codeKriterler: [],
      urunler: [],
      musteriler: [],
      grupKodlari: [],
      satirTipi: [
        {
          KOD: "N",
          AD: "Sayısal"
        },
        {
          KOD: "T",
          AD: "Metin"
        },
        {
          KOD: "D",
          AD: "Tarih"
        }
      ],
      secilenUrun: null,
      secilenGrup: null,
      addPopup: false,
      //
      urunOrCins: true, // ürün mü yoksa ürün cinsi mi seçilecek ?
      QVAL10E: {
        EVRAKNO: "",
        NOTES: "",
        AP10: "1",
        KRITERCODE_1: "SKOD",
        KRITERVALUE_1: "",
        KRITERCODE_2: "CKOD",
        KRITERVALUE_2: ""
      },

      QVAL10T: {
        VARCODE: "",
        VARTYPE: "",
        VARLEN: 0,
        VARSIG: 0,
        VARASPNAME: "",
        VERIFIKASYONTEXT1: "",
        VERIFIKASYONTEXT2: "",
        VERIFIKASYONTEXT3: ""
      },
      oncekievrakno: "",
      columns: [
        {
          dataField: "ID",
          caption: "ID",
          visible: false
        },
        {
          dataField: "VARCODE",
          caption: "Parametre Kodu",
          alignment: "left",
          cellTemplate: "kodTemplate",
          allowEditing: false,
          width: 200
        },
        {
          dataField: "VARTYPE",
          caption: "Tip",
          allowEditing: false,
          cellTemplate: "typeTemplate",
          width: 130
        },
        {
          dataField: "VARLEN",
          caption: "Alan Uzunluk",
          format: "#,##0.###",
          alignment: "right",
          dataType: "number",
          allowEditing: true,
          width: 120
        },
        {
          dataField: "VARSIG",
          caption: "Alan Ondalık Sayısı",
          format: "#,##0.###",
          alignment: "right",
          dataType: "number",
          allowEditing: true,
          width: 160
        },
        {
          dataField: "VARASPNAME",
          caption: "Özel Açıklama",
          alignment: "left",
          allowEditing: true
        },
        {
          dataField: "VERIFIKASYONTEXT1",
          caption: "Min Değer",
          alignment: "left",
          allowEditing: true,
          width: 160
        },
        {
          dataField: "VERIFIKASYONTEXT2",
          caption: "Max Değer",
          alignment: "right",
          allowEditing: true,
          width: 160
        },
        {
          dataField: "VERIFIKASYONTEXT3",
          caption: "Grup Kodu Seçimi",
          cellTemplate: "grupKoduTemplate",
          alignment: "right",
          allowEditing: false,
          width: 160
        },
        {
          caption: "İşlemler",
          alignment: "left",
          allowEditing: false,
          cellTemplate: "duzenleSatir",
          width: 160
        }
      ]
    };
  },
  created() {
    this.initTable();
    this.grupKodlariGetir();
    this.parametreGetir();
    this.getGrupkod3(null);
    var self = this;
    emitter.on("EvragiYukleQVAL10E", function (evrakno) {
      self.evrakYukle(evrakno, "");
    });
  },
  watch: {
    urunOrCins(newValue, oldValue) {
      if (newValue == true) {
        this.QVAL10E.KRITERCODE_1 = "SKOD";
        this.QVAL10E.KRITERVALUE_1 = "";
        this.secilenGrup = null;
      } else {
        this.QVAL10E.KRITERCODE_1 = "SGK3";
        this.QVAL10E.KRITERVALUE_1 = "";
        this.secilenUrun = null;
      }
    }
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
    hasMusteriKriter(value) {
      return (
        value != null &&
        value !== "" &&
        value.KOD &&
        String(value.KOD).trim() !== ""
      );
    },
    hasUrunKriter(value) {
      return value != null && value !== "" && value.KOD;
    },
    clearKriter(field) {
      if (field === "NOTES") {
        this.QVAL10E.NOTES = "";
        return;
      }
      if (field === "KRITERVALUE_2") {
        this.QVAL10E.KRITERVALUE_2 = null;
        return;
      }
      if (field === "secilenUrun") {
        this.secilenUrun = null;
        return;
      }
      if (field === "secilenGrup") {
        this.inputTemizle();
      }
    },
    isKriterEmpty(field) {
      if (field === "KRITERVALUE_2") {
        return !this.hasMusteriKriter(this.QVAL10E.KRITERVALUE_2);
      }
      if (field === "secilenUrun") {
        return !this.hasUrunKriter(this.secilenUrun);
      }
      if (field === "secilenGrup") {
        return !this.hasDepoKriter(this.secilenGrup);
      }
      return false;
    },
    isKriterLabelError(field) {
      if (!this.kriterShowErrors || !this.kriterInvalidFields.includes(field)) {
        return false;
      }
      return this.isKriterEmpty(field);
    },
    validateKaydetKriterler() {
      this.kriterShowErrors = true;
      const musteriOk = this.hasMusteriKriter(this.QVAL10E.KRITERVALUE_2);
      const urunOk = this.urunOrCins && this.hasUrunKriter(this.secilenUrun);
      const grupOk = !this.urunOrCins && this.hasDepoKriter(this.secilenGrup);

      if (musteriOk || urunOk || grupOk) {
        this.kriterInvalidFields = [];
        return true;
      }

      this.kriterInvalidFields = this.urunOrCins
        ? ["KRITERVALUE_2", "secilenUrun"]
        : ["KRITERVALUE_2", "secilenGrup"];
      return false;
    },
    updateModel() {
      this.QVAL10E.KRITERVALUE_1 = this.QVAL10E.KRITERVALUE_1.KOD; // Yalnızca model verisini döndür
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
      } catch (error) { }
    },
    async saveLayout(state) {
      state.columns.forEach(element => {
        var column_custom_ref = this.columns.filter(
          x => x.dataField == element.dataField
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
            s => s.dataField == this.columns[i].dataField
          );

          if (satir != null) {
            satir[0].allowEditing = this.columns[i].allowEditing;
          }
        }
        if (this.columns[i].cssClass != undefined) {
          var satircss = state.columns.filter(
            s => s.dataField == this.columns[i].dataField
          );

          if (satircss != null) {
            satircss[0].cssClass = this.columns[i].cssClass;
          }
        }
        if (this.columns[i].alignment != undefined) {
          var satiraling = state.columns.filter(
            s => s.dataField == this.columns[i].dataField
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
        settingText: JSON.stringify(state.columns)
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
      var evrakno = this.QVAL10E.EVRAKNO;
      if (this.QVAL10E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.evrakYukle(evrakno, "bironceki");
    },
    async birSonrakiEvrakaGit() {
      var evrakno = this.QVAL10E.EVRAKNO;
      if (this.QVAL10E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.evrakYukle(evrakno, "birsonraki");
    },
    async evrakYukle(evrakno, islem) {
      this.ekranTemizle();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      if (islem == "sonevrak") {
        this.kriterler1 = {
          metin1: "QVAL10E",
          queryKey: "SonEvrakNoGetir" /* son evrak için */
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.QVAL10E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "ilkevrak") {
        this.kriterler1 = {
          metin1: "QVAL10E",
          queryKey: "IlkEvrakNoGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.QVAL10E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "bironceki") {
        this.kriterler1 = {
          metin1: "QVAL10E WHERE",
          metin2: evrakno,
          queryKey: "BirOncekiEvrakNoGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.QVAL10E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "birsonraki") {
        this.kriterler1 = {
          metin1: "QVAL10E WHERE",
          metin2: evrakno,
          queryKey: "BirSonrakiEvrakNoGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.QVAL10E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "") {
        this.QVAL10E.EVRAKNO = ("          " + evrakno).substr(-10);
      }

      if (evrakno != "" && this.QVAL10E.EVRAKNO == "") {
        this.QVAL10E.EVRAKNO = evrakno;
      }

      if (this.QVAL10E.EVRAKNO != "") {
        this.kriterler1 = {
          metin1: this.QVAL10E.EVRAKNO,
          queryKey: "QVAL10EEvrakGetir"
        };

        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then(async response => {
            this.$vs.loading.close();
            if (response.status == 200) {
              var evrak = JSON.parse(response.data.data.dataJson);
              evrak = evrak[0];

              this.QVAL10E.NOTES = evrak.NOTES;
              this.QVAL10E.AP10 = evrak.AP10;

              this.QVAL10E.KRITERTYPE = evrak.KRITERTYPE;


              if (evrak.KRITERTYPE == "URUN") {
                this.urunOrCins = true;
                if (evrak.KRITERVALUE_1 !== "") {
                  this.secilenUrun = {
                    KOD: evrak.KRITERVALUE_1,
                    AD: evrak.KRITERVALUE_1_AD
                  };
                  
                }
              }
              else {
                this.urunOrCins = false;
                this.getGrupkod3(evrak.KRITERVALUE_1);
              };




              this.QVAL10E.KRITERCODE_1 = evrak.KRITERCODE_1;
              this.QVAL10E.KRITERCODE_2 = evrak.KRITERCODE_2;

              var model = {
                KOD: evrak.KRITERVALUE_2,
                AD: evrak.CARIAD
              };

              this.musteriler = [];

              if (evrak.KRITERVALUE_2 !== "") {
                this.musteriler.push(model);
              }

              this.QVAL10E.KRITERVALUE_2 = model;
              this.QVAL10E.EVRAKNO = evrak.EVRAKNO;

              var kriterler1 = {
                metin1: evrak.EVRAKNO,
                queryKey: "QVAL10TSatirlariGetir"
              };
              await this.$http
                .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
                .then(resX => {
                  var degerT = JSON.parse(resX.data.data.dataJson);

                  degerT.forEach(or => {
                    this.dataSource
                      .store()
                      .insert(or)
                      .then(() => {
                        this.dataSource.reload();
                        this.$nextTick(() => this.updateGridHeight());
                      });
                  });
                })
                .catch(er => {
                  this.$vs.loading.close();
                  this.$vs.notify({
                    title: "Hata",
                    text: er.response.data.Message,
                    color: "red",
                    position: "top-center"
                  });
                });
            }
          })
          .catch(error => {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text: error.response.data.Message,
              color: "red",
              position: "top-center"
            });
          });
      }
      yaziciServisi.evrakSec(this.QVAL10E.EVRAKNO, this.comp.key, this.$http);
    },
    // Yeni Evrak
    async ekranTemizle() {

      this.secilenUrun = null;
      this.secilenGrup = null;
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
      this.QVAL10E.EVRAKNO = "";
      this.QVAL10E.NOTES = "";
      this.QVAL10E.AP10 = "1";
      this.QVAL10E.KRITERCODE_1 = "SKOD";
      this.QVAL10E.KRITERVALUE_1 = "";
      this.QVAL10E.KRITERCODE_2 = "CKOD";
      this.QVAL10E.KRITERVALUE_2 = "";
      this.urunOrCins = true;
      this.kriterShowErrors = false;
      this.kriterInvalidFields = [];
      this.$nextTick(() => this.updateGridHeight());
    },
    async inputTemizle() {
      this.QVAL10E.KRITERVALUE_1 = "";
      this.secilenGrup = null;
    },
    // satır ekle

    async addProduct() {
      this.dataSource
        .store()
        .insert({
          VARCODE: "",
          VARTYPE: "",
          VARLEN: "",
          VARSIG: "",
          VARASPNAME: "",
          VERIFIKASYONTEXT1: "",
          VERIFIKASYONTEXT2: "",
          VERIFIKASYONTEXT3: ""
        })
        .then(() => {
          this.dataSource.reload();
          this.$nextTick(() => this.updateGridHeight());
        });
      //  this.secilenUrun = null;
      //  this.addPopup = true;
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
            ModulName: "QVAL10",
            DocNo: this.QVAL10E.EVRAKNO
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
    //Satır Sil
    async satirSil(data) {
      var satir = data;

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
            text: "Silme İşlemi Başarılı"
          });
          this.$vs.loading.close();
          this.dataSource.store().remove(satir.ID);
          this.dataSource.reload();
          this.$nextTick(() => this.updateGridHeight());
        }
      });
    },
    //Kaydet
    async talepOlustur() {
      if (!this.validateKaydetKriterler()) {
        notify("Kriterlerden bir tanesi dolu olmak zorunda!", "error", 2000);
        return;
      }

      var satirlar = this.dataSource.store()._array;
      if (satirlar.length == 0) {
        notify("Parametreler boş olamaz..!", "error", 2000);
        return;
      }
      for (var i = 0; i < satirlar.length; i++) {
        if (satirlar[i].VARCODE == "" || satirlar[i].VARCODE == null) {
          notify("Kod Boş Olamaz..!", "error", 2000);
          return;
        }
        if (satirlar[i].VARTYPE == "" || satirlar[i].VARTYPE == null) {
          notify("Tip Seçimi Boş Olamaz..!", "error", 2000);
          return;
        }
        if (satirlar[i].VARLEN == "" || satirlar[i].VARLEN == null) {
          notify("Alan Boş Olamaz..!", "error", 2000);
          return;
        }
        if (satirlar[i].VARASPNAME == "" || satirlar[i].VARASPNAME == null) {
          notify("Özel Açıklama Kısmı Boş Olamaz..!", "error", 2000);
          return;
        }
      }


      var json = {
        EVRAKNO: this.QVAL10E.EVRAKNO,
        NOTES: this.QVAL10E.NOTES,
        AP10: this.QVAL10E.AP10,
        KRITERCODE_1: this.urunOrCins == true ? "SKOD" : "SGK3",
        KRITERVALUE_1: this.urunOrCins == true ? (this.secilenUrun ? (this.secilenUrun.KOD || "") : "") : (this.secilenGrup || ""),
        KRITERCODE_2: this.QVAL10E.KRITERCODE_2,
        KRITERVALUE_2: this.QVAL10E.KRITERVALUE_2 == null ? "" : this.QVAL10E.KRITERVALUE_2.KOD,

        KRITERVALUE_2_AD: this.QVAL10E.KRITERVALUE_2 == null ? "" :this.musteriler.filter(s => s.KOD.trim() == this.QVAL10E.KRITERVALUE_2.KOD.trim())[0] !== undefined ? this.musteriler.filter(s => s.KOD.trim() == this.QVAL10E.KRITERVALUE_2.KOD.trim())[0].AD : "",
        KRITERTYPE: this.urunOrCins == true ? "URUN" : "GRUP",
        SATIRLAR: satirlar
      };


      this.$vs.loading();
      var jsonconvert = JSON.stringify(json);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "KaliteKontrolPlaniTanimlariOlustur"
      };

      try {
        await this.$http
          .post("Com/RunMacroWithAuth", request)
          .then(response => {
            if (response.status == 200) {
              if (response.data.succeeded == false) {
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "danger",
                  title: "Makro Hatası",
                  text: response.data.message,
                  acceptText: "Kapat",
                  accept: null
                });
                return;
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  color: "success",
                  title: "Başarılı",
                  text: "İşlem Başarılı"
                });
                var cevap = JSON.parse(response.data.data);
                this.ekranTemizle();
                this.evrakYukle(cevap.data);
              }
            } else {

              this.$vs.loading.close();
              this.$vs.dialog({
                color: "danger",
                title: "Api Hatası",
                text: response.data.message,
                position: "top-center"
              });
            }
          });
      } catch {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Web Hatası",
          text:
            "Web tarafın bir sorun oluştu sistem yöneticiniz ile görüşünüz.!",
          acceptText: "Kapat",
          accept: null
        });
      }
    },

    async parametreGetir() {
      this.kriterler1 = {
        queryKey: "QVALSCParametreleriGetir"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.parametreler = JSON.parse(response.data.data.dataJson);
    },
    popupAc(popupBaslik, popupTablo, popupEvrakNo, popupVeriler) {
      this.aktifPopupBaslik = popupBaslik;
      this.aktifPopupTablo = popupTablo;
      this.aktifPopupEvrakNo = popupEvrakNo;
      this.aktifPopupVeriler = JSON.parse(JSON.stringify(popupVeriler));
      this.aktifPopupAc = true;
    },
    veridegisimi(tablonunAdi, kosulu, verileri, basariDurumu) {
      if (basariDurumu == true) {
        if (kosulu == "QVALSC") {
          this.parametreler = verileri;
        }
      }
    },
    /* grup3 kodları */
    async getGrupkod3(x) {
      if (this.grup3ler == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "STKGK3",
          queryKey: "DinamikGrupDataGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.grup3ler = JSON.parse(response.data.data.dataJson);
      }

      if (x !== null) {
        var buldum = this.grup3ler.filter(s => s.KOD.trim() == x.trim())[0];
        this.secilenGrup = buldum.KOD;

      }
    },
    urunonSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        search = search.toUpperCase();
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
    async grupKodlariGetir() {
      this.kriterler1 = {
        queryKey: "KaliteGrupKodlariniGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.grupKodlari = satirlar;
        });
    }
  }
};
</script>

<style>
#kalite-kontrol-plani-page {
  --kriter-field-height: 36px;
}

#kalite-kontrol-plani-page .kk-plani-form-col {
  min-width: 0;
}

#kalite-kontrol-plani-page .kk-plani-kriter-field {
  min-width: 0;
}

#kalite-kontrol-plani-page .kk-plani-kriter-row {
  margin-left: -4px;
  margin-right: -4px;
  margin-bottom: 0;
}

#kalite-kontrol-plani-page .kk-plani-kriter-row > .vx-col {
  padding-left: 4px;
  padding-right: 4px;
}

#kalite-kontrol-plani-page .kriter-label--spacer {
  visibility: hidden;
}

#kalite-kontrol-plani-page .kk-plani-switch {
  margin-top: 0;
}

#kalite-kontrol-plani-page .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  padding: 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

#kalite-kontrol-plani-page .kriter-label-error {
  color: #ea5455 !important;
}

#kalite-kontrol-plani-page .kriter-input-wrap {
  position: relative;
  min-height: var(--kriter-field-height);
}

#kalite-kontrol-plani-page .kriter-input-wrap--append .vx-input-group-default,
#kalite-kontrol-plani-page .evraklari-ac-field .vx-input-group-default {
  display: flex;
  align-items: stretch;
  min-height: var(--kriter-field-height);
  width: 100%;
}

#kalite-kontrol-plani-page .kriter-input-wrap--append .append-text.bg-primary,
#kalite-kontrol-plani-page .evraklari-ac-field .append-text.bg-primary {
  display: flex;
  align-items: center;
  justify-content: center;
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
  cursor: pointer;
  padding: 0 10px;
  box-sizing: border-box;
}

#kalite-kontrol-plani-page .kriter-input-wrap .vs-con-input,
#kalite-kontrol-plani-page .kriter-input-wrap .vs-con-input-label,
#kalite-kontrol-plani-page .vs-con-input.kriter-input,
#kalite-kontrol-plani-page .vs-con-input-label.kriter-input {
  width: 100%;
  margin-bottom: 0 !important;
}

#kalite-kontrol-plani-page .kriter-input-wrap .kriter-input .vs-input--input,
#kalite-kontrol-plani-page .vs-input.kriter-input .vs-input--input {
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

#kalite-kontrol-plani-page .kriter-select-wrap .con-select {
  width: 100%;
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
  margin-bottom: 0 !important;
}

#kalite-kontrol-plani-page .kriter-select-wrap .vs-select {
  width: 100%;
}

#kalite-kontrol-plani-page .kriter-select-wrap .vs-select--input,
#kalite-kontrol-plani-page .kriter-select-wrap input.vs-select--input {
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

#kalite-kontrol-plani-page .kriter-v-select-wrap .kriter-v-select {
  width: 100%;
}

#kalite-kontrol-plani-page .kriter-v-select-wrap .vs__dropdown-toggle {
  min-height: var(--kriter-field-height);
  height: var(--kriter-field-height);
  padding-top: 0;
  padding-bottom: 0;
  padding-right: 0;
  border-radius: 4px;
  font-size: 14px;
}

#kalite-kontrol-plani-page .kriter-v-select-wrap .vs__selected-options {
  min-height: calc(var(--kriter-field-height) - 2px);
  padding: 0 4px;
  flex-wrap: nowrap;
  overflow: hidden;
}

#kalite-kontrol-plani-page .kriter-v-select-wrap .vs__selected {
  display: block;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

#kalite-kontrol-plani-page .kriter-v-select-wrap .vs__search {
  min-width: 0;
  margin: 0;
  padding: 0;
  font-size: 14px;
}

#kalite-kontrol-plani-page .kriter-v-select-wrap .vs__actions {
  padding: 0 6px 0 2px;
}

#kalite-kontrol-plani-page .kriter-v-select-wrap {
  width: 100%;
}

#kalite-kontrol-plani-page .kriter-input-wrap .kriter-clear-btn {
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

#kalite-kontrol-plani-page .kriter-input-wrap.kriter-select-wrap .kriter-clear-btn {
  right: 28px;
}

#kalite-kontrol-plani-page .kriter-input-wrap .kriter-clear-btn:hover {
  color: #ea5455;
}

#kalite-kontrol-plani-page .ColumnsAutomatic {
  background-color: #ecf2ff !important;
}

#kalite-kontrol-plani-page .preserve-whitespace {
  white-space: pre;
}
</style>
