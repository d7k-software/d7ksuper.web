<template>
  <div>
    <!-- butonlar grup -->
    <div class="vx-row">
      <div class="vx-col w-full lg:w-2/12">
        <vs-button id="myExcelButton" class="w-full" color="warning" @click="excelAl()">Excel Al</vs-button>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          id="myChannelButton"
          class="w-full"
          color="success"
          @click="kanalSec()"
          hidden
        >Filtrele</vs-button>
      </div>
      <div class="vx-col w-full lg:w-6/12"></div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          class="w-full"
          id="myButton"
          color="success"
          icon="icon-print"
          icon-pack="feather"
          @click="listele"
        >Listele</vs-button>
      </div>
    </div>

    <!-- <vs-divider /> -->
    <div class="vx-row" style="width: 100%; margin: 0px; padding-bottom: 10px; padding-top: 10px">
      <DxDataGrid
        id="gridContainer"
        ref="myGrid"
        :data-source="dataSource"
        :show-borders="true"
        :remote-operations="false"
        :column-min-width="50"
        :show-row-lines="true"
        width="100%"
        height="650px"
        :word-wrap-enabled="true"
        :row-alternation-enabled="true"
        :allow-column-reordering="true"
        :allow-column-resizing="true"
        :column-auto-width="true"
        column-resizing-mode="widget"
        @exporting="onExporting"
        @content-ready="contentReady"
      >
        <DxFilterRow :visible="true" />
        <DxHeaderFilter :visible="true" />
        <DxFilterPanel :visible="true" />
        <DxGrouping :auto-expand-all="true" />
        <DxExport :enabled="true" :allow-export-selected-data="true" />
        <DxPaging :enabled="false" />
        <DxColumn data-field="ID" caption="ID" :visible="false" />

        <DxColumn
          data-field="KOD"
          caption="Uçantay Kodu"
          alignment="center"
          :width="120"
          :allow-editing="false"
          :visible="true"
        />
        <DxColumn
          data-field="KANAL"
          alignment="center"
          caption="Kanal"
          :width="150"
          :allow-editing="false"
          :visible="true"
        />
        <DxColumn
          caption="İç Piyasa Kodu"
          :width="200"
          alignment="center"
          data-field="PIYASAOZEL"
          :allow-editing="false"
          cell-template="writerowcell"
        />
        <template #writerowcell="{ data }">
          <div>
            {{
            data.data.KOD2 +
            " " +
            data.data.KOD3 +
            " " +
            data.data.KOD4 +
            " " +
            data.data.KOD5
            }}
          </div>
        </template>
        <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false" :visible="true" />

        <DxColumn caption="Stoklar" alignment="center">
          <DxColumn
            :width="120"
            format="#,##0"
            alignment="center"
            data-type="number"
            data-field="MIKTAR"
            caption="Uçantay"
            :allow-editing="false"
            :allow-filtering="false"
          />

          <DxColumn caption="İştirakler" alignment="center">
            <DxColumn
              :width="90"
              alignment="center"
              caption="Kelebek"
              :allow-editing="false"
              data-field="KELEBEKSTOK"
              format="#,##0.###"
              :allow-filtering="false"
            />

            <DxColumn
              :width="90"
              alignment="center"
              caption="Yunus"
              :allow-editing="false"
              format="#,##0.###"
              data-field="YUNUSSTOK"
              :allow-filtering="false"
            />

            <DxColumn
              :width="90"
              alignment="center"
              caption="Rüzgar"
              :allow-editing="false"
              data-field="RUZGARSTOK"
              format="#,##0.###"
              :allow-filtering="false"
            />
            <DxColumn
              :width="90"
              alignment="center"
              caption="Diğerleri"
              :allow-editing="false"
              data-field="DIGERSTOK"
              format="#,##0.###"
              :allow-filtering="false"
            />
          </DxColumn>
        </DxColumn>

        <DxColumn
          format="#,##0"
          :width="120"
          alignment="center"
          data-type="number"
          data-field="TOPLAMSTOK"
          caption="Toplam Stok"
          :allow-editing="false"
          :visible="true"
          :calculate-cell-value="toplamMiktar"
          :allow-filtering="false"
        />

        <DxColumn caption="Aylık Ortalama Satış" alignment="center">
          <DxColumn
            :width="90"
            alignment="center"
            caption="Uçantay"
            :allow-editing="false"
            data-field="UCANTAYHIZ3AY"
            :allow-filtering="false"
          />

          <DxColumn caption="İştirakler" alignment="center">
            <DxColumn
              :width="90"
              alignment="center"
              caption="Kelebek"
              :allow-editing="false"
              data-field="KELEBEKHIZ3AY"
              :allow-filtering="false"
            />

            <DxColumn
              :width="90"
              alignment="center"
              caption="Yunus"
              :allow-editing="false"
              data-field="YUNUSHIZ3AY"
              :allow-filtering="false"
            />

            <DxColumn
              :width="90"
              alignment="center"
              caption="Rüzgar"
              :allow-editing="false"
              data-field="RUZGARHIZ3AY"
              :allow-filtering="false"
            />
            <DxColumn
              :width="90"
              alignment="center"
              caption="Diğerleri"
              :allow-editing="false"
              data-field="DIGERHIZ3AY"
              :allow-filtering="false"
            />
          </DxColumn>
        </DxColumn>

        <DxColumn
          format="#,##0"
          :width="80"
          alignment="center"
          data-type="number"
          data-field="NOKTASAYISI"
          caption="Satış Nokta Sayısı"
          :allow-editing="false"
          :visible="true"
          :allow-filtering="false"
        />

        <DxColumn
          format="#,##0"
          :width="80"
          alignment="center"
          data-type="number"
          data-field="YETERLISTOKSISNETPAZ"
          caption="Yeterli Stok Sisnet Ay"
          :allow-editing="false"
          :visible="true"
          :allow-filtering="false"
        />
        <DxColumn
          :width="60"
          :fixed="true"
          fixedPosition="right"
          cellTemplate="popupTemp"
          :visible="false"
        ></DxColumn>

        <template #popupTemp="{ data }">
          <div class="row">
            <vs-button
              style="
                padding: 0.15rem 2rem !important;
                padding-left: 0px !important;
                width: 40px;
              "
              color="success"
              @click="detaySec(data), (detaySecPopup = true)"
            >
              <vx-tooltip text="Satır Kopyala" style="text-align: center; margin: auto">
                <vs-avatar style="height: 100%" icon-pack="feather" icon="icon-eye" />
              </vx-tooltip>
            </vs-button>
          </div>
        </template>
        <template #uctdevirtemplate="{ data }">
          <div>
            <div
              style="color: #000; background-color: #fff"
              v-if="data.data.UCANTAYHIZ < 30 && data.data.UCANTAYHIZ / 3 > 1"
            >
              {{
              Number(
              Math.round(data.data.UCANTAYHIZ / 3).toFixed(0)
              ).toLocaleString()
              }}
            </div>
            <div
              style="color: #000; background-color: #fff"
              v-if="data.data.UCANTAYHIZ >= 30 && data.data.UCANTAYHIZ < 45"
            >
              {{
              Number(
              Math.round(data.data.UCANTAYHIZ / 3).toFixed(0)
              ).toLocaleString()
              }}
            </div>
            <div style="color: #000; background-color: #fff" v-if="data.data.UCANTAYHIZ >= 45">
              {{
              Number(
              Math.round(data.data.UCANTAYHIZ / 3).toFixed(0)
              ).toLocaleString()
              }}
            </div>
          </div>
        </template>

        <template #sisnetdevirtemplate="{ data }">
          <div>
            <div
              style="color: #000; background-color: #fff"
              v-if="data.data.SISNETHIZ < 30 && data.data.SISNETHIZ / 3 > 1"
            >
              {{
              Number(
              Math.round(data.data.SISNETHIZ / 3).toFixed(0)
              ).toLocaleString()
              }}
            </div>
            <div
              style="color: #000; background-color: #fff"
              v-if="data.data.SISNETHIZ >= 30 && data.data.SISNETHIZ < 45"
            >
              {{
              Number(
              Math.round(data.data.SISNETHIZ / 3).toFixed(0)
              ).toLocaleString()
              }}
            </div>
            <div style="color: #000; background-color: #fff" v-if="data.data.SISNETHIZ >= 45">
              {{
              Number(
              Math.round(data.data.SISNETHIZ / 3).toFixed(0)
              ).toLocaleString()
              }}
            </div>
          </div>
        </template>
      </DxDataGrid>
    </div>
    <!--  -->
    <vs-popup fullscreen title="Detay Görüntüle" :active.sync="detaySecPopup">
      <div class="vx-row w-full" style="width: 100%; margin: 0px">
        <DxDataGrid
          id="gridContainer"
          :data-source="sisnetSatislardetay"
          :show-borders="true"
          :remote-operations="false"
          :column-min-width="100"
          :show-row-lines="true"
          :word-wrap-enabled="true"
        >
          <DxEditing :allow-adding="false" mode="cell" :use-icons="true" />

          <DxPaging :enabled="false" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxColumn data-field="ID" caption="ID" :visible="false" />

          <DxColumn data-field="DS_BAYI" caption="Bayi Adı" :allow-editing="false" :visible="true" />
          <DxColumn
            data-field="DS_GEOCODE"
            caption="GeoCode"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="DS_MAMUL"
            caption="Ürün Adı"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="MAMUL_NO"
            caption="Ürün Kod"
            :allow-editing="false"
            :visible="true"
          />

          <DxColumn data-field="ID_BAYI" caption="Bayi No" :allow-editing="false" :visible="true" />
          <DxColumn
            data-field="ID_CARIKOD"
            caption="Cari No"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="ID_SIRKET"
            caption="Bayi No"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn data-field="KOLI" caption="Koli" :allow-editing="false" :visible="true" />

          <DxColumn
            data-field="FATURA_TARIHI"
            caption="Fatura Tarihi"
            data-type="date"
            format="dd/MM/yyyy"
            :allow-editing="false"
            :visible="true"
          />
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
import { Workbook } from "exceljs";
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
import ozelLoading from "../../components/ozelLoading";

