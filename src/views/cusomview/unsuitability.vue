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
          :columns="columns"
          :word-wrap-enabled="false"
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
          key-expr="id"
          height="67vh"
        >
          <DxStateStoring
            :enabled="false"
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
          <DxMasterDetail :enabled="isMaster" template="masterDetailTemplate" />

          <template #writerowcell="{ data }">
            <div class="row">
              <div class="vx-col w-full lg:w-1/3 mt-3 ">
                <vs-button
                class="ml-3"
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
              </div>
              <div class="vx-col w-full lg:w-1/3">
                <vs-button
                 class="ml-2"
                color="success"
                :style="`padding: 0.15rem 2rem !important;margin-top:10px; padding-left: 0px !important;width: 40px;display: ${cevapVer}`"
                v-if="
                  data.data.onay1 == null ||
                  data.data.answer == answerdata ||
                  data.data.onay1 != onay
                "
                @click="onayButton(data)"
              >
                <vx-tooltip
                  text="Durumunu Değiştir"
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
              <div class="vx-col w-full lg:w-1/3"> 
                
              <vs-button
                color="danger"
                :style="`padding: 0.15rem 2rem !important;margin-top:10px; padding-left: 0px !important;width: 40px;display: ${cevapVer}`"
                @click="silUygunsuzluk(data)"
              >
                <vx-tooltip
                  text="Uygunsuzluk Sil"
                  style="text-align: center; margin: auto"
                >
                  <vs-avatar
                    style="height: 100%"
                    icon-pack="feather"
                    icon="icon-delete"
                  />
                </vx-tooltip>
              </vs-button>
              </div>
              

            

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
      title="Uygunsuzluk Onayla"
      :active.sync="popupOnay"
    >
      <div class="vx-col w-full">
        <vs-select
          autocomplete
          class="selectExample w-full"
          v-model="requestOnay.onay1"
          style="margin-bottom: 30px"
        >
          <vs-select-item
            class="selectExample w-full"
            :key="index"
            :value="item.value"
            :text="item.text"
            v-for="(item, index) in onay1Model"
          />
        </vs-select>
        <vs-textarea
          label="Red Açıklama Alanı"
          v-model="requestOnay.redAciklama"
        />
        <vs-button
          class="w-full"
          color="success"
          type="border"
          @click="onayKaydet()"
          >KAYDET</vs-button
        >
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="popupDeleteQuestion"
      ><div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b> Silme İşlemi Yapmak İstediğinize Emin Misiniz?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="deleteUygunsuzluk(data)"
            >Evet</vs-button
          >
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            class="w-full"
            color="danger"
            type="border"
            @click="closePopup()"
            >Hayır</vs-button
          >
        </div>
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
import axios from "axios";
import notify from "devextreme/ui/notify";
import unsibilityImageView from "./unsibilityImageView";
export default {
  props: ["url", "comp"],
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
    DxSummary,
    DxTotalItem,
    Datepicker: VueDatepickerUi,
    notify,
  },
  data() {
    return {
      answerdata: "",
      onay1Model: [
        { text: "ONAY", value: "ONAY" },
        { text: "RED", value: "RED" },
      ],
      onay: "ONAY",
      requestOnay: {
        Id: "",
        onay1: "",
        redAciklama: "",
      },
      popupOnay: false,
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
        { dataField: "unsuitabilyAmount", caption: "Uygun Olmayan Miktar" },
        { dataField: "amount", caption: "Toplam Miktar" },
        { dataField: "categoryOneItems.name", caption: "Kategori" },
        { dataField: "categoryTwoItems.name", caption: "Kategori 2" },
        { dataField: "nitelik.name", caption: "Nitelik" },
        { dataField: "section.sectionName", caption: "Section" },
        { dataField: "sourceOfError.name", caption: "Hata Kaynağı" },
        { dataField: "responsive", caption: "Cevap Veren" },
        { dataField: "answer", caption: "Cevap" },
        { dataField: "onay1", caption: "Onay Durumu" },
        { dataField: "redAciklama", caption: "Red Açıklaması" },
        { dataField: "asamalar", caption: "Aşamalar", wordWrap: "true" },
        { dataField: "createDate", caption: "Tarih", dataType: "date" },
        {
          visibleIndex: 15,
          dataField: "button",
          caption: "İşlemler",
          dataType: "string",
          width: 180,
          visible: true,
          fixed: true,
          fixedPosition: "right",
          cellTemplate: "writerowcell",
        },
      ],
      popupDeleteQuestion: false,
      dataSource: null,
      isMaster: false,
      cevapVer: "none",
      silinecekId: "",
    };
  },
  methods: {
    silUygunsuzluk(data) {
      this.silinecekId = data.data.id;
      this.popupDeleteQuestion = true;
    },
    closePopup() {
      this.popupDeleteQuestion = false;
    },
    async deleteUygunsuzluk() {
      // console.log(data.data);
      //this.silinecekId = data.data.id;
      this.$vs.loading();
      await this.$http.get(
        "v2/Unsuitability/DeleteUnsuitability?Id=" + this.silinecekId
      );
      notify(
        "Silme İşlemi Başarılı Bir Şekilde Gerçekleştirildi",
        "success",
        600
      );
      this.silinecekId = "";
      this.popupDeleteQuestion = false;
      this.$vs.loading.close();
    },
    async onayKaydet() {
      // console.log(this.requestOnay);
      if (this.requestOnay.Id == null || this.requestOnay.Id == "") {
        notify("Cevap Boş olamaz !", "error", 1000);
        return;
      }
      if (this.requestOnay.onay1 == null || this.requestOnay.onay1 == "") {
        notify("Cevap Boş olamaz !", "error", 1000);
        return;
      }
      this.$vs.loading();

      var response = await this.$http.post(
        "v2/Unsuitability/ApprovalAnswer",
        this.requestOnay
      );
      // Vue & DevExtreme'in değişikliği net görmesi için
      // eski array'i mutasyona uğratmak yerine yeni bir array referansı oluşturuyoruz.
      const newData = this.dataSource.map((or) => {
        if (or.id === this.requestOnay.Id) {
          return {
            ...or,
            onay1: this.requestOnay.onay1,
            redAciklama: this.requestOnay.redAciklama,
          };
        }
        return or;
      });
      this.dataSource = newData;
      this.popupOnay = false;
      this.$vs.loading.close();
      notify(response.data.message, "success", 2000);
    },
    onayButton(data) {
      //console.log(data.data);
      this.popupOnay = true;
      this.requestOnay.Id = data.data.id;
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
    async cevapVermeYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;
          yetkiKontrol.forEach((or) => {
            if (or.key == "UygunsuzlukCevapYetkisi") {
              if (or.value.includes(userData.email)) {
                this.cevapVer = "block";
              }
              if (or.value == userData.email) {
                this.cevapVer = "block";
              }
            }
          });
        });

      return;
    },

    async initData() {
      this.$vs.loading();
      var response = await this.$http.get(this.url);

      // iki tarih aralığı ile datayı filtreliyorum.
      var listData = response.data.data.filter(
        (s) =>
          new Date(s.createDate) >= this.selectedDate[0] &&
          new Date(s.createDate) <= this.selectedDate[1]
      );
      listData.forEach((element) => {
        if (element.asamalar != null) {
          if (element.asamalar.includes("||")) {
            if (element.asamalar.length > 0) {
              element.asamalar = element.asamalar.replace("||", "\r\n");
            }
          }
          if (element.asamalar.includes("||")) {
            if (element.asamalar.length > 0) {
              element.asamalar = element.asamalar.replace("||", "\r\n");
            }
          }
        }
      });

      this.dataSource = listData;
      var settings = await this.$http.get(
        "v1/UserSetting/GetSettingByComponentKey?componentKey=" + this.comp.key
      );

      var columsData = settings.data.data.settingText;
      if (columsData != "") {
        this.columns = eval(columsData);
      }

      this.isMaster = true;
      this.$vs.loading.close();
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
        "{{unsuitability.unsuitabilyAmount}}",
        data.unsuitabilyAmount == null ? "" : data.unsuitabilyAmount
      );
      etiket = etiket.replaceAll(
        "{{unsuitability.amount}}",
        data.amount == null ? "" : data.amount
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
      etiket = etiket.replaceAll(
        "{{unsuitability.orderNo}}",
        data.orderNo == null ? "" : data.orderNo
      );

      etiket = etiket.replaceAll(
        "{{unsuitability.asamalar}}",
        data.asamalar == null ? "" : data.asamalar
      );
      etiket = etiket.replaceAll(
        "{{unsuitability.onay1}}",
        data.onay1 == null ? "" : data.onay1
      );

      etiket = etiket.replaceAll(
        "{{unsuitability.section?.fullName}}",
        data.createdUser == null ? "" : data.createdUser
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
    this.cevapVermeYetkisi();
    this.users = JSON.parse(localStorage.getItem("UserData"));
  },
};
</script>
<style>
.dx-datagrid-headers .dx-header-row {
  background-color: #f8f8ff;
  color: black;
}
</style>
