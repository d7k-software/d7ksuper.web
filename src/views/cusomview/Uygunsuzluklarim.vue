<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full">
        <span>Tarih Aralığı Seçiniz</span>
      </div>
      <div class="vx-col w-full">
        <Datepicker range v-model="selectedDate" @change="dateRangeChange" />
      </div>
    </div>
    <div class="vx-row" style="margin-top: 1%">
      <div class="vx-col w-full">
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
          @exporting="onExporting"
          height="67vh"
        >
          <DxStateStoring
            :enabled="true"
            type="custom"
            storage-key="storage"
            :customSave="saveLayout"
          />
          <DxPaging :page-size="10" />
          <DxPager
            :show-page-size-selector="true"
            allowed-page-sizes="10"
            :show-info="true"
          />
          <DxScrolling column-rendering-mode="virtual" />

          <DxColumnFixing :enabled="true" />
          <DxColumnChooser :enabled="true" />
          <DxGroupPanel :visible="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxGrouping :auto-expand-all="true" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxMasterDetail :enabled="isMaster" template="masterDetailTemplate" />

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
              <vs-button
                :style="`padding: 0.15rem 0.15rem !important;margin-top:5px;padding-left: 0px !important;background-color: primary !important;width: 40px;display: ${data.data.cevap}`"
                @click="cevapClick(data)"
              >
                <vx-tooltip
                  text="Cevapla"
                  style="text-align: center; margin: auto"
                >
                  <vs-avatar
                    style="height: 100%"
                    icon-pack="feather"
                    icon="icon-edit"
                  />
                </vx-tooltip>
              </vs-button>
            </div>
          </template>

          <template #masterDetailTemplate="{ data }" v-if="isMaster">
            <unsibilityImageView :Id="data.data.id" />
          </template>
        </DxDataGrid>
      </div>
    </div>
    <vs-popup
      class="holamundo"
      title="Uygunsuzluk Cevapla"
      :active.sync="popupAsnwer"
    >
      <div class="vx-col w-full">
        <vs-textarea
          label="Cevaplama Alanı"
          v-model="addAnswerRequest.Answer"
        />
        <vs-button
          class="w-full"
          color="success"
          type="border"
          @click="cevapKaydet()"
          >KAYDET</vs-button
        >
      </div>
    </vs-popup>
  </div>
</template>

<style scoped>
.right {
  float: right;
}
</style>

<script>
import {
  DxDataGrid,
  DxColumn,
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
  DxSorting,
  DxPaging,
  DxSummary,
  DxTotalItem,
  DxScrolling,
} from "devextreme-vue/data-grid";
import { exportDataGrid } from "devextreme/excel_exporter";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
import DxButton from "devextreme-vue/button";
import CrmAdded from "../cusomview/crmAdded";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import "vue-datepicker-ui/lib/vuedatepickerui.css";
import VueDatepickerUi from "vue-datepicker-ui";

