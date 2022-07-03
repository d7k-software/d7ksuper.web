<template>
  <div class="">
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
        >
          Listele</vs-button
        >
      </div>
    </div>

    <!-- <vs-divider /> -->
    <div
      class="vx-row w-full"
      style="width: 100%; margin: 0px; padding-bottom: 10px; padding-top: 10px"
    >
      <!-- <DxDataGrid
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
      >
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
          <div>
            {{ data.data.KOD + " " + data.data.KOD2 + " " + data.data.KOD3 }}
          </div>
        </template>
      </DxDataGrid> -->

      <!-- <vs-divider /> -->

      <DxDataGrid
        id="gridContainer"
        :data-source="dataSource"
        :show-borders="true"
        :remote-operations="false"
        :column-min-width="50"
        :show-row-lines="true"
        :word-wrap-enabled="true"
      >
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
          :width="90"
          :allow-editing="false"
          :visible="true"
        />
        <DxColumn
          caption="İç Piyasa Kodu"
          alignment="center"
          :allow-editing="false"
          cell-template="writerowcell"
        />
        <template #writerowcell="{ data }">
          <div>
            {{ data.data.KOD + " " + data.data.KOD2 + " " + data.data.KOD3 }}
          </div>
        </template>
        <DxColumn
          data-field="AD"
          caption="Stok Adı"
          :allow-editing="false"
          :visible="true"
        />

        <DxColumn caption="Stoklar" alignment="center">
          <DxColumn
            :width="90"
            format="#,##0"
            alignment="center"
            dataType="number"
            data-field="MIKTAR"
            caption="Uçantay Stok (Logo)"
            :allow-editing="false"
          />
          <DxColumn
            :width="90"
            format="#,##0"
            alignment="center"
            dataType="number"
            data-field="SISTEMSTOK"
            caption="Sistem Paz. Stok (SAP)"
            :allow-editing="false"
          />
          <DxColumn
            :width="90"
            format="#,##0"
            alignment="center"
            dataType="number"
            data-field="SISNETSTOK"
            caption="Sisnet Stok (Vizyoneks)"
            :allow-editing="false"
          />
        </DxColumn>

        <DxColumn
          format="#,##0.00"
          alignment="right"
          dataType="number"
          data-field="TOPLAMSTOK"
          caption="Toplam Stok"
          :allow-editing="false"
          :visible="true"
        />
      </DxDataGrid>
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
var convert = require("xml-js");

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
      checkBoxesMode: "always",
      columns: [
        { dataField: "KOD", caption: "Uçantay Kodu" },
        { dataField: "KANAL", caption: "Kanal" },
        // { dataField: "KOD2", caption: "İç Piyasa Kodu" },
        {
          caption: "İç Piyasa Kodu",
          dataType: "string",

          visible: true,
          cellTemplate: "writerowcell",
        },

        { dataField: "AD", caption: "Stok Adı" },
        { dataField: "MIKTAR", caption: "Uçantay Stok (Logo)" },

        { dataField: "SISTEMSTOK", caption: "Sistem Paz. Stok (SAP)" },
        { dataField: "SISNETSTOK", caption: "Sisnet Stok (Vizyoneks)" },
        { dataField: "TOPLAMSTOK", caption: "Toplam Stok" },
      ],
      sistemStoklar: null,
      sistemSatislar: null,
      sisnetBayiStoklari: null,
      sisnetAracStoklari: null,
      dataSource: null,
    };
  },

  methods: {
    calcRowKod(row) {
      return row.KOD + row.KOD2 + row.KOD3;
    },
    async listele() {
      this.kriterler1 = {
        queryKey: "UcantaySisnetSistem10",
      };

      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      var satirlar = JSON.parse(response.data.data.dataJson);
      await this.SoapServisiCalistirma(satirlar);
      await this.SisnetBayiStoklariOracleIstek();
      await this.SisnetAracStoklariOracleIstek();
      satirlar.forEach((or) => {
        or.SISTEMSTOK = 0;
        or.SISNETSTOK = 0;
        this.sistemStoklar
          .filter(
            (s) => s.KOD == or.KOD || s.KOD == or.KOD2 || s.KOD == or.KOD3
          )
          .forEach((item) => (or.SISTEMSTOK += item.MIKTAR));

        this.sisnetBayiStoklari
          .filter(
            (s) =>
              s.MAMUL_NO == or.KOD ||
              s.MAMUL_NO == or.KOD2 ||
              s.MAMUL_NO == or.KOD3
          )
          .forEach((item) => (or.SISNETSTOK += item.KOLI));

           this.sisnetAracStoklari
          .filter(
            (s) =>
              s.MAMUL_NO == or.KOD ||
              s.MAMUL_NO == or.KOD2 ||
              s.MAMUL_NO == or.KOD3
          )
          .forEach((item) => (or.SISNETSTOK += item.KOLI));
      });

      this.dataSource = satirlar;
    },

    async SoapServisiCalistirma(satirlar) {
      var uzakKaynakCalistirmaIstegi = {
        ApiRequestType: 0, //0 POST //1 GET
        ResourceKey: "SistemPazarlamaSOAP", //Talep Gönderen Firmanın Hangi Kaynağı
        DataList: [], //Burada talep için gerekli parametreleri veriyoruz.
      };

      //Bu isteğin iskeleti içindeki @RowValues kısmına ekleme yapılacak.
      var reqDataValue =
        '<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:sap-com:document:sap:rfc:functions">' +
        "<soapenv:Header/>" +
        " <soapenv:Body>" +
        "<urn:ZKR_SAP_TO_UCT>" +
        "<MATNR_LIST>" +
        "@RowValues" +
        "</MATNR_LIST>" +
        " </urn:ZKR_SAP_TO_UCT>" +
        "</soapenv:Body>" +
        "</soapenv:Envelope>";
      //iskeletin RowValues kısmına gelecek değerin iskeleti.
      var reqDataRowValue = "<item>" + "<MATNR>@Parameter</MATNR>" + "</item>";

      satirlar.forEach((item) => {
        if (item.KOD != null && item.KOD != "") {
          var row1 = reqDataRowValue.replace(
            "@Parameter",
            ("00000000000000000" + item.KOD.trim()).substr(-18)
          );

          reqDataValue = reqDataValue.replace(
            "@RowValues",
            row1 + " @RowValues"
          );
        }

        if (item.KOD2 != null && item.KOD2 != "") {
          var row1 = reqDataRowValue.replace(
            "@Parameter",
            ("00000000000000000" + item.KOD2.trim()).substr(-18)
          );
          reqDataValue = reqDataValue.replace(
            "@RowValues",
            row1 + " @RowValues"
          );
        }

        if (item.KOD3 != null && item.KOD3 != "") {
          var row1 = reqDataRowValue.replace(
            "@Parameter",
            ("00000000000000000" + item.KOD3.trim()).substr(-18)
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
      }); //Burada SOAP için gidecek isteğin datası

      uzakKaynakCalistirmaIstegi.DataList.push({
        Key: "UrlPath",
        Value:
          "sap/bc/srt/rfc/sap/zkr_sap_to_uct_ws/100/zkr_sap_to_uct_ws/zkr_sap_to_uct_ws_binding",
      }); //Burada hedef controller vermek gibi çünkü sistemdeki url ana url buda devamı olamlı

      uzakKaynakCalistirmaIstegi.DataList.push({
        Key: "SOAPAction",
        Value: "",
      });
      try {
        this.$vs.loading();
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
            "n0:ZKR_SAP_TO_UCTResponse"
          ]["ZKR_SAP_TO_UCT_TT01"];

        var ZKR_SAP_TO_UCT_TT02 =
          cleanJson["soap-env:Envelope"]["soap-env:Body"][
            "n0:ZKR_SAP_TO_UCTResponse"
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
            MIKTAR: or.LABST._text,
            AD: or.MAKTX._text,
            KOD: or.MATNR._text,
            BIRIM: or.MEINS._text,
          };
          ZKR_SAP_TO_UCT_TT02Satirlari.push(satir);
        });

        this.$vs.loading.close();

        this.sistemStoklar = ZKR_SAP_TO_UCT_TT02Satirlari;
        this.sistemSatislar = ZKR_SAP_TO_UCT_TT01Satirlari;
      } catch (e) {
        this.$vs.loading.close();
        console.log(e);
      }
    },

    async SisnetBayiStoklariOracleIstek() {
      this.$vs.loading();
      var uzakKaynakCalistirmaIstegi = {
        ApiRequestType: 1, //0 POST //1 GET
        ResourceKey: "CozbiOracle", //Talep Gönderen Firmanın Hangi Kaynağı
        DataList: [], //Burada talep için gerekli parametreleri veriyoruz.
      };
      uzakKaynakCalistirmaIstegi.DataList.push({
        Key: "QueryKey",
        Value: "UcantaySisnetSistem35",
      });

      var sqlResult = await this.$http.post(
        "Resource/Rc",
        uzakKaynakCalistirmaIstegi
      );
      this.sisnetBayiStoklari = sqlResult.data;
      this.$vs.loading.close();
    },
    async SisnetAracStoklariOracleIstek() {
      this.$vs.loading();
      var uzakKaynakCalistirmaIstegi = {
        ApiRequestType: 1, //0 POST //1 GET
        ResourceKey: "CozbiOracle", //Talep Gönderen Firmanın Hangi Kaynağı
        DataList: [], //Burada talep için gerekli parametreleri veriyoruz.
      };
      uzakKaynakCalistirmaIstegi.DataList.push({
        Key: "QueryKey",
        Value: "UcantaySisnetSistem36",
      });

      var sqlResult = await this.$http.post(
        "Resource/Rc",
        uzakKaynakCalistirmaIstegi
      );
      this.sisnetAracStoklari = sqlResult.data;
      this.$vs.loading.close();
    },
  },
  async created() {
    //this.OracleIstek();
    //this.SoapServisiCalistirma();
  },
};
</script>
<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
