<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          id="myExcelButton"
          class="w-full"
          color="warning"
          @click="excelAl()"
          >Excel Al</vs-button
        >
      </div>
      <div class="vx-col w-full lg:w-8/12"></div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          id="myButton"
          color="success"
          class="w-full"
          @click="listele()"
          >Listele</vs-button
        >
      </div>
    </div>
    <div class="vx-row mt-3">
      <div class="vx-col w-full">
        <DxDataGrid
          id="gridContainer"
          :data-source="dataSource"
          :show-borders="true"
          :remote-operations="false"
          :column-min-width="50"
          :show-row-lines="true"
          height="83vh"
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
            :visible="false"
          />
          <DxColumn
            caption="İngiltere Kodu"
            :width="110"
            alignment="center"
            data-field="KOD2"
            :allow-editing="false"
          />
          <DxColumn
            caption="Polonya Kodu"
            :width="110"
            alignment="center"
            data-field="KOD3"
            :allow-editing="false"
          />

          <DxColumn
            data-field="AD"
            caption="Stok Adı"
            :allow-editing="false"
            :visible="true"
          />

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
            <DxColumn
              :width="120"
              format="#,##0"
              alignment="center"
              data-type="number"
              data-field="INGILTERESTOK"
              caption="İngiltere"
              :allow-editing="false"
              :allow-filtering="false"
              cell-template="ingiltereSureTemp"
            />
            <DxColumn
              :width="120"
              format="#,##0"
              alignment="center"
              data-type="number"
              data-field="POLONYASTOK"
              caption="Polonya"
              :allow-editing="false"
              :allow-filtering="false"
              cell-template="polonyaSureTemp"
            />
          </DxColumn>
          <template #ingiltereSureTemp="{ data }">
            <div>
              <div
                style="color: #000; background-color: #61cc80"
                v-if="
                  data.data.INGILTERESURE < 30 && data.data.INGILTERESURE > 0
                "
              >
                <b>{{ data.data.INGILTERESTOK }}</b>
              </div>
              <div
                style="color: #000; background-color: yellow"
                v-if="
                  data.data.INGILTERESURE >= 31 && data.data.INGILTERESURE <= 60
                "
              >
                <b>{{ data.data.INGILTERESTOK }}</b>
              </div>
              <div
                style="color: #000; background-color: #f3686d"
                v-if="data.data.INGILTERESURE >= 61"
              >
                <b>{{ data.data.INGILTERESTOK }}</b>
              </div>
            </div>
          </template>
          <template #polonyaSureTemp="{ data }">
            <div v-if="data.data.POLONYASTOK != 0">
              <b>{{
                Number(Math.round(data.data.POLONYASTOK)).toLocaleString()
              }}</b>
            </div>
          </template>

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
              data-field="OZEL1"
              :allow-editing="false"
              cell-template="uctdevirtemplate"
              :allow-filtering="false"
            />

            <DxColumn
              :width="90"
              format="#,##0"
              alignment="center"
              caption="İngiltere"
              data-field="OZEL2"
              :allow-editing="false"
              cell-template="ingilteredevirtemplate"
              :allow-filtering="false"
            />
            <DxColumn
              :width="90"
              format="#,##0"
              alignment="center"
              caption="Polonya"
              data-field="OZEL3"
              :allow-editing="false"
              cell-template="polonyadevirtemplate"
              :allow-filtering="false"
            />
          </DxColumn>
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
              <div
                style="color: #000; background-color: #fff"
                v-if="data.data.UCANTAYHIZ >= 45"
              >
                {{
                  Number(
                    Math.round(data.data.UCANTAYHIZ / 3).toFixed(0)
                  ).toLocaleString()
                }}
              </div>
            </div>
          </template>
          <template #ingilteredevirtemplate="{ data }">
            <div>
              <div
                style="color: #000; background-color: #fff"
                v-if="
                  data.data.INGILTEREHIZ < 30 && data.data.INGILTEREHIZ / 3 > 1
                "
              >
                {{
                  Number(
                    Math.round(data.data.INGILTEREHIZ / 3).toFixed(0)
                  ).toLocaleString()
                }}
              </div>
              <div
                style="color: #000; background-color: #fff"
                v-if="
                  data.data.INGILTEREHIZ >= 30 && data.data.INGILTEREHIZ < 45
                "
              >
                {{
                  Number(
                    Math.round(data.data.INGILTEREHIZ / 3).toFixed(0)
                  ).toLocaleString()
                }}
              </div>
              <div
                style="color: #000; background-color: #fff"
                v-if="data.data.INGILTEREHIZ >= 45"
              >
                {{
                  Number(
                    Math.round(data.data.INGILTEREHIZ / 3).toFixed(0)
                  ).toLocaleString()
                }}
              </div>
            </div>
          </template>
          <template #polonyadevirtemplate="{ data }">
            <div>
              <div
                style="color: #000; background-color: #fff"
                v-if="data.data.POLONYAHIZ < 30 && data.data.POLONYAHIZ / 3 > 1"
              >
                {{
                  Number(
                    Math.round(data.data.POLONYAHIZ / 3).toFixed(0)
                  ).toLocaleString()
                }}
              </div>
              <div
                style="color: #000; background-color: #fff"
                v-if="data.data.POLONYAHIZ >= 30 && data.data.POLONYAHIZ < 45"
              >
                {{
                  Number(
                    Math.round(data.data.POLONYAHIZ / 3).toFixed(0)
                  ).toLocaleString()
                }}
              </div>
              <div
                style="color: #000; background-color: #fff"
                v-if="data.data.POLONYAHIZ >= 45"
              >
                {{
                  Number(
                    Math.round(data.data.POLONYAHIZ / 3).toFixed(0)
                  ).toLocaleString()
                }}
              </div>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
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
import saveAs from "file-saver";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import { Workbook } from "exceljs";
import "flatpickr/dist/flatpickr.css";
import DxDateBox from "devextreme-vue/date-box";
import DatePicker from "vue2-datepicker";
import "vue2-datepicker/index.css";
import DateBox from "devextreme/ui/date_box";
import GrupPopup from "../grupPopup.vue";
import DxList from "devextreme-vue/list";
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
  DxAsyncRule,
} from "devextreme-vue/validator";
import vSelect from "vue-select";
import ozelLoading from "../../components/ozelLoading";
import moment from "moment";
var convert = require("xml-js");
import notify from "devextreme/ui/notify";
export default {
  props: ["url", "comp"],
  components: {
    notify,
    moment,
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
    DxAsyncRule,
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],
      sistemStoklar: null,
      sistemSatislar: null,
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
      ingiltereStoklar: null,
      ingiltereSatislar: null,
      polonyaSatislar: null,
      polonyaStoklar: null,
    };
  },
  async created() {
    this.selectList();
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
        { width: 15 },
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
              fgColor: { argb: "FFFFFFFF" },
            };

            if (gridCell.column.dataField != undefined) {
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
                    fgColor: { argb: "00FA9A" },
                  };
                }

                if (
                  Math.round(gridCell.data.UCANTAYHIZ / 3) >= 30 &&
                  Math.round(gridCell.data.UCANTAYHIZ / 3) < 45
                ) {
                  excelCell.font = {
                    color: { argb: "FFD2691E" },
                    fgColor: { argb: "FFF8DC" },
                  };
                }
                if (Math.round(gridCell.data.UCANTAYHIZ / 3) >= 45) {
                  excelCell.font = {
                    color: { argb: "FFFF0000" },
                    fgColor: { argb: "FFC0CB" },
                  };
                }
              }
              if (gridCell.column.dataField == "OZEL2") {
                excelCell.value = Math.round(gridCell.data.INGILTEREHIZ / 3)
                  .toFixed(0)
                  .toLocaleString();

                if (
                  Math.round(gridCell.data.INGILTEREHIZ / 3) < 30 &&
                  Math.round(gridCell.data.INGILTEREHIZ / 3) > 1
                ) {
                  excelCell.font = {
                    color: { argb: "FF008000" },
                    fgColor: { argb: "FF00FA9A" },
                  };
                }

                if (
                  Math.round(gridCell.data.INGILTEREHIZ / 3) >= 30 &&
                  Math.round(gridCell.data.INGILTEREHIZ / 3) < 45
                ) {
                  excelCell.font = {
                    color: { argb: "FFD2691E" },
                    fgColor: { argb: "FFFFF8DC" },
                  };
                }
                if (Math.round(gridCell.data.INGILTEREHIZ / 3) >= 45) {
                  excelCell.font = {
                    color: { argb: "FFFF0000" },
                    fgColor: { argb: "FFFFC0CB" },
                  };
                }
              }
              if (gridCell.column.dataField == "OZEL3") {
                excelCell.value = Math.round(gridCell.data.POLONYAHIZ / 3)
                  .toFixed(0)
                  .toLocaleString();

                if (
                  Math.round(gridCell.data.POLONYAHIZ / 3) < 30 &&
                  Math.round(gridCell.data.POLONYAHIZ / 3) > 1
                ) {
                  excelCell.font = {
                    color: { argb: "FF008000" },
                    fgColor: { argb: "FF00FA9A" },
                  };
                }

                if (
                  Math.round(gridCell.data.POLONYAHIZ / 3) >= 30 &&
                  Math.round(gridCell.data.POLONYAHIZ / 3) < 45
                ) {
                  excelCell.font = {
                    color: { argb: "FFD2691E" },
                    fgColor: { argb: "FFFFF8DC" },
                  };
                }
                if (Math.round(gridCell.data.POLONYAHIZ / 3) >= 45) {
                  excelCell.font = {
                    color: { argb: "FFFF0000" },
                    fgColor: { argb: "FFFFC0CB" },
                  };
                }
              }

              if (gridCell.column.dataField == "TOPLAMSTOK") {
                excelCell.value = excelCell.value.toFixed(0);
              }

              if (gridCell.column.dataField == "INGILTERE") {
                excelCell.value = excelCell.value.toFixed(0);
              }
              if (gridCell.column.dataField == "POLONYA") {
                excelCell.value = excelCell.value.toFixed(0);
              }
              if (gridCell.column.dataField == "MIKTAR") {
                excelCell.value = excelCell.value.toFixed(0);
              }
            }
          }
        },
      }).then(() => {
        var time = moment(new Date()).format("DD/MM/YYYY-HH:mm");
        var raporName = "USSRapor" + time + ".xlsx";
        workbook.xlsx.writeBuffer().then((buffer) => {
          saveAs(
            new Blob([buffer], { type: "application/octet-stream" }),
            raporName
          );
        });
      });
      e.cancel = true;
    },
    toplamMiktar(row) {
      return row.MIKTAR + row.INGILTERESTOK;
    },

    async listele() {
      var stepBar = ozelLoading.vsfunction({
        stepList: [
          "Uçantay Verileri Getiriliyor",
          "İngiltere Stoklar ve Satışlar Getiriliyor",
          "Polonya Stoklar ve Satışlar Getiriliyor",
          "Veriler Hazırlanıyor",
        ],
        type: "corners",
      });
      stepBar.$data.activeStep = 0;

      //Uçantay IN için kodlar çekilir kriter olarak verilir
      var responseParam1 = await this.$http.get(
        "GenelAmacli/GetByRef01In?ref01=IstiraklerStokDevirRaporu"
      );
      //Parametrelerin hepsi çekilir
      var responseData = await this.$http.get(
        "GenelAmacli/GetByRef01?ref01=IstiraklerStokDevirRaporu"
      );
      this.kriterler1 = {
        metin1: responseParam1.data,
        queryKey: "UcantayIstiraklerIcinStoklar",
      };

      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      var satirlar = JSON.parse(response.data.data.dataJson);

      satirlar.forEach((or) => {
        var dbdat = responseData.data.filter((s) => s.reftexT02 == or.KOD)[0];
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
      this.ingiltereSatislar = [];
      this.ingiltereStoklar = [];
      await this.ingiltereSoap(responseData.data);
      stepBar.$data.activeStep = 1;

      await this.polonyaStok();
      await this.polonyaSatis();
      stepBar.$data.activeStep = 2;

      satirlar.forEach((or) => {
        or.INGILTERESTOK = 0;
        or.INGILTEREHIZ = 0;
        or.INGILTERESURE = 0;
        or.POLONYASTOK = 0;
        or.POLONYAHIZ = 0;
        or.POLONYASURE = 0;

        this.ingiltereStoklar
          .filter(
            (s) =>
              s.KOD == or.KOD ||
              s.KOD == or.KOD2 ||
              s.KOD == or.KOD3 ||
              s.KOD == or.KOD4 ||
              s.KOD == or.KOD5
          )
          .forEach((item) => (or.INGILTERESTOK += item.MIKTAR));
        this.ingiltereStoklar
          .filter(
            (s) =>
              s.KOD == or.KOD ||
              s.KOD == or.KOD2 ||
              s.KOD == or.KOD3 ||
              s.KOD == or.KOD4 ||
              s.KOD == or.KOD5
          )
          .forEach((item) => (or.INGILTERESURE += item.SURE));
        this.ingiltereSatislar
          .filter(
            (s) =>
              s.KOD == or.KOD ||
              s.KOD == or.KOD2 ||
              s.KOD == or.KOD3 ||
              s.KOD == or.KOD4 ||
              s.KOD == or.KOD5
          )
          .forEach((item) => (or.INGILTEREHIZ += item.MIKTAR));
        this.polonyaSatislar
          .filter(
            (s) =>
              s.Materialnumber == or.KOD ||
              s.Materialnumber == or.KOD2 ||
              s.Materialnumber == or.KOD3 ||
              s.Materialnumber == or.KOD4 ||
              s.Materialnumber == or.KOD5
          )
          .forEach((item) => (or.POLONYAHIZ += item.QuantityCartons));
        this.polonyaStoklar
          .filter(
            (s) =>
              s.Materialnumber == or.KOD ||
              s.Materialnumber == or.KOD2 ||
              s.Materialnumber == or.KOD3 ||
              s.Materialnumber == or.KOD4 ||
              s.Materialnumber == or.KOD5
          )
          .forEach((item) => (or.POLONYASTOK += item.QuantityCartons));
      });

      this.dataSource = satirlar;
      stepBar.$data.activeStep = 3;
      await this.raporGuncelle();

      await new Promise((resolve) => {
        setTimeout(() => {
          ozelLoading.close();
          resolve(); // setTimeout tamamlandıktan sonra devam eder
        }, 2000);
      });
    },
    async polonyaSatis() {
      this.kriterler1 = {
        queryKey: "UcantayIstirakPolonyaSatislar",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);

            this.polonyaSatislar = Object.values(
              satirlar.reduce((acc, curr) => {
                const key = curr.Materialnumber;
                if (!acc[key]) {
                  acc[key] = {
                    ...curr,
                    QuantityCartons: parseInt(curr.QuantityCartons),
                  };
                } else {
                  acc[key].QuantityCartons += parseInt(curr.QuantityCartons);
                }
                return acc;
              }, {})
            );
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
    async polonyaStok() {
      this.kriterler1 = {
        queryKey: "UcantayIstirakPolonyaStoklar",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);

            this.polonyaStoklar = Object.values(
              satirlar.reduce((acc, curr) => {
                const key = curr.Materialnumber;
                if (!acc[key]) {
                  acc[key] = {
                    ...curr,
                    QuantityCartons: parseInt(curr.QuantityCartons),
                  };
                } else {
                  acc[key].QuantityCartons += parseInt(curr.QuantityCartons);
                }
                return acc;
              }, {})
            );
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
    async ingiltereSoap(satirlar) {
      var uzakKaynakCalistirmaIstegi = {
        ApiRequestType: 0, //0 POST //1 GET
        ResourceKey: "ingiltereUcantaySOAP", //Talep Gönderen Firmanın Hangi Kaynağı
        DataList: [], //Burada talep için gerekli parametreleri veriyoruz.
      };

      //Bu isteğin iskeleti içindeki @RowValues kısmına ekleme yapılacak.
      var reqDataValue =
        '<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:sap-com:document:sap:rfc:functions">' +
        "<soapenv:Header/>" +
        " <soapenv:Body>" +
        "<urn:ZKR_SAP_TO_UCT2>" +
        "<MATNR_LIST>" +
        "@RowValues" +
        "</MATNR_LIST>" +
        " </urn:ZKR_SAP_TO_UCT2>" +
        "</soapenv:Body>" +
        "</soapenv:Envelope>";
      //iskeletin RowValues kısmına gelecek değerin iskeleti.
      var reqDataRowValue = "<item>" + "<MATNR>@Parameter</MATNR>" + "</item>";

      satirlar.forEach((item) => {
        //reftexT05 İngiltere için olan alan parametre sayfasından görüntülenebilir.
        if (item.reftexT05 != null && item.reftexT05 != "") {
          var row1 = reqDataRowValue.replace(
            "@Parameter",
            ("00000000000000000" + item.reftexT05.trim()).substr(-18)
          );
          reqDataValue = reqDataValue.replace(
            "@RowValues",
            row1 + " @RowValues"
          );
        }
      });

      //TEKLİ EKLEME
      reqDataValue = reqDataValue.replace("@RowValues", "");

      //ÇOKLU EKLEME Static dinamik bir ekleme gerekirse for gibi yada seçilenler için gibi olacaksa istek onuda yaparım.
      //reqDataValue = reqDataRowValue.replace("@RowValues",row1+ " "+row2);

      uzakKaynakCalistirmaIstegi.DataList.push({
        Key: "ReqData",
        Value: reqDataValue,
      });

      uzakKaynakCalistirmaIstegi.DataList.push({
        Key: "UrlPath",
        Value:
          "sap/bc/srt/rfc/sap/zkr_sap_to_uct2_ws/500/zkr_sap_to_uct2_ws/zkr_sap_to_uct2_ws_binding",
      });

      uzakKaynakCalistirmaIstegi.DataList.push({
        Key: "SOAPAction",
        Value: "",
      });

      try {
        var soapResult = await this.$http.post(
          "Resource/Rc",
          uzakKaynakCalistirmaIstegi
        );

        var cleanJson = convert.xml2js(soapResult.data, {
          compact: true,
          trim: true,
          nativeType: true,
        });

        var ZKR_SAP_TO_UCT_TT01 =
          cleanJson["soap-env:Envelope"]["soap-env:Body"][
            "n0:ZKR_SAP_TO_UCT2Response"
          ]["ZKR_SAP_TO_UCT_TT01"];

        var ZKR_SAP_TO_UCT_TT02 =
          cleanJson["soap-env:Envelope"]["soap-env:Body"][
            "n0:ZKR_SAP_TO_UCT2Response"
          ]["ZKR_SAP_TO_UCT_TT02"];

        var ZKR_SAP_TO_UCT_TT01Satirlari = [];
        ZKR_SAP_TO_UCT_TT01.item.forEach((or) => {
          const satir = {
            TARIH: or.FKDAT._text,
            MIKTAR: or.FKIMG._text,
            EVRAKNO: or.KUNNR._text,
            AD: or.MAKTX._text,
            KOD: or.MATNR._text,
            MUSTERI: or.NAME1._text,
            BIRIM: or.VRKME._text,
          };
          ZKR_SAP_TO_UCT_TT01Satirlari.push(satir);
        });

        var ZKR_SAP_TO_UCT_TT02Satirlari = [];
        ZKR_SAP_TO_UCT_TT02.item.forEach((or) => {
          const satir = {
            MIKTAR: or.LABST._text - or.OMENG._text,
            AD: or.MAKTX._text,
            KOD: or.MATNR._text,
            BIRIM: or.MEINS._text,
            SURE: or.SURE._text,
          };
          ZKR_SAP_TO_UCT_TT02Satirlari.push(satir);
        });

        this.ingiltereStoklar = ZKR_SAP_TO_UCT_TT02Satirlari;
        this.ingiltereSatislar = ZKR_SAP_TO_UCT_TT01Satirlari;
      } catch (e) {
        console.log("HATAAA");
        this.$vs.notify({
          title: "Hata",
          text: "İngiltere Bilgilerine Ulaşılamıyor Lütfen 5 DK Sonra Tekrar Deneyiniz..!",
          color: "red",
          position: "top-center",
        });
        console.log(e);
      }
    },
    async raporGuncelle() {
      var jsonData = JSON.stringify(this.dataSource);
      // console.log(this.dataSource);
      let newRecordRequest = {
        id: this.updateId,
        REFTEXT01: "RAPORSONUCU",
        REFTEXT02: "ISTIRAKLERSATISSTOKRAPORKAYDI",
        REFTEXT03: jsonData,
        REFTEXT04: new Date(),
        REFTEXT05: "",
        REFTEXT06: "",
        REFTEXT07: "",
        REFTEXT08: "",
        REFTEXT09: "",
        REFTEXT10: "",
      };

      this.$http
        .put("GenelAmacli/Update", newRecordRequest)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Güncellendi.",
            color: "success",
            position: "bottom-right",
          });
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async selectList() {
      this.$vs.loading();
      try {
        var response = await this.$http.get(
          "GenelAmacli/GetByRef02?ref01=RAPORSONUCU&ref02=ISTIRAKLERSATISSTOKRAPORKAYDI"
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
            position: "top-center",
          });
        }
        this.$vs.loading.close();
      } catch (e) {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text: "Bir sorun oluştu lütfen daha sonra tekrar deneyiniz.",
          color: "danger",
          position: "top-center",
        });
      }
    },
  },
};
</script>

<style></style>