import _etiket from "../../components/etiket";
import notify from "devextreme/ui/notify";
import unsibilityImageView from "./unsibilityImageView";
import moment from "moment";
export default {
  props: ["comp"],
  components: {
    unsibilityImageView,
    DxPopup,
    DxScrollView,
    DxSorting,
    DxButton,
    DxDataGrid,
    DxColumn,
    DxExport,
    DxSelection,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxLoadPanel,
    DxMasterDetail,
    "crm-added": CrmAdded,
    DxColumnFixing,
    DxStateStoring,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxPaging,
    Datepicker: VueDatepickerUi,
    DxSummary,
    DxTotalItem,
    DxScrolling,
    notify,
    moment,
  },
  data() {
    return {
      user: null,
      selectedDate: [
        new Date(new Date().getTime() - 120 * 24 * 60 * 60 * 1000),
        new Date(new Date().getTime()),
      ],
      columns: [
        { dataField: "id", caption: "Referans" },
        { dataField: "sayacNo", caption: "Sayaç No" },
        { dataField: "orderDate", caption: "Sipariş Tarihi" },
        { dataField: "orderNo", caption: "Sipariş Numarası" },
        { dataField: "customerCode", caption: "Müşteri Kodu" },
        { dataField: "customerName", caption: "Müşteri Adı" },
        { dataField: "stockCode", caption: "Ürün Kodu" },
        { dataField: "stockName", caption: "Ürün Adı" },
        { dataField: "createdUser", caption: "Oluşturan Kişi" },
        { dataField: "errorDefinition", caption: "Hata Açıklaması" },
        { dataField: "categoryOneItems.name", caption: "Kategori" },
        { dataField: "categoryTwoItems.name", caption: "Kategori 2" },
        { dataField: "nitelik.name", caption: "Nitelik" },
        { dataField: "section.sectionName", caption: "Section" },
        { dataField: "sourceOfError.name", caption: "Hata Kaynağı" },
        { dataField: "responsive", caption: "Cevap Veren" },
        { dataField: "answer", caption: "Cevap" },
        { dataField: "onay1", caption: "Onay Durumu" },
        { dataField: "redAciklama", caption: "Red Açıklaması" },
        { dataField: "asamalar", caption: "Aşamalar" },
        { dataField: "createDate", caption: "Tarih", dataType: "date" },

        {
          dataField: "button",
          caption: "",
          dataType: "string",
          width: 90,
          visible: true,
          fixed: true,
          fixedPosition: "right",
          cellTemplate: "writerowcell",
        },
      ],
      cevapGor: "block",
      dataSource: null,
      isMaster: false,
      popupAsnwer: false,

      addAnswerRequest: {
        Answer: "",
        Id: "",
        Responsive: "",
        answerDate: "",
      },
    };
  },
  methods: {
    async cevapClick(data) {
      //console.log(data.data);
      var testDate = new Date(new Date().getTime());
      this.addAnswerRequest.answerDate =
        moment(testDate).format("DD/MM/YYYY HH:MM");
      this.popupAsnwer = true;
      var users = JSON.parse(localStorage.getItem("UserData"));
      //console.log(users.fullName);
      this.addAnswerRequest.Responsive = users.fullName;
      this.addAnswerRequest.Id = data.data.id;
      //console.log(this.addAnswerRequest);
    },
    async cevapKaydet() {
      if (
        this.addAnswerRequest.Answer == null ||
        this.addAnswerRequest.Answer == ""
      ) {
        notify("Cevap Boş olamaz !", "error", 1000);
        return;
      }
      this.$vs.loading();
      var response = await this.$http.post(
        "v2/Unsuitability/CreateAnswer",
        this.addAnswerRequest
      );
      var oldData = this.dataSource;
      oldData.forEach((or) => {
        if (or.id == this.addAnswerRequest.Id) {
          or.responsive = this.addAnswerRequest.Responsive;
          or.answer = this.addAnswerRequest.Answer;
          or.cevap = "none";
        }
      });
      this.dataSource = oldData;
      this.popupAsnwer = false;
      notify(response.data.message, "success", 1000);
      this.$vs.loading.close();
    },
    onExporting(e) {
      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet("Data");
      exportDataGrid({
        component: e.component,
        worksheet: worksheet,
        autoFilterEnabled: true,
      }).then(function () {
        workbook.xlsx.writeBuffer().then(function (buffer) {
          saveAs(
            new Blob([buffer], {
              type: "application/octet-stream",
            }),
            "DataGrid.xlsx"
          );
        });
      });
      e.cancel = true;
    },

    async dateRangeChange() {
      // tarih aralığının değişmesi ile tekrar init datayı basıyorum ekrana
      await this.initData();
    },

    async initData() {
      this.$vs.loading();
      var users = JSON.parse(localStorage.getItem("UserData"));
      try {
        var response = await this.$http.get(
          "v2/Unsuitability/GetUnsuitabilitiesSection"
        );

        if (response.data.data.length == 0) {
          notify("Bölümünüze Açılmış Uygunsuzluk Bulunamadı", "error", 2000);
          this.$vs.loading.close();
          return;
        }
        // iki tarih aralığı ile datayı filtreliyorum.
        var listData = response.data.data.filter(
          (s) =>
            new Date(s.createDate) >= this.selectedDate[0] &&
            new Date(s.createDate) <= this.selectedDate[1]
        );

        listData.forEach((or) => {
          if (or.answer == null || or.answer == "") {
            or.cevap = "block";
          } else {
            or.cevap = "none";
          }
        });

        this.dataSource = listData;

        var settings = await this.$http.get(
          "v1/UserSetting/GetSettingByComponentKey?componentKey=" +
            this.comp.key
        );

        var columsData = settings.data.data.settingText;
        if (columsData != "") {
          this.columns = eval(columsData);
        }

        this.isMaster = true;
        this.$vs.loading.close();

        notify("Bölümünüze Açılmış Uygunsuzluklar Yüklendi.", "success", 2000);
      } catch (error) {
        this.$vs.loading.close();
        notify("Bölümünüze Açılmış Uygunsuzluk Bulunamadı", "error", 2000);
        return;
      }
    },
    async saveLayout(state) {
      state.columns.forEach((element) => {
        var column_custom_ref = this.columns.filter(
          (x) => x.dataField == element.dataField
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
      var compId = this.comp.key; //this.$route.params.paramsId;
      var request = {
        userId: "0",
        componentKey: compId,
        settingText: JSON.stringify(state.columns),
      };
      var response = await this.$http.post(
        "v1/UserSetting/AddSettingByComponent",
        request
      );
    },

    async etiketGetir(etiketAdi) {
      var response = await this.$http.get(
        "v1/User/GetLabel?key=uygunsuzlukyaz"
      );

      if (response.status == 200) {
        var etiketMetni = response.data.data.labelData;

        return etiketMetni;
      } else {
        return "HATA";
      }
    },
    async etiketeGonder(etiket, data) {
      etiket = etiket.replaceAll(
        "{{unsuitability.customerName}}",
        data.customerName
      );
      etiket = etiket.replaceAll(
        "{{unsuitability.createDate}}",
        data.createDate.substring(0, 10)
      );
      etiket = etiket.replaceAll("{{unsuitability.id}}", data.id);
      etiket = etiket.replaceAll(
        "{{unsuitability.nitelik}}",
        data.nitelik.name
      );
      etiket = etiket.replaceAll(
        "{{sourceError.name}}",
        data.sourceOfError.name
      );
      etiket = etiket.replaceAll(
        "{{unsuitability.errorDefinition}}",
        data.errorDefinition
      );

      etiket = etiket.replaceAll(
        "{{cevapveren}}",
        data.responsive == null ? "" : data.responsive
      );
      etiket = etiket.replaceAll(
        "{{unsuitability.cevap}}",
        data.answer == null ? "" : data.answer
      );
      etiket = etiket.replaceAll(
        "{{unsuitability.stockCode}}",
        data.stockCode == null ? "" : data.stockCode
      );
      etiket = etiket.replaceAll(
        "{{unsuitability.stockName}}",
        data.stockName == null ? "" : data.stockName
      );

      var firmSelected = this.users.firmSelected.split(" - ");

      var images = await axios.get(
        `https://document.d7ksuper.com/api/ApiDocument/getDocumentsById?gelenId=${data.id}&uygulamaAdi=Uygunsuzluk&firmaAdi=${firmSelected[1]}`
      );

      var safimage = `<a href="#" target="blank"  style="width:90px;padding:5px;"><img src="@documentname" style="width:100%;height: 100%;"/></a>`;
      var orgu = "";
      if (images !== null) {
        images.data.forEach((item) => {
          orgu = orgu + safimage.replace("@documentname", item.DocumentName);
        });
      }
      etiket = etiket.replaceAll("@refdocumentimagesatag", orgu);

      return etiket;
    },
    async yazdirClick(data) {
      var etiket = await this.etiketGetir(data.data);

      var printContent = await this.etiketeGonder(etiket, data.data);

      var disp_setting =
        "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
      var myWindow = window.open("", "", disp_setting);
      myWindow.document.open();
      myWindow.document.write(printContent);
      myWindow.document.close();
      myWindow.focus();
      setTimeout(function () {
        myWindow.print();
        myWindow.close();
      }, 500);
    },
  },
  async created() {
    this.initData();
    this.users = JSON.parse(localStorage.getItem("UserData"));
  },
};
</script>
<style >
.dx-datagrid-headers .dx-header-row {
  background-color: #f8f8ff;
  color: black;
}
</style>
