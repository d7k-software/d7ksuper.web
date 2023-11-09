<template>
  <div>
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
      <div class="vx-col w-full lg:w-7/12">
        <div class="vx-row" style="margin: 0px !important">
          <div class="vx-col w-full lg:w-2/12" style="padding: 0px; margin-left: 1% !important">
            <div class="vx-col w-full">
              <h4>Evrak No</h4>
              <br />
            </div>
            <vs-input
              disabled
              class="w-full"
              style="width: 100% !important"
              v-model="STOK29E.EVRAKNO"
            />
          </div>

          <div class="vx-col w-full lg:w-2/12" style="padding: 0px; margin-left: 1% !important">
            <div class="vx-col w-full" style="padding-bottom: 7px">
              <DxDateBox
                placeholder="Tarih"
                :value="bugun"
                type="date"
                v-model="STOK29E.TARIH"
                :format="kriterDateFormat"
              />
            </div>

            <div class="vx-col w-full" style="width: 100% !important">
              <vs-select
                placeholder="Depo"
                :options="AMBCODEler"
                autocomplete
                class="selectExample"
                label
                v-model="STOK29E.AMBCODE"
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
                <span class="span-text-validation">.</span>
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-2/12" style="margin-left: 1% !important">
            <div class="vx-col w-full" style="padding-bottom: 7px">
              <vs-input
                placeholder="İrsaliye Sıra No"
                class="w-full"
                style="width: 100% !important"
                v-model="STOK29E.OREVRAKSN"
              />
            </div>
            <vs-input
              placeholder="İrsaliye Seri No"
              class="w-full"
              style="width: 100% !important"
              v-model="STOK29E.XIRSALIYENO"
            />

            <div
              class="con-text-validation span-text-validation-danger vs-input--text-validation-span"
            >
              <span class="span-text-validation">.</span>
            </div>
          </div>
          <div class="vx-col w-full lg:w-4/12" style="float: right; padding: 0px; ">
            <div class="vx-col w-full">
              <h4>Tedarikçi Seçiniz</h4>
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
              <template slot="no-options">Tedarikçi ara..</template>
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

    <!-- <vs-divider />

    <vs-divider />-->
    <div class="vx-row w-full" style="width: 100%; margin: 0px">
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
        </DxSummary>-->
        <DxEditing :allow-updating="true" :allow-adding="false" :allow-deleting="true" mode="cell" />
        <DxPaging :enabled="false" />
        <DxColumn data-field="ID" caption="ID" :visible="false" />
        <DxColumn :width="100" data-field="SIPARISNO" caption="Sipariş No" :allow-editing="false"></DxColumn>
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
import etiketServisi from "../../etiketServisi.js";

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
import axios from "axios";
import ozelTab from "../ozelTab.vue";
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
      STOK29E: {
        EVRAKNO: "",
        TARIH: null,
        AMBCODE: {},
        XIRSALIYENO: "",
        OREVRAKSN: ""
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
          SIPARISNO: ""
        }
      ],
      popupAdd: false,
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
      }
    };
  },

  methods: {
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
          queryKey: "STOK29AMBCODEGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.AMBCODEler = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.STOK29E.AMBCODE = this.AMBCODEler.filter(s => s.KOD == x)[0].KOD;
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
        JsonParams: "STOK29"
      };
      var response0 = await this.$http.post(
        "Com/MacroRunnerWithAuth",
        request15
      );
      var responseM = JSON.parse(response0.data.data);
      this.$vs.loading.close();
      if (responseM.result == true) {
        this.STOK29E.EVRAKNO = responseM.data;
        this.EvrakYukle(this.STOK29E.EVRAKNO, "");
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
        EVRAKNO: this.STOK29E.EVRAKNO,
        AMBCODE: this.STOK29E.AMBCODE,
        TARIH: this.STOK29E.TARIH,
        CH_KODU: this.secilenMusteri.KOD,
        XIRSALIYENO: this.STOK29E.XIRSALIYENO,
        OREVRAKSN: this.STOK29E.OREVRAKSN,
        data: req
      };
      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "YeniSatinalmaFisiOlustur",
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
        this.EvrakYukle(this.STOK29E.EVRAKNO, "");
      }
    },
    async EvrakSil(deger) {
      this.oncekievrakno = this.STOK29E.EVRAKNO;
      var kriterler2 = {
        ModulName: "STOK29",
        DocNo: this.STOK29E.EVRAKNO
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
      this.STOK29E.EVRAKNO = "";
      this.STOK29E.AMBCODE = "";
      (this.STOK29E.XIRSALIYENO = ""),
        (this.STOK29E.OREVRAKSN = ""),
        (this.secilenMusteri = {
          AD: "",
          KOD: ""
        });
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
          key: "ID"
        })
      });

      if (islem == "sonevrak") {
        this.kriterler1 = {
          metin1: "STOK29E WHERE IADEMI = 0",
          queryKey: "SonEvrakNoGetir"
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
          queryKey: "IlkEvrakNoGetir"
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
          queryKey: "BirOncekiEvrakNoGetir"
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
          queryKey: "BirSonrakiEvrakNoGetir"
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
          queryKey: "STOK29EEvrakBilgileriniGetir"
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
          KOD: degerE[0].CH_KODU
        };

        this.kriterler1 = {
          metin1: this.STOK29E.EVRAKNO,
          queryKey: "STOK29TEvrakBilgileriniGetir"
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
            .then(() => this.dataSource.reload());
        });
        // evrakNo, evrakSorgu, satirSorgu, evrakEtiket, satirEtiket, kontrol
        // ilk Sıra Evrak No, İkinci EvrakSorgusu, 3. Satırlar Sorgusu, 4.Evrak Etiket,5.Satır Etiket, 6. auto (aktif/pasif)
        etiketServisi.evrakSec(
          "",
          "GetStok29E",
          "GetStok29T",
          "",
          "GetStok29T",
          "pasif"
        );
      }

      this.$vs.loading.close();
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
          "pasif"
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
          "aktif"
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
          KOD2: this.secilenUrun.KOD2,
          AD: this.secilenUrun.AD,
          SF_MIKTAR: 0,
          SF_SF_UNIT: this.secilenUrun.IUNIT,
          CH_KODU_AD: "",
          SIPARTNO: ""
        })
        .then(() => this.dataSource.reload());
      this.popupAdd = false;
    },
    formatDate(newDate) {
      return moment(newDate).format("YYYY/MM/DD");
    }
  },
  created() {
    this.getAMBCODE();
    var self = this;

    emitter.on("EvragiYukleSTOK29", function(evrakno) {
      self.EvrakYukle(evrakno, "");
    });

    emitter.on("EvragaEkleSTOK29", function(satirdata) {
      const data = satirdata;
      var secmus = self.secilenMusteri == null ? "" : self.secilenMusteri.KOD;
      var hatasay = 0;
      data.forEach(or => {
        if (or.MUSTERIKODU !== secmus) {
          self.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: "Seçiminiz İle Tedarikçi Uyuşmuyor.!",
            acceptText: "Kapat",
            accept: null
          });
          hatasay = hatasay + 1;
        }
        self.getAMBCODE(or.AMBCODE !== "" ? or.AMBCODE : null);
      });

      if (hatasay == 0) {
        data.forEach(or => {
          self.dataSource
            .store()
            .insert({
              KOD: or.KOD,
              KOD2: or.KOD2,
              AD: or.AD,
              SF_MIKTAR: or.SF_MIKTAR,
              SF_SF_UNIT: or.SF_SF_UNIT,
              CH_KODU_AD: or.CH_KODU_AD,
              SIPARTNO: or.ARTNO,
              SIPARISNO: or.EVRAKNO
            })
            .then(() => self.dataSource.reload());
        });
      }

      //self.EvrakYukle(evrakno, "");
    });
  }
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




