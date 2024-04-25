<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-10/12"></div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button id="myButton" color="success" class="w-full" @click="listele()">Listele</vs-button>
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
          width="100%"
          height="650px"
          :word-wrap-enabled="true"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          column-resizing-mode="widget"
          @exporting="onExporting"
        >
          <DxFilterRow :visible="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxGrouping :auto-expand-all="true" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxPaging :enabled="false" />
          <DxColumn data-field="ID" caption="ID" :visible="false" />

          <DxColumn
            data-field="BOLGE_YONETICISI"
            caption="Bölge Yöneticisi"
            alignment="center"
            :width="120"
            :allow-editing="false"
            :visible="true"
          />

          <DxColumn
            data-field="SISNET_BAYI_ID"
            caption="Bayi Id"
            alignment="center"
            :width="120"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="SAP_BAYI_KODU"
            caption="Bayi Kod"
            alignment="center"
            :width="120"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="BAYI_ADI"
            caption="Bayi Ad"
            alignment="center"
            :width="120"
            :allow-editing="false"
            :visible="true"
          />

          <DxColumn
            data-field="PLASIYER_ID"
            caption="Plasiyer Id"
            alignment="center"
            :width="120"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="PLASIYER_ADI"
            caption="Plasiyer Ad"
            alignment="center"
            :width="120"
            :allow-editing="false"
            :visible="true"
          />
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
  DxItem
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
  DxAsyncRule
} from "devextreme-vue/validator";
import vSelect from "vue-select";
import ozelLoading from "../../components/ozelLoading";

var convert = require("xml-js");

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
      ingiltereSatislar: null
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
              if (gridCell.column.dataField == "OZEL2") {
                excelCell.value = Math.round(gridCell.data.SISTEMHIZ / 3)
                  .toFixed(0)
                  .toLocaleString();

                if (
                  Math.round(gridCell.data.SISTEMHIZ / 3) < 30 &&
                  Math.round(gridCell.data.SISTEMHIZ / 3) > 1
                ) {
                  excelCell.font = {
                    color: { argb: "FF008000" },
                    fgColor: { argb: "FF00FA9A" }
                  };
                }

                if (
                  Math.round(gridCell.data.SISTEMHIZ / 3) >= 30 &&
                  Math.round(gridCell.data.SISTEMHIZ / 3) < 45
                ) {
                  excelCell.font = {
                    color: { argb: "FFD2691E" },
                    fgColor: { argb: "FFFFF8DC" }
                  };
                }
                if (Math.round(gridCell.data.SISTEMHIZ / 3) >= 45) {
                  excelCell.font = {
                    color: { argb: "FFFF0000" },
                    fgColor: { argb: "FFFFC0CB" }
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
              if (gridCell.column.dataField == "SISTEMSTOK") {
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
      return row.MIKTAR + row.SISTEMSTOK + row.SISNETSTOK;
    },

    async listele() {
      var stepBar = ozelLoading.vsfunction({
        stepList: [
          "Uçantay Verileri Getiriliyor",
          "İngiltere Stoklar ve Satışlar Getiriliyor",
          "Veriler Hazırlanıyor"
        ],
        type: "corners"
      });
      stepBar.$data.activeStep = 0;

      //Uçantay IN için kodlar çekilir kriter olarak verilir
      var responseData = await this.$http.get(
        "GenelAmacli/GetByRef01?ref01=IstiraklerStokDevirRaporu"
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
      await this.ingiltereSoap(responseData.data);

      satirlar.forEach(or => {
        or.SISTEMSTOK = 0;
        or.SISNETSTOK = 0;
        or.SISTEMHIZ = 0;
        or.SISNETHIZ = 0;

        this.sistemStoklar
          .filter(
            s =>
              s.KOD == or.KOD ||
              s.KOD == or.KOD2 ||
              s.KOD == or.KOD3 ||
              s.KOD == or.KOD4 ||
              s.KOD == or.KOD5
          )
          .forEach(item => (or.SISTEMSTOK += item.MIKTAR));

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

        this.sistemSatislar
          .filter(
            s =>
              s.KOD == or.KOD ||
              s.KOD == or.KOD2 ||
              s.KOD == or.KOD3 ||
              s.KOD == or.KOD4 ||
              s.KOD == or.KOD5
          )
          .forEach(item => (or.SISTEMHIZ += item.MIKTAR));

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

      this.dataSource = satirlar;

      // this.raporGuncelle();
    },
    async ingiltereSoap(satirlar) {
      var uzakKaynakCalistirmaIstegi = {
        ApiRequestType: 0, //0 POST //1 GET
        ResourceKey: "ingiltereUcantaySOAP", //Talep Gönderen Firmanın Hangi Kaynağı
        DataList: [] //Burada talep için gerekli parametreleri veriyoruz.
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

      satirlar.forEach(item => {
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
        Value: reqDataValue
      });

      uzakKaynakCalistirmaIstegi.DataList.push({
        Key: "UrlPath",
        Value:
          "sap/bc/srt/rfc/sap/zkr_sap_to_uct2_ws/500/zkr_sap_to_uct2_ws/zkr_sap_to_uct2_ws_binding"
      });

      uzakKaynakCalistirmaIstegi.DataList.push({
        Key: "SOAPAction",
        Value: ""
      });
      try {
        var soapResult = await this.$http.post(
          "Resource/Rc",
          uzakKaynakCalistirmaIstegi
        );

        var cleanJson = convert.xml2js(soapResult.data, {
          compact: true,
          trim: true,
          nativeType: true
        });
        var ZKR_SAP_TO_UCT_TT01 =
          cleanJson["soap-env:Envelope"]["soap-env:Body"][
            "n0:ZKR_SAP_TO_UCT2Response"
          ]["ZKR_SAP_TO_UCT_TT01"];
        console.log("ZKR_SAP_TO_UCT_TT01", ZKR_SAP_TO_UCT_TT01);

        var ZKR_SAP_TO_UCT_TT02 =
          cleanJson["soap-env:Envelope"]["soap-env:Body"][
            "n0:ZKR_SAP_TO_UCT2Response"
          ]["ZKR_SAP_TO_UCT_TT02"];

        console.log("ZKR_SAP_TO_UCT_TT02", ZKR_SAP_TO_UCT_TT02);

        var ZKR_SAP_TO_UCT_TT01Satirlari = [];
        ZKR_SAP_TO_UCT_TT01.item.forEach(or => {
          const satir = {
            TARIH: or.FKDAT._text,
            MIKTAR: or.FKIMG._text,
            EVRAKNO: or.KUNNR._text,
            AD: or.MAKTX._text,
            KOD: or.MATNR._text,
            MUSTERI: or.NAME1._text,
            BIRIM: or.VRKME._text
          };
          ZKR_SAP_TO_UCT_TT01Satirlari.push(satir);
        });

        var ZKR_SAP_TO_UCT_TT02Satirlari = [];
        ZKR_SAP_TO_UCT_TT02.item.forEach(or => {
          const satir = {
            MIKTAR: or.LABST._text - or.OMENG._text,
            AD: or.MAKTX._text,
            KOD: or.MATNR._text,
            BIRIM: or.MEINS._text
          };
          ZKR_SAP_TO_UCT_TT02Satirlari.push(satir);
        });

        this.ingiltereStoklar = ZKR_SAP_TO_UCT_TT02Satirlari;
        this.ingiltereSatislar = ZKR_SAP_TO_UCT_TT01Satirlari;
      } catch (e) {
        console.log("HATAAA");
        console.log(e);
      }
    }
  }
};
</script>

<style>
</style>