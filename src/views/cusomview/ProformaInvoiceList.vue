<template>
  <div class>
    <!-- butonlar grup -->
    <div class="vx-row" style="margin: 0">
      <div
        class="vx-col w-full"
        style="
          height: %100px;
          padding-left: 3px;
          padding-right: 3px;
          float: right !important;
        "
      >
        <vs-button
          color="success"
          icon="icon-print"
          icon-pack="feather"
          class="lg:w-2/12 sm:w-2/12 md:w-2/12"
          style="height: %100px; float: right !important"
          @click="listele"
          >Listele</vs-button
        >
      </div>
    </div>

    <!-- <vs-divider /> -->
    <div
      class="vx-row w-full"
      style="width: 100%; margin: 0px; padding-bottom: 10px; padding-top: 10px"
    >
      <DxDataGrid
        :data-source="dataSource"
        width="100%"
        :word-wrap-enabled="false"
        :columns="columns"
        :show-borders="true"
        :show-row-lines="true"
        :show-column-lines="true"
        :row-alternation-enabled="true"
        :allow-column-reordering="true"
        :allow-column-resizing="true"
        :column-auto-width="true"
        :remote-operations="false"
        column-resizing-mode="widget"
        :column-min-width="50"
        key-expr="id"
      >
        <DxPager
          :show-page-size-selector="true"
          allowed-page-sizes="0"
          :show-info="true"
        />
        <DxSummary>
          <DxTotalItem
            column="createDate"
            summary-type="sum"
            value-format="#00.00.00"
          />
        </DxSummary>
        <DxColumnFixing :enabled="true" />
        <DxColumnChooser :enabled="true" />
        <DxGroupPanel :visible="true" />
        <DxHeaderFilter :visible="true" />
        <DxFilterRow :visible="true" />
        <DxFilterPanel :visible="true" />
        <DxGrouping :auto-expand-all="true" />
        <DxExport :enabled="true" :allow-export-selected-data="true" />

        <template #writerowcell="{ data }">
          <div class="row">
            <vs-button
              style="
                padding: 0.15rem 2rem !important;
                padding-left: 0px !important;
                background-color: #6c7b8b !important;
                width: 40px;
              "
              @click="yazdirClick(data)"
            >
              <vx-tooltip
                text="Yazdır"
                style="text-align: center; margin: auto"
              >
                <vs-avatar
                  style="height: 100%"
                  icon-pack="feather"
                  icon="icon-printer"
                />
              </vx-tooltip>
            </vs-button>
            <!-- -->
            <vs-button
              color="warning"
              style="
                padding: 0.15rem 2rem !important;
                padding-left: 0px !important;
                width: 40px;
                margin-left: 3px;
              "
              @click="inceleClick(data)"
            >
              <vx-tooltip
                text="Oyuncak Stokları"
                style="text-align: center; margin: auto"
              >
                <vs-avatar
                  style="height: 100%"
                  icon-pack="feather"
                  icon="icon-settings"
                />
              </vx-tooltip>
            </vs-button>
          </div>
        </template>
      </DxDataGrid>
    </div>
    <!-- incel popup area -->
    <vs-popup fullscreen
      class="holamundo"
      title="Oyuncak Stokları Ekranı"
      :active.sync="incelePopupAdd"
      height="auto"
      style="w-full; z-index: 9 !important"
    >
      <!-- grid yapısı gelecek  -->

      <div class="vx-row" style="margin-top: 15px !important">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="inceleSource"
            :show-row-lines="true"
            :show-borders="true"
            :column-auto-width="true"
          >
            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />
            <DxExport :enabled="true" :allow-export-selected-data="true" />
            <DxPaging :enabled="true" />
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              mode="cell"
              :allow-deleting="false"
              :use-icons="true"
            />
            <DxGroupPanel :visible="true" />
            <DxGrouping :auto-expand-all="false" />

            <DxColumn data-field="ID" caption="ID" :visible="false" />
            <DxColumn
             
              data-field="SIPKOD"
              caption="Sipariş Stok Kodu"
              alignment="left"
            />
            <DxColumn
            
              data-field="SIPAD"
              caption="Sipariş Stok Adı"
              alignment="left"
            />
            <DxColumn
             
              data-field="KOD"
              caption="Oyuncak Kodu"
              alignment="left"
            />
            <DxColumn
              
              data-field="NAME"
              caption="Oyuncak Adı"
              alignment="left"
            />

            <DxColumn
              data-field="MIKTAR"
              caption="Oyuncak Miktarı"
              :allow-editing="false"
              format="#,##0."
              data-type="number"
            />
            <DxColumn
              data-field="ST_MIKTAR"
              caption="Stok Miktarı"
              format="#,##0."
              data-type="number"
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
      pageSizes: [50, 100, 200, 500],
      inceleSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      checkBoxesMode: "always",
      columns: [
        { dataField: "EVRAKNO", caption: "Evrak No" },
        { dataField: "KANAL", caption: "Kanal" },
        { dataField: "MUSTERIKODU_AD", caption: "Müşteri Adı" },
        { dataField: "OR_TUTAR", caption: "Tutar", format: "#,##0.###" },
        { dataField: "PRICEUNIT2", caption: "Para Birimi" },
        { dataField: "SIPIALAN_AD", caption: "Sipariş Alan" },
        {
          dataField: "TARIH",
          caption: "Tarih",
          dataType: "date",
          format: "dd/MM/yyyy",
        },
        { dataField: "ULKE", caption: "Ülke" },
        { dataField: "VADE", caption: "Vade" },
        {
          visibleIndex: 15,
          dataField: "button",
          caption: "",
          dataType: "string",
          width: 100,
          visible: true,
          fixed: true,
          fixedPosition: "right",
          cellTemplate: "writerowcell",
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
          ID: "",
          KOD: "",
          AD: "",
          TESLIMTARIHI: null,
          BIRIM_FIYAT: 0,
          PARABIRIMI: "",
          KUR: 0,
          TUTAR: 0,
          ISKONTO: 0,
          NET_TUTAR: 0,
          MIKTAR: 0,
          KAPANAN: 0,
          BAKIYE: 0,
          BIRIM: "",
        },
      ],
      incelePopupAdd: false,
      secilenAlan: {
        EVRAKNO: "",
        KOD: "",
        NAME: "",
        MIKTAR: "",
        ST_ÖIKTAR: "",
      },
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
    created() {
      var self = this;

      emitter.on("EvragiYukleSTOK40", function (evrakno) {
        self.EvrakYukle(evrakno, "");
      });
    },
    async listele() {
      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "ProformaInvoiceEvrakBilgileri",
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
      this.$vs.loading.close();
    },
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
    async yazdirClick(row) {
      //console.log(row.data);
      this.$vs.loading();
      var response = await this.$http.get(
        "Import/ExcelExport?evrakNo=" +
          String(row.data.EVRAKNO2) +
          "&compKey=ProformaInvoice" +
          "&gkey=GenelBilgiler" +
          "&ekey=EvrakBilgileri" +
          "&skey=SatirBilgileri"
      );
      window.open(response.data, "_blank");
      this.$vs.loading.close();
    },
    async inceleClick(row) {
      this.incelePopupAdd = true;
      this.$vs.loading();
      this.inceleSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.secilenAlan.EVRAKNO = row.data.EVRAKNO;
      this.kriterler1 = {
        queryKey: "ProformaSiparisinOyuncaklariniGetir",
        metin1: this.secilenAlan.EVRAKNO,
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: "İşlem Başarılı",
            });

            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach((or) => {
              this.inceleSource
                .store()
                .insert(or)
                .then(() => this.inceleSource.reload());
            });

            this.$vs.loading.close();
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
          queryKey: "SonEvrakNoGetirLogo",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.TEKL40E.EVRAKNO2 = deger[0].EVRAKNO2;
        }
      } else if (islem == "ilkevrak") {
        this.kriterler1 = {
          metin1: "ORFICHE",
          queryKey: "IlkEvrakNoGetirLogo",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.TEKL40E.EVRAKNO2 = deger[0].EVRAKNO2;
        }
      } else if (islem == "bironceki") {
        this.kriterler1 = {
          metin1: "ORFICHE",
          metin2:
            String(evrakno) == "" ? String(999999999999999) : String(evrakno),
          queryKey: "BirOncekiEvrakNoGetirLogo",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.TEKL40E.EVRAKNO2 = deger[0].EVRAKNO2;
        }
      } else if (islem == "birsonraki") {
        this.kriterler1 = {
          metin1: "ORFICHE",
          metin2: String(evrakno) == "" ? String(0) : String(evrakno),
          queryKey: "BirSonrakiEvrakNoGetirLogo",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);

        if (deger.length > 0) {
          this.TEKL40E.EVRAKNO2 = deger[0].EVRAKNO2;
        }
      } else if (islem == "") {
        this.TEKL40E.EVRAKNO2 = evrakno;
      }

      if (evrakno != "" && this.TEKL40E.EVRAKNO2 == "") {
        this.TEKL40E.EVRAKNO2 = evrakno;
      }

      if (String(this.TEKL40E.EVRAKNO2) != "") {
        this.kriterler1 = {
          metin1: String(this.TEKL40E.EVRAKNO2),
          queryKey: "ProformaInvoiceEvrakBilgileri",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        var degerE = JSON.parse(response.data.data.dataJson);
        this.TEKL40E.EVRAKNO = deger[0].EVRAKNO;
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

        this.kriterler1 = {
          metin1: String(this.TEKL40E.EVRAKNO2),
          queryKey: "ProformaInvoiceSatirBilgileri",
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