var convert = require("xml-js");
var emitter = require("tiny-emitter/instance");

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export default {
  props: ["url", "comp"],
  components: {
    DxList,
    ozelLoading,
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
      sisnetBayiStoklari: null,
      sisnetAracStoklari: null,
      sisnetSatislar: null,
      dataSource: null,
      Ucantaykodlar: "",
      detaySecPopup: false,
      detayData: null,
      sisnetSatislardetay: null,
      sendType: "Update",
      updateId: 0,
      events: "",
      filterValue: ["KANAL", "=", "SİSTEM PAZ."]
    };
  },

  methods: {
    async excelAl() {
      if (this.dataSource != null) {
        if (this.dataSource.length > 0) {
          this.onExporting(this.events);
        }
      } else {
        notify("Lütfen Listeleme Yapınız..", "error", 2000);
      }
    },
    async kanalSec() {
      const dataGridInstance = this.$refs.myGrid.instance;

      dataGridInstance.filter(["KANAL", "=", "SİSTEM PAZ."]);
    },
    contentReady(e) {
      this.events = e;
    },
    // OnExporting kullanımı özel template grid olduğu zaman çıktı düzeltmek için
    onExporting(e) {
      const workbook = new Workbook();
      const worksheet = workbook.addWorksheet("Data");
      worksheet.columns = [
        { width: 15 },
        { width: 15 },
        { width: 30 },
        { width: 55 },
        { width: 20 },
        { width: 15 },
        { width: 15 },
        { width: 15 },
        { width: 15 },
        { width: 15 },
        { width: 15 },
        { width: 15 }
      ];
      exportDataGrid({
        component: e.component,
        worksheet,
        keepColumnWidths: false,

        customizeCell: ({ gridCell, excelCell }) => {
          if (gridCell.rowType == "data") {
            excelCell.fill = {
              type: "pattern",
              pattern: "solid",
              fgColor: { argb: "FFFFFFFF" }
            };

            if (gridCell.column.dataField != undefined) {
              if (gridCell.column.dataField == "PIYASAOZEL") {
                excelCell.value =
                  gridCell.data.KOD2 +
                  " " +
                  gridCell.data.KOD3 +
                  " " +
                  gridCell.data.KOD4 +
                  " " +
                  gridCell.data.KOD5;
              }
              if (gridCell.column.dataField == "OZEL1") {
                excelCell.value = Math.round(gridCell.data.UCANTAYHIZ / 3)
                  .toFixed(0)
                  .toLocaleString();

                if (
                  Math.round(gridCell.data.UCANTAYHIZ / 3) < 30 &&
                  Math.round(gridCell.data.UCANTAYHIZ / 3) > 1
                ) {
                  excelCell.font = {
                    color: { argb: "FF008000" },
                    fgColor: { argb: "00FA9A" }
                  };
                }

                if (
                  Math.round(gridCell.data.UCANTAYHIZ / 3) >= 30 &&
                  Math.round(gridCell.data.UCANTAYHIZ / 3) < 45
                ) {
                  excelCell.font = {
                    color: { argb: "FFD2691E" },
                    fgColor: { argb: "FFF8DC" }
                  };
                }
                if (Math.round(gridCell.data.UCANTAYHIZ / 3) >= 45) {
                  excelCell.font = {
                    color: { argb: "FFFF0000" },
                    fgColor: { argb: "FFC0CB" }
                  };
                }
              }

              if (gridCell.column.dataField == "OZEL3") {
                excelCell.value = Math.round(gridCell.data.SISNETHIZ / 3)
                  .toFixed(0)
                  .toLocaleString();

                if (
                  Math.round(gridCell.data.SISNETHIZ / 3) < 30 &&
                  Math.round(gridCell.data.SISNETHIZ / 3) > 1
                ) {
                  excelCell.font = {
                    color: { argb: "FF008000" },
                    fgColor: { argb: "FF00FA9A" }
                  };
                }

                if (
                  Math.round(gridCell.data.SISNETHIZ / 3) >= 30 &&
                  Math.round(gridCell.data.SISNETHIZ / 3) < 45
                ) {
                  excelCell.font = {
                    color: { argb: "FFD2691E" },
                    fgColor: { argb: "FFFFF8DC" }
                  };
                }
                if (Math.round(gridCell.data.SISNETHIZ / 3) >= 45) {
                  excelCell.font = {
                    color: { argb: "FFFF0000" },
                    fgColor: { argb: "FFFFC0CB" }
                  };
                }
              }

              if (gridCell.column.dataField == "TOPLAMSTOK") {
                excelCell.value = excelCell.value.toFixed(0);
              }
              if (gridCell.column.dataField == "SISNETSTOK") {
                excelCell.value = excelCell.value.toFixed(0);
              }

              if (gridCell.column.dataField == "MIKTAR") {
                excelCell.value = excelCell.value.toFixed(0);
              }
            }
          }
        }
      }).then(() => {
        var time = moment(new Date()).format("DD/MM/YYYY-HH:mm");
        var raporName = "USSRapor" + time + ".xlsx";
        workbook.xlsx.writeBuffer().then(buffer => {
          saveAs(
            new Blob([buffer], { type: "application/octet-stream" }),
            raporName
          );
        });
      });
      e.cancel = true;
    },
    toplamMiktar(row) {
      return (
        row.MIKTAR +
        row.KELEBEKSTOK +
        row.RUZGARSTOK +
        row.YUNUSSTOK +
        row.DIGERSTOK
      );
    },
    async detaySec(data) {
      var uzakKaynakCalistirmaIstegi2 = {
        ApiRequestType: 1, //0 POST //1 GET
        ResourceKey: "CozbiOracle", //Talep Gönderen Firmanın Hangi Kaynağı
        DataList: [] //Burada talep için gerekli parametreleri veriyoruz.
      };
      uzakKaynakCalistirmaIstegi2.DataList.push({
        Key: "QueryKey",
        Value: "UcantaySisnetSistem30_Detay"
      });

      uzakKaynakCalistirmaIstegi2.DataList.push({
        Key: "@KRITER1",
        Value:
          "'" +
          data.data.KOD +
          "','" +
          data.data.KOD2 +
          "','" +
          data.data.KOD3 +
          "','" +
          data.data.KOD4 +
          "','" +
          data.data.KOD5 +
          "'"
      });

      var sqlResult2 = await this.$http.post(
        "Resource/Rc",
        uzakKaynakCalistirmaIstegi2
      );

      this.sisnetSatislardetay = sqlResult2.data;

      // Sorgudan gelen datayı popup içinden seçip aldım.
    },
    async listele() {
      var stepBar = ozelLoading.vsfunction({
        stepList: [
          "Uçantay Verileri Getiriliyor",
          "Sisnet Bayi Stokları Getiriliyor",
          "Sisnet Araç Stokları Getiriliyor",
          "Sisnet Satış Verileri Getiriliyor",
          "Veriler Hazırlanıyor"
        ],
        type: "corners"
      });
      stepBar.$data.activeStep = 0;

      //Uçantay IN için kodlar çekilir kriter olarak verilir
      var responseParam1 = await this.$http.get(
        "GenelAmacli/GetByRef01In?ref01=UcantaySisnetSistemStokDevirRaporu"
      );

      //Tüm Kodlar IN için kodlar çekilir kriter olarak verilir
      var responseParam2 = await this.$http.get(
        "GenelAmacli/GetByRef01_0205060708In?ref01=UcantaySisnetSistemStokDevirRaporu"
      );

      //Parametrelerin hepsi çekilir
      var responseData = await this.$http.get(
        "GenelAmacli/GetByRef01?ref01=UcantaySisnetSistemStokDevirRaporu"
      );

      this.kriterler1 = {
        metin1: responseParam1.data,
        queryKey: "UcantaySisnetSistem10"
      };

      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      var satirlar = JSON.parse(response.data.data.dataJson);
      satirlar.forEach(or => {
        var dbdat = responseData.data.filter(s => s.reftexT02 == or.KOD)[0];
        or.KANAL = dbdat.reftexT04;
        or.KOD2 =
          dbdat.reftexT05 == null || dbdat.reftexT05 == ""
            ? ""
            : dbdat.reftexT05;
        or.KOD3 =
          dbdat.reftexT06 == null || dbdat.reftexT06 == ""
            ? ""
            : dbdat.reftexT06;
        or.KOD4 =
          dbdat.reftexT07 == null || dbdat.reftexT07 == ""
            ? ""
            : dbdat.reftexT07;
        or.KOD5 =
          dbdat.reftexT08 == null || dbdat.reftexT08 == ""
            ? ""
            : dbdat.reftexT08;
      });

      stepBar.$data.activeStep = 1;
      await this.SisnetBayiStoklariOracleIstek(responseParam2.data);

      stepBar.$data.activeStep = 2;
      await this.SisnetAracStoklariOracleIstek(responseParam2.data);

      stepBar.$data.activeStep = 3;
      await this.SisnetSatislarOracleIstek(responseParam2.data);
      stepBar.$data.activeStep = 4;

      for (let i = 0; i < satirlar.length; i++) {
        let or = satirlar[i];
        or.KELEBEKSTOK = 0; // 0000200094 kelebek cari kod
        or.YUNUSSTOK = 0; // 0000201464  yunus cari kod
        or.RUZGARSTOK = 0; // 0000201539 rüzgar cari kod
        or.DIGERSTOK = 0;
        // Kelebek
        for (let j = 0; j < this.sisnetBayiStoklari.length; j++) {
          let item = this.sisnetBayiStoklari[j];
          if (
            (item.MAMUL_NO == or.KOD ||
              item.MAMUL_NO == or.KOD2 ||
              item.MAMUL_NO == or.KOD3 ||
              item.MAMUL_NO == or.KOD4 ||
              item.MAMUL_NO == or.KOD5) &&
            item.DS_GEOCODE == "0000200094"
          ) {
            or.KELEBEKSTOK += item.KOLI;
          }
        }

        for (let k = 0; k < this.sisnetAracStoklari.length; k++) {
          let item = this.sisnetAracStoklari[k];
          if (
            (item.MAMUL_NO == or.KOD ||
              item.MAMUL_NO == or.KOD2 ||
              item.MAMUL_NO == or.KOD3 ||
              item.MAMUL_NO == or.KOD4 ||
              item.MAMUL_NO == or.KOD5) &&
            item.DS_GEOCODE == "0000200094"
          ) {
            or.KELEBEKSTOK += item.KOLI;
          }
        }
        // Yunus
        for (let s = 0; s < this.sisnetBayiStoklari.length; s++) {
          let item = this.sisnetBayiStoklari[s];
          if (
            (item.MAMUL_NO == or.KOD ||
              item.MAMUL_NO == or.KOD2 ||
              item.MAMUL_NO == or.KOD3 ||
              item.MAMUL_NO == or.KOD4 ||
              item.MAMUL_NO == or.KOD5) &&
            item.DS_GEOCODE == "0000201464"
          ) {
            or.YUNUSSTOK += item.KOLI;
          }
        }

        for (let t = 0; t < this.sisnetAracStoklari.length; t++) {
          let item = this.sisnetAracStoklari[t];
          if (
            (item.MAMUL_NO == or.KOD ||
              item.MAMUL_NO == or.KOD2 ||
              item.MAMUL_NO == or.KOD3 ||
              item.MAMUL_NO == or.KOD4 ||
              item.MAMUL_NO == or.KOD5) &&
            item.DS_GEOCODE == "0000201464"
          ) {
            or.YUNUSSTOK += item.KOLI;
          }
        }
        // Rüzgar 0000201539

        for (let m = 0; m < this.sisnetBayiStoklari.length; m++) {
          let item = this.sisnetBayiStoklari[m];
          if (
            (item.MAMUL_NO == or.KOD ||
              item.MAMUL_NO == or.KOD2 ||
              item.MAMUL_NO == or.KOD3 ||
              item.MAMUL_NO == or.KOD4 ||
              item.MAMUL_NO == or.KOD5) &&
            item.DS_GEOCODE == "0000201539"
          ) {
            or.RUZGARSTOK += item.KOLI;
          }
        }

        for (let k = 0; k < this.sisnetAracStoklari.length; k++) {
          let item = this.sisnetAracStoklari[k];
          if (
            (item.MAMUL_NO == or.KOD ||
              item.MAMUL_NO == or.KOD2 ||
              item.MAMUL_NO == or.KOD3 ||
              item.MAMUL_NO == or.KOD4 ||
              item.MAMUL_NO == or.KOD5) &&
            item.DS_GEOCODE == "0000201539"
          ) {
            or.RUZGARSTOK += item.KOLI;
          }
        }

        //Diger stoklar
        for (let a = 0; a < this.sisnetBayiStoklari.length; a++) {
          let item = this.sisnetBayiStoklari[a];
          if (
            (item.MAMUL_NO == or.KOD ||
              item.MAMUL_NO == or.KOD2 ||
              item.MAMUL_NO == or.KOD3 ||
              item.MAMUL_NO == or.KOD4 ||
              item.MAMUL_NO == or.KOD5) &&
            item.DS_GEOCODE != "0000200094" &&
            item.DS_GEOCODE != "0000201464" &&
            item.DS_GEOCODE != "0000201539"
          ) {
            or.DIGERSTOK += item.KOLI;
          }
        }

        for (let b = 0; b < this.sisnetAracStoklari.length; b++) {
          let item = this.sisnetAracStoklari[b];
          if (
            (item.MAMUL_NO == or.KOD ||
              item.MAMUL_NO == or.KOD2 ||
              item.MAMUL_NO == or.KOD3 ||
              item.MAMUL_NO == or.KOD4 ||
              item.MAMUL_NO == or.KOD5) &&
            item.DS_GEOCODE != "0000200094" &&
            item.DS_GEOCODE != "0000201464" &&
            item.DS_GEOCODE != "0000201539"
          ) {
            or.DIGERSTOK += item.KOLI;
          }
        }
      }
      // Nokta Sayısı Hesabı
      satirlar.forEach(or => {
        or.KELEBEKHIZ = 0;
        or.YUNUSHIZ = 0;
        or.RUZGARHIZ = 0;
        or.DIGERHIZ = 0;
        or.SISNETHIZ = 0;
        or.SISNETSTOK = 0;
        this.sisnetBayiStoklari
          .filter(
            s =>
              s.MAMUL_NO == or.KOD ||
              s.MAMUL_NO == or.KOD2 ||
              s.MAMUL_NO == or.KOD3 ||
              s.MAMUL_NO == or.KOD4 ||
              s.MAMUL_NO == or.KOD5
          )
          .forEach(item => (or.SISNETSTOK += item.KOLI));

        this.sisnetAracStoklari
          .filter(
            s =>
              s.MAMUL_NO == or.KOD ||
              s.MAMUL_NO == or.KOD2 ||
              s.MAMUL_NO == or.KOD3 ||
              s.MAMUL_NO == or.KOD4 ||
              s.MAMUL_NO == or.KOD5
          )
          .forEach(item => (or.SISNETSTOK += item.KOLI));

        this.sisnetSatislar
          .filter(
            s =>
              s.MAMUL_NO == or.KOD ||
              s.MAMUL_NO == or.KOD2 ||
              s.MAMUL_NO == or.KOD3 ||
              s.MAMUL_NO == or.KOD4 ||
              s.MAMUL_NO == or.KOD5
          )
          .forEach(item => (or.SISNETHIZ += item.KOLI));

        // kelebek hız
        this.sisnetSatislar
          .filter(
            s =>
              (s.MAMUL_NO == or.KOD ||
                s.MAMUL_NO == or.KOD2 ||
                s.MAMUL_NO == or.KOD3 ||
                s.MAMUL_NO == or.KOD4 ||
                s.MAMUL_NO == or.KOD5) &&
              s.DS_GEOCODE == "0000200094"
          )
          .forEach(item => (or.KELEBEKHIZ += item.KOLI));

        // yunus hız
        this.sisnetSatislar
          .filter(
            s =>
              (s.MAMUL_NO == or.KOD ||
                s.MAMUL_NO == or.KOD2 ||
                s.MAMUL_NO == or.KOD3 ||
                s.MAMUL_NO == or.KOD4 ||
                s.MAMUL_NO == or.KOD5) &&
              s.DS_GEOCODE == "0000201464"
          )
          .forEach(item => (or.YUNUSHIZ += item.KOLI));

        // rüzgar hız
        this.sisnetSatislar
          .filter(
            s =>
              (s.MAMUL_NO == or.KOD ||
                s.MAMUL_NO == or.KOD2 ||
                s.MAMUL_NO == or.KOD3 ||
                s.MAMUL_NO == or.KOD4 ||
                s.MAMUL_NO == or.KOD5) &&
              s.DS_GEOCODE == "0000201539"
          )
          .forEach(item => (or.RUZGARHIZ += item.KOLI));

        // diger hız
        this.sisnetSatislar
          .filter(
            s =>
              (s.MAMUL_NO == or.KOD ||
                s.MAMUL_NO == or.KOD2 ||
                s.MAMUL_NO == or.KOD3 ||
                s.MAMUL_NO == or.KOD4 ||
                s.MAMUL_NO == or.KOD5) &&
              s.DS_GEOCODE != "0000200094" &&
              s.DS_GEOCODE != "0000201464" &&
              s.DS_GEOCODE != "0000201539"
          )
          .forEach(item => (or.DIGERHIZ += item.KOLI));

        const rekrarReq = [];
        this.sisnetSatislar
          .filter(
            s =>
              s.MAMUL_NO == or.KOD ||
              s.MAMUL_NO == or.KOD2 ||
              s.MAMUL_NO == or.KOD3 ||
              s.MAMUL_NO == or.KOD4 ||
              s.MAMUL_NO == or.KOD5
          )
          .forEach(item => {
            var datacc = rekrarReq.filter(
              z =>
                z.MAMUL_NO == item.MAMUL_NO && z.ID_CARIKOD == item.ID_CARIKOD
            );

            if (datacc.length == 0) {
              const reqItem = {
                MAMUL_NO: item.MAMUL_NO,
                ID_CARIKOD: item.ID_CARIKOD
              };
              rekrarReq.push(reqItem);
            }
          });

        or.NOKTASAYISI = rekrarReq.length;
      });

      ozelLoading.close();

      for (var z = 0; z < satirlar.length; z++) {
        satirlar[z].UCANTAYHIZ3AY = Number(
          Math.round(satirlar[z].UCANTAYHIZ / 3).toFixed(0)
        );
        satirlar[z].KELEBEKHIZ3AY = Number(
          Math.round(satirlar[z].KELEBEKHIZ / 3).toFixed(0)
        );
        satirlar[z].YUNUSHIZ3AY = Number(
          Math.round(satirlar[z].YUNUSHIZ / 3).toFixed(0)
        );
        satirlar[z].RUZGARHIZ3AY = Number(
          Math.round(satirlar[z].RUZGARHIZ / 3).toFixed(0)
        );
        satirlar[z].DIGERHIZ3AY = Number(
          Math.round(satirlar[z].DIGERHIZ / 3).toFixed(0)
        );
        satirlar[z].SISNETHIZ3AY = Number(
          Math.round(satirlar[z].SISNETHIZ / 3).toFixed(0)
        );

        if (satirlar[z].SISNETSTOK > 0 && satirlar[z].SISNETHIZ3AY) {
          satirlar[z].YETERLISTOKSISNETPAZ = Number(
            Math.round(
              satirlar[z].SISNETSTOK / satirlar[z].SISNETHIZ3AY
            ).toFixed(0)
          );
        } else {
          satirlar[z].YETERLISTOKSISNETPAZ = 0;
        }
      }

      this.dataSource = satirlar;

      this.raporGuncelle();
    },

    async SisnetBayiStoklariOracleIstek(tumkodlar) {
      var uzakKaynakCalistirmaIstegi = {
        ApiRequestType: 1, //0 POST //1 GET
        ResourceKey: "CozbiOracle", //Talep Gönderen Firmanın Hangi Kaynağı
        DataList: [] //Burada talep için gerekli parametreleri veriyoruz.
      };
      uzakKaynakCalistirmaIstegi.DataList.push({
        Key: "QueryKey",
        Value: "UcantaySisnetSistem35"
      });
      uzakKaynakCalistirmaIstegi.DataList.push({
        Key: "@KRITER1",
        Value: tumkodlar
      });

      var sqlResult = await this.$http.post(
        "Resource/Rc",
        uzakKaynakCalistirmaIstegi
      );
      this.sisnetBayiStoklari = sqlResult.data;
    },
    async SisnetAracStoklariOracleIstek(tumkodlar) {
      var uzakKaynakCalistirmaIstegi = {
        ApiRequestType: 1, //0 POST //1 GET
        ResourceKey: "CozbiOracle", //Talep Gönderen Firmanın Hangi Kaynağı
        DataList: [] //Burada talep için gerekli parametreleri veriyoruz.
      };
      uzakKaynakCalistirmaIstegi.DataList.push({
        Key: "QueryKey",
        Value: "UcantaySisnetSistem36"
      });

      uzakKaynakCalistirmaIstegi.DataList.push({
        Key: "@KRITER1",
        Value: tumkodlar
      });

      var sqlResult = await this.$http.post(
        "Resource/Rc",
        uzakKaynakCalistirmaIstegi
      );
      this.sisnetAracStoklari = sqlResult.data;
    },
    async SisnetSatislarOracleIstek(tumkodlar) {
      var uzakKaynakCalistirmaIstegi = {
        ApiRequestType: 1, //0 POST //1 GET
        ResourceKey: "CozbiOracle", //Talep Gönderen Firmanın Hangi Kaynağı
        DataList: [] //Burada talep için gerekli parametreleri veriyoruz.
      };
      uzakKaynakCalistirmaIstegi.DataList.push({
        Key: "QueryKey",
        Value: "UcantaySisnetSistem30"
      });

      uzakKaynakCalistirmaIstegi.DataList.push({
        Key: "@KRITER1",
        Value: tumkodlar
      });

      var sqlResult = await this.$http.post(
        "Resource/Rc",
        uzakKaynakCalistirmaIstegi
      );
      this.sisnetSatislar = sqlResult.data;
    },

    // burada raporun sonucunu postgre sql e genel amaclı tabloya kaydediyorum.
    // async raporKaydet() {
    //   this.$vs.loading();
    //   var jsonData = JSON.stringify(this.dataSource);
    //   let newRecordRequest = {
    //     REFTEXT01: "RAPORSONUCU",
    //     REFTEXT02: "YURTICIISTIRAKLERSATISSTOKRAPORKAYDI",
    //     REFTEXT03: jsonData,
    //     REFTEXT04: new Date(),
    //     REFTEXT05: "",
    //     REFTEXT06: "",
    //     REFTEXT07: "",
    //     REFTEXT08: "",
    //     REFTEXT09: "",
    //     REFTEXT10: ""
    //   };

    //   this.$http
    //     .post("GenelAmacli/Create", newRecordRequest)
    //     .then(response => {
    //       this.$vs.notify({
    //         title: "Başarılı",
    //         text: "Kayıt Başarılı!",
    //         color: "success",
    //         position: "top-center"
    //       });
    //       this.$vs.loading.close();
    //     })
    //     .catch(error => {
    //       this.$vs.notify({
    //         title: "Hata",
    //         text: error.response.data,
    //         color: "danger",
    //         position: "top-center"
    //       });
    //       this.$vs.loading.close();
    //     });
    // }
    async raporGuncelle() {
      var jsonData = JSON.stringify(this.dataSource);
      let newRecordRequest = {
        id: this.updateId,
        REFTEXT01: "RAPORSONUCU",
        REFTEXT02: "YURTICIISTIRAKLERSATISSTOKRAPORKAYDI",
        REFTEXT03: jsonData,
        REFTEXT04: new Date(),
        REFTEXT05: "",
        REFTEXT06: "",
        REFTEXT07: "",
        REFTEXT08: "",
        REFTEXT09: "",
        REFTEXT10: ""
      };

      this.$http
        .put("GenelAmacli/Update", newRecordRequest)
        .then(response => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Güncellendi.",
            color: "success",
            position: "top-center"
          });
        })
        .catch(error => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center"
          });
        });
    },
    async requestType() {
      if (this.sendType == "Update") {
        this.raporGuncelle();
      } else if (this.sendType == "Create") {
        this.raporKaydet();
      } else {
        return;
      }
    },

    // Rapor Kayıt Tipimi Belirliyorum.
    async selectList() {
      this.$vs.loading();
      try {
        var response = await this.$http.get(
          "GenelAmacli/GetByRef02?ref01=RAPORSONUCU&ref02=YURTICIISTIRAKLERSATISSTOKRAPORKAYDI"
        );
        if (response.status == 200) {
          if (response.data.length > 0) {
            this.sendType = "Update";
            this.updateId = response.data[0].id;
          } else {
            this.sendType = "Create";
          }
        } else {
          this.$vs.notify({
            title: "Hata",
            text: response.data,
            color: "danger",
            position: "top-center"
          });
        }
        this.$vs.loading.close();
      } catch (e) {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text: "Bir sorun oluştu lütfen daha sonra tekrar deneyiniz.",
          color: "danger",
          position: "top-center"
        });
      }
    }
  },
  async created() {
    this.selectList();
  }
};
</script>
<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
#divElement {
  position: absolute;
  top: 50%;
  left: 50%;
  margin-top: -50px;
  margin-left: -50px;
  width: 100px;
  height: 100px;
}
</style>
