<template>
  <div style="margin-top:-15px">
    <vs-tabs>
      <vs-tab label="İngiltere Stoklar">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-10/12"></div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-button color="success" class="w-full" @click="listele()">Listele</vs-button>
          </div>
        </div>
        <div class="vx-row mt-3">
          <div class="vx-col w-full">
            <DxDataGrid
              :data-source="dataSource"
              height="83vh"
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
              <DxPager :show-page-size-selector="true" allowed-page-sizes="0" :show-info="true" />
              <DxSummary>
                <DxTotalItem column="createDate" summary-type="sum" value-format="#00.00.00" />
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
                <div>{{ data.data.KOD + " " + data.data.KOD2 + " " + data.data.KOD3 }}</div>
              </template>
            </DxDataGrid>
          </div>
        </div>
      </vs-tab>
      <vs-tab label="İngiltere Satışlar">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-10/12"></div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-button color="success" class="w-full" @click="listele()">Listele</vs-button>
          </div>
        </div>
        <div class="vx-row mt-3">
          <div class="vx-col w-full">
            <DxDataGrid
              :data-source="dataSource2"
              height="83vh"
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
              <DxPager :show-page-size-selector="true" allowed-page-sizes="0" :show-info="true" />
              <DxSummary>
                <DxTotalItem column="createDate" summary-type="sum" value-format="#00.00.00" />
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
                <div>{{ data.data.KOD + " " + data.data.KOD2 + " " + data.data.KOD3 }}</div>
              </template>
            </DxDataGrid>
          </div>
        </div>
      </vs-tab>
    </vs-tabs>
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
      tabIndex: 0,
      checkBoxesMode: "always",
      columns: [
        { dataField: "MATNR[_text]", caption: "Ürün Kodu" },
        { dataField: "MAKTX[_text]", caption: "Ürün Adı" },
        { dataField: "LABST[_text]", caption: "LABST" },
        { dataField: "MEINS[_text]", caption: "MEINS" },
        { dataField: "OMENG[_text]", caption: "OMENG" }
      ],
      columns2: [
        { dataField: "MATNR[_text]", caption: "Ürün Kodu" },
        { dataField: "MAKTX[_text]", caption: "Ürün Adı" },
        { dataField: "NAME1[_text]", caption: "Firma Adı" },
        { dataField: "KUNNR[_text]", caption: "KUNNR" },
        { dataField: "FKIMG[_text]", caption: "FKIMG" },
        { dataField: "VRKME[_text]", caption: "VRKME" },
        { dataField: "FKDAT[_text]", caption: "FKDAT" }
      ],

      dataSource: null,
      dataSource2: null
    };
  },
  methods: {
    async listele() {
      //Uçantay IN için kodlar çekilir kriter olarak verilir
      this.$vs.loading();
      var responseParam1 = await this.$http.get(
        "GenelAmacli/GetByRef01In?ref01=IstiraklerStokDevirRaporu"
      );
      //Parametrelerin hepsi çekilir
      var responseData = await this.$http.get(
        "GenelAmacli/GetByRef01?ref01=IstiraklerStokDevirRaporu"
      );
      this.kriterler1 = {
        metin1: responseParam1.data,
        queryKey: "UcantayIstiraklerIcinStoklar"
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

      this.$vs.loading.close();

      await this.ingiltereSoap(responseData.data);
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

        var ZKR_SAP_TO_UCT_TT02 =
          cleanJson["soap-env:Envelope"]["soap-env:Body"][
            "n0:ZKR_SAP_TO_UCT2Response"
          ]["ZKR_SAP_TO_UCT_TT02"];

        this.dataSource = ZKR_SAP_TO_UCT_TT02.item;
        this.dataSource2 = ZKR_SAP_TO_UCT_TT01.item;
      } catch (e) {
        console.log("HATAAA");
        console.log(e);
      }
    }
  }
};
</script>
 