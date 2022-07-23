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
      </DxDataGrid>
    </div>
    <div
      class="vx-row w-full"
      style="width: 100%; margin: 0px; padding-bottom: 10px; padding-top: 10px"
    >
      <DxDataGrid
        :data-source="dataSource2"
        width="100%"
        :word-wrap-enabled="false"
        :columns="columns2"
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
        { dataField: "MATNR[_text]", caption: "Ürün Kodu" },
        { dataField: "MAKTX[_text]", caption: "Ürün Adı" },
        { dataField: "LABST[_text]", caption: "LABST" },
        { dataField: "MEINS[_text]", caption: "MEINS" },
                { dataField: "OMENG[_text]", caption: "OMENG" },

      ],
      columns2: [
        { dataField: "MATNR[_text]", caption: "Ürün Kodu" },
        { dataField: "MAKTX[_text]", caption: "Ürün Adı" },
        { dataField: "NAME1[_text]", caption: "Firma Adı" },
        { dataField: "KUNNR[_text]", caption: "KUNNR" },
        { dataField: "FKIMG[_text]", caption: "FKIMG" },
        { dataField: "VRKME[_text]", caption: "VRKME" },
        { dataField: "FKDAT[_text]", caption: "FKDAT" },
      ],

      dataSource: null,
    };
  },

  methods: {
    calcRowKod(row) {
      console.log(row);
      return row.KOD + row.KOD2 + row.KOD3;
    },
    async listele() {
      this.$vs.loading();


      var responseParam1 = await this.$http.get(
        "GenelAmacli/GetByRef01In?ref01=UcantaySisnetSistemStokDevirRaporu"
      );

      this.kriterler1 = {
        metin1: responseParam1.data,
        queryKey: "UcantaySisnetSistem10",
      };

      var response = await this.$http.post(

        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var satirlar = JSON.parse(response.data.data.dataJson);

      var responseData = await this.$http.get(
        "GenelAmacli/GetByRef01?ref01=UcantaySisnetSistemStokDevirRaporu"
      );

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
      //this.dataSource = satirlar;
      this.SoapServisiCalistirma(satirlar);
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

        if (item.KOD4 != null && item.KOD4 != "") {
          var row1 = reqDataRowValue.replace(
            "@Parameter",
            ("00000000000000000" + item.KOD4.trim()).substr(-18)
          );
          reqDataValue = reqDataValue.replace(
            "@RowValues",
            row1 + " @RowValues"
          );
        }

        if (item.KOD5 != null && item.KOD5 != "") {
          var row1 = reqDataRowValue.replace(
            "@Parameter",
            ("00000000000000000" + item.KOD5.trim()).substr(-18)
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
      var soapResult = await this.$http.post(
        "Resource/Rc",
        uzakKaynakCalistirmaIstegi
      );

      //console.log(convert.xml2js(soapResult.data));
      //console.log("Çıktıya bakarak buradan objeye erişebiliriz.");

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
      console.log(ZKR_SAP_TO_UCT_TT02.item);
      console.log(ZKR_SAP_TO_UCT_TT01.item);
      this.$vs.loading.close();

      this.dataSource = ZKR_SAP_TO_UCT_TT02.item;
      this.dataSource2 = ZKR_SAP_TO_UCT_TT01.item;
    },
  },
};
</script>
<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
