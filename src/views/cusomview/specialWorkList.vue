<template>
  <div>
    <div class="vx-row">
      <!-- <div class="vx-col w-full lg:w-2/12">
        <div class="vx-col w-full">
          <span>Tarih Aralığı Seçiniz</span>
        </div>
        <div class="vx-col w-full">
          <Datepicker range v-model="selectedDate" @change="dateRangeChange" />
        </div>
      </div>-->

      <div class="vx-col w-full">
        <div class="vx-col w-full lg:w-2/12" style="
            padding-left: 3px;
            padding-right: 3px;
            float: right !important;
            margin-top: 1%;
          ">
          <vs-button color="success" icon="icon-print" icon-pack="feather" class="w-full"
            style="height: 100%; float: right !important" @click="listele">LİSTELE</vs-button>
        </div>
        <div class="vx-col w-full lg:w-2/12" style="
            padding-left: 3px;
            padding-right: 3px;
            float: right !important;
            margin-top: 1%;
          ">
          <vs-button color="danger" icon="icon-print" icon-pack="feather" class="w-full"
            style="height: 100%; float: right !important" @click="listeleFull">Tümünü Getir</vs-button>
        </div>
        <div class="vx-col w-full lg:w-1/12" style="float: right !important">
          <div class="vx-col w-full">
            <h4>İş Durumu</h4>
          </div>
          <vs-switch v-model="verifyStatus" style="width: 80%; margin-top: 3%">
            <span slot="on">ONAYLANDI</span>
            <span slot="off">ONAYLANMADI</span>
          </vs-switch>
        </div>
        <div class="vx-col w-full lg:w-2/12" style="float: left !important" v-if="visible">
          <div class="vx-col w-full">
            <h4>Saatlik Ücret Tipi</h4>
          </div>
          <vs-switch v-model="payTime" style="width: 30%; margin-top: 3%">
            <span slot="on">1</span>
            <span slot="off">2</span>
          </vs-switch>
        </div>
      </div>
    </div>

    <div class="vx-row w-full" style="width: 100%; margin: 0px; padding-bottom: 10px; padding-top: 10px">
      <DxDataGrid :data-source="dataSource" :show-borders="true" :remote-operations="false" :word-wrap-enabled="true"
        :column-min-width="50" :allow-column-reordering="true" :column-auto-width="true"
        :selected-row-keys="selectedItemKeys" @context-menu-preparing="favMenu">
        <DxColumnChooser :enabled="true" />
        <DxLoadPanel :enabled="true" />
        <DxPaging :page-size="50" />
        <DxPager :show-page-size-selector="true" :allowed-page-sizes="pageSizes" :show-info="true" />

        <DxEditing :allow-updating="false" :allow-adding="false" mode="grid" :allow-deleting="false"
          :use-icons="false" />
        <DxColumnFixing :enabled="true" />
        <DxFilterRow :visible="true" />
        <DxFilterPanel :visible="true" />
        <DxColumn data-field="ID" caption="ID" :visible="false" />
        <DxHeaderFilter :visible="true" />
        <DxExport :enabled="true" :allow-export-selected-data="true" />

        <DxColumn data-field="" caption="Fav" :allow-editing="false" :visible="true" cell-template="fav" />
        <template #fav="{ data }">
          <div class="flex justify-center items-center">
            <feather-icon icon="StarIcon" stroke="fill" svgClasses="stroke" style="margin:auto;"
              v-if="isFav(data.data.CustomerName)" />
          </div>
        </template>
        <DxColumn data-field="Id" caption="Id" :width="70" :allow-editing="false" :visible="true" />

        <DxColumn data-field="CustomerName" caption="Müşteri Adı" :allow-editing="false" :visible="true" />
        <DxColumn data-field="SpecialWork" caption="Özel Proje" :allow-editing="false" :visible="true" />
        <DxColumn data-field="Status.Name" caption="Proje" :allow-editing="false" :visible="true" />
        <DxColumn data-field="Description" caption="Açıklama" :allow-editing="true" :visible="true" />
        <DxColumn data-field="From" caption="Oluşturan" :allow-editing="false" :visible="true" />
        <DxColumn data-field="WorkType" caption="Çalışma Tipi" :allow-editing="false" :visible="true" />
        <DxColumn data-field="WorkDate" caption="Tarih" data-type="date" sort-order="desc" format="dd/MM/yyyy"
          :allow-editing="false" :visible="true" />
        <DxColumn data-field="WorkTime" caption="Çalışma Saati" :allow-editing="false" data-type="number"
          :visible="true" />
        <DxColumn data-field="RevisedTime" caption="Revize Saati" :allow-editing="false" data-type="number"
          :visible="true" v-if="visible" />
        <DxColumn data-field="SumWorkTime" caption="Toplam Çalışma Saati" :allow-editing="false" data-type="number"
          :visible="true" v-if="visible" />
        <DxColumn data-field="Masraf" caption="Masraf" :allow-editing="false" data-type="number" :visible="true"
          v-if="visible" />
        <DxColumn data-field="CalcWorkTime" caption="Hesaplanan Saat" :allow-editing="false" data-type="number"
          :visible="true" v-if="visible" />
        <DxColumn data-field="CalcPay1" caption="Toplam Ücret" format="#,##0.###" :allow-editing="false"
          data-type="number" :visible="true" v-if="visible && payTime" />
        <DxColumn data-field="CalcPay2" caption="Toplam Ücret" format="#,##0.###" :allow-editing="false"
          data-type="number" :visible="true" v-if="visible && !payTime" />
        <DxSummary>
          <DxTotalItem caption="Çalışma Saati" column="WorkTime" summary-type="sum" data-type="number"
            alignment="right" />
        </DxSummary>

        <DxColumn data-field="WorkVerify" caption="Onay Durumu" data-type="boolean" :allow-editing="false"
          :visible="true" />
        <DxColumn data-field="WorkPay" caption="Ödeme Onay" data-type="boolean" :allow-editing="false"
          :visible="true" />

        <DxColumn :width="200" cellTemplate="specialWorkTemp" caption="İşlemler"></DxColumn>
        <template #specialWorkTemp="{ data }">
          <div class="flex flex-wrap">
            <vx-tooltip text="İş Onaylandı" v-if="data.data.WorkVerify === true">
              <vs-button style="margin-left: 5px" radius color="success" type="filled" icon-pack="feather"
                icon="icon-check" @click="editWorkVerifyClick(data)"></vs-button>
            </vx-tooltip>
            <vx-tooltip text="İş Onaylanmadı" v-else>
              <vs-button style="margin-left: 5px" radius color="dark" type="filled" icon-pack="feather" icon="icon-lock"
                @click="editWorkVerifyClick(data)"></vs-button>
            </vx-tooltip>
            <vx-tooltip text="Ödendi" v-if="data.data.WorkPay === true">
              <vs-button style="margin-left: 5px" radius color="success" type="filled" icon-pack="feather"
                icon="icon-dollar-sign" @click="editPayVerifyClick(data)"></vs-button>
            </vx-tooltip>
            <vx-tooltip text="Ödenmedi" v-else>
              <vs-button style="margin-left: 5px" radius color="dark" type="filled" icon-pack="feather"
                icon="icon-dollar-sign" @click="editPayVerifyClick(data)"></vs-button>
            </vx-tooltip>
            <vx-tooltip text="İş Düzenle">
              <vs-button style="margin-left: 5px" radius color="warning" type="filled" icon-pack="feather"
                icon="icon-edit" @click="editWorkClick(data)"></vs-button>
            </vx-tooltip>
            <vx-tooltip text="İş Sil">
              <vs-button style="margin-left: 5px" radius color="danger" type="filled" icon-pack="feather"
                icon="icon-trash" @click="deleteWork(data)"></vs-button>
            </vx-tooltip>
          </div>
        </template>
      </DxDataGrid>
    </div>
    <vs-popup class="holamundo" title="DÜZENLE" :active.sync="editWork">
      <div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Firma</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-select autocomplete class="selectExample" label v-model="seciliCustomer" width="100%">
              <vs-select-item :key="index" :value="item.AD" :text="item.AD" v-for="(item, index) in customer" />
            </vs-select>
          </div>
        </div>

        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Özel Proje</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-select autocomplete class="selectExample" label v-model="selectedSpecialProject" width="100%">
              <vs-select-item :key="index" :value="item.AD" :text="item.AD"
                v-for="(item, index) in todoSpecialStatus" />
            </vs-select>
          </div>
        </div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Proje</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-select autocomplete class="selectExample" label v-model="selectedProject" width="100%">
              <vs-select-item :key="index" :value="item.id" :text="item.name" v-for="(item, index) in todoStatutes" />
            </vs-select>
          </div>
        </div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Tarih</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <datepicker style="margin-bottom: 20px" v-model="selectedDate" :language="languages.tr" :format="formatDate"
              monday-first></datepicker>
          </div>
        </div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Oluşturan</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-select autocomplete class="selectExample" label v-model="selectedCreator" width="100%">
              <vs-select-item :key="index" :value="item.fullName" :text="item.fullName"
                v-for="(item, index) in companyUsers" />
            </vs-select>
          </div>
        </div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Açıklama</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-textarea placeholder="Açıklama" v-model="selectedWork.Description" />
          </div>
        </div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Çalışma Tipi</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-select autocomplete class="selectExample w-full" v-model="selectedWorkType" style="margin-bottom: 30px">
              <vs-select-item class="selectExample w-full" :key="index" :value="item.value" :text="item.text"
                v-for="(item, index) in workTypeModel" />
            </vs-select>
          </div>
        </div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Çalışma Saati</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-input class="w-full" v-model="selectedWork.WorkTime" />
          </div>
        </div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Revize Saati</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-input class="w-full" v-model="selectedRevisedTime" />
          </div>
        </div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Masraf</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-input class="w-full" v-model="selectedMasraf" />
          </div>
        </div>

        <div class="vx-row">
          <div class="vx-col sm:w-2/3 w-full ml-auto">
            <vs-button class="mr-3 mb-2" width="100%" @click="saveUpdateWork()">Düzenlemeyi Kaydet</vs-button>
          </div>
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxGroupItem,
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
  DxForm,
  DxPaging,
  DxScrolling,
  DxSorting,
  DxEditing,
  DxFormat,
  DxLookup,
  DxToolbar,
  DxItem
} from "devextreme-vue/data-grid";
import flatPickr from "vue-flatpickr-component";
import { FormWizard, TabContent } from "vue-form-wizard";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import "flatpickr/dist/flatpickr.css";
import DxDateBox from "devextreme-vue/date-box";
import Datepicker from "vue2-datepicker";
import "vue-datepicker-ui/lib/vuedatepickerui.css";
import VueDatepickerUi from "vue-datepicker-ui";
import "vue2-datepicker/index.css";
import DateBox from "devextreme/ui/date_box";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import Field from "./customSelect/Field";
import Item from "./customSelect/Item";
import DxSelectBox from "devextreme-vue/select-box";
import DxTextArea from "devextreme-vue/text-area";
import DxTextBox from "devextreme-vue/text-box";
import * as lang from "vuejs-datepicker/src/locale";
import { mapGetters } from "vuex";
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

export default {

  props: ["url", "comp"],
  components: {
    lang,
    DxCheckBox,
    DxGroupItem,
    flatPickr,
    DxPopup,
    DxLoadPanel,
    DxSorting,
    Datepicker: VueDatepickerUi,
    VueDatepickerUi,
    DxScrollView,
    DxForm,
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
    notify,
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
      formatDate: "dd/MM/yyyy",
      selectedMasraf: null,
      specialCustomers: null,
      favCustomerList: [],
      payTime: true,
      selectedRevisedTime: null,
      languages: lang,
      selectedDate: null,
      selectedWorkType: null,
      selectedCreator: null,
      todoSpecialStatus: [],
      selectedSpecialProject: null,
      selectedProject: null,
      todoStatutes: [],
      visible: false,
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "keyId"
        })
      }),
      source: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "keyId"
        })
      }),

      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 }
      },
      selectedDate: [
        new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000),
        new Date(new Date().getTime())
      ],
      editWork: false,
      selectedWork: [],
      verifyStatus: false,
      selectedItemKeys: [],
      customer: [],
      seciliCustomer: "",
      workTypeModel: [
        { text: "Mesai içi", value: "Mesai içi" },
        { text: "Mesai Dışı", value: "Mesai Dışı" },
        { text: "Freelance", value: "Freelance" }
      ],
    };
  },

  async created() {
    this.revizeSaatYetkisi();
    this.procData();
    this.fetchSpecialWorks();
    this.fetchSpecialCustomers();
    this.$store.dispatch("kullaniciTakipStore/getCompanyUsers");
  },
  methods: {
    favMenu(e) {
      // Sağ tıklanan hücreyi kontrol et
      if (e.row && e.row.rowType === 'data' && e.column.dataField === 'CustomerName') {
        // Sadece 'CustomerName' sütunu için özel menü oluştur
        e.items = [
          {
            text: "Favoriye Ekle",
            onItemClick: () => {
              this.addCustomer(e.row.data.CustomerName)
            }
          },

        ];
      }
    },
    addCustomer(customer) {
      const findCustomer = this.favCustomerList.find((customers) => customers == customer)
      if (!findCustomer) {
        this.favCustomerList.push(customer)
      }
    },
    async fetchSpecialCustomers() {
      let kriterler = {
        queryKey: "OzelIsListesiMusteriGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          this.specialCustomers = JSON.parse(response.data.data.dataJson)

        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    },
    async fetchSpecialWorks() {
      let kriterler = {
        queryKey: "D7KSistemleri",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          this.todoSpecialStatus = JSON.parse(response.data.data.dataJson)
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    },
    async procData() {
      var responseStatutes = await this.$http.get("v2/SpecialWork/GetStatuses");
      this.todoStatutes = responseStatutes.data.filter(s => s.isActive == true);
    },
    async revizeSaatYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then(cevapYetkisi => {
          var yetkiKontrol = cevapYetkisi.data.data;
          yetkiKontrol.forEach(or => {
            if (or.key == "RevizeSaatGirebilme") {
              if (or.value.includes(userData.email)) {
                this.visible = true;
              }
              if (or.value == userData.email) {
                this.kilitle = true;
              }
            }
          });
        });
      return;
    },
    async getCustomers() {
      var response = await this.getDatawithServer("GetSpecialCustomers");
      this.customer = JSON.parse(response.data.data.dataJson);
    },
    async getDatawithServer(code) {
      var response = await this.$http.get("v1/Dynamic/GetAll?queryKey=" + code);
      return response;
    },
    async deleteWork(data) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `İş Silme`,
        text: "İşi silmek istediğinize emin misiniz?",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.selectedItemKeys = data.data.keyId;

          var response = await this.$http.get(
            "v2/SpecialWork/DeleteWork?id=" + data.data.Id
          );
          this.dataSource.store()._array.forEach(keyId => {
            this.dataSource.store().remove(this.selectedItemKeys);
          });
          this.selectedItemKeys = [];
          this.dataSource.reload();

          notify("İş Silindi.", "success", 1000);
        }
      });
    },
    async saveUpdateWork() {
      //this.$vs.loading();
      //this.selectedWork.StatusId = this.selectedStatus.id;
      //this.selectedTodo.Status = null;
      console.log('this.selectedDate :>> ', this.selectedDate);
      let formattedDate
      if (this.selectedDate instanceof Date) {

        const year = this.selectedDate.getFullYear();
        const month = String(this.selectedDate.getMonth() + 1).padStart(2, "0");
        const day = String(this.selectedDate.getDate()).padStart(2, "0");

        formattedDate = `${year}-${month}-${day}`;
      } else {
        formattedDate = this.selectedDate
      }

      if (this.selectedDate) { }
      this.selectedWork.CustomerName = this.seciliCustomer;
      this.selectedWork.WorkType = this.selectedWorkType
      this.selectedWork.WorkDate = formattedDate
      this.selectedWork.RevisedTime = this.selectedRevisedTime
      this.selectedWork.From = this.selectedCreator
      this.selectedWork.SpecialWork = this.selectedSpecialProject
      this.selectedWork.Masraf = this.selectedMasraf
      const project = this.todoStatutes.find((statu) => {
        return statu.id == this.selectedProject
      })
      const projectStatus = {
        CreateDate: project.createDate,
        Id: project.id,
        IsActive: project.isActive,
        IsDelete: project.isDelete,
        ModifyDate: project.modifyDate,
        Name: project.name
      };
      this.selectedWork.Status = projectStatus;
      await this.$http.post("v2/SpecialWork/UpdateWork", this.selectedWork);
      this.editWork = false;
      //this.initData();
      notify("İş Güncellendi.", "success", 1000);
    },
    async editWorkClick(data) {
      this.selectedProject = data.data.Status.Id;
      this.selectedWork = data.data;
      this.seciliCustomer = data.data.CustomerName;
      this.selectedSpecialProject = data.data.SpecialWork
      this.selectedCreator = data.data.From
      this.selectedWorkType = data.data.WorkType
      this.selectedDate = data.data.WorkDate
      this.selectedRevisedTime = data.data.RevisedTime

      // this.selectedStatus = this.todoStatutes.filter(
      //   (s) => s.id == this.selectedTodo.Status.Id
      // )[0];

      // this.selectedTodo.StatusId = this.selectedStatus.id;

      this.editWork = true;
    },
    // iş durum güncelleme
    async editWorkVerifyClick(data) {
      this.selectedWork = data.data;
      if (this.selectedWork.WorkVerify === false) {
        this.selectedWork.WorkVerify = true;
        await this.$http.post("v2/SpecialWork/UpdateWork", this.selectedWork);
        notify("İş Onayı Güncellendi.", "success", 1000);
      } else {
        this.selectedWork.WorkVerify = false;
        await this.$http.post("v2/SpecialWork/UpdateWork", this.selectedWork);
        notify("İş Onayı Güncellendi.", "success", 1000);
      }
    },
    async editPayVerifyClick(data) {
      this.selectedWork = data.data;
      if (this.selectedWork.WorkPay === false) {
        this.selectedWork.WorkPay = true;
        await this.$http.post("v2/SpecialWork/UpdateWork", this.selectedWork);
        notify("İş Onayı Güncellendi.", "success", 1000);
      } else {
        this.selectedWork.WorkPay = false;
        await this.$http.post("v2/SpecialWork/UpdateWork", this.selectedWork);
        notify("İş Onayı Güncellendi.", "success", 1000);
      }
    },
    async dateRangeChange() {
      // tarih aralığının değişmesi ile tekrar init datayı basıyorum ekrana
      await this.listele();
    },
    async listele() {
      this.$vs.loading();
      // var selectedDate1 = this.selectedDate[0];
      //var selectedDate2 = this.selectedDate[1];
      //var bolme = 86400000;

      var selectedDateFinal = 99999;
      //Math.ceil((selectedDate2 - selectedDate1) / bolme) - 1;

      //   var response = await this.$http.get(
      //     "v2/SpecialWork/GetActiveWorks?day=" + selectedDateFinal
      //   );

      var response = await this.$http.get(
        "v2/SpecialWork/GetActiveWorks?day=" +
        selectedDateFinal +
        "&verify=" +
        this.verifyStatus
      );
      if (this.dataSource.store()._array.length != 0) {
        this.dataSource = new DataSource({
          store: new ArrayStore({
            data: null,
            key: "keyId"
          })
        });
      }

      var degerT = JSON.parse(response.data.data.dataJson);
      console.log('degerT :>> ', degerT);

      degerT.forEach(or => {
        if (or.WorkTime.includes(",")) {
          or.WorkTime = or.WorkTime.replace(",", ".");
        }
        or.SumWorkTime = or.RevisedTime ? or.RevisedTime : or.WorkTime;
        or.CalcWorkTime = or.Masraf ? Number(or.SumWorkTime) + Number(or.Masraf) : or.SumWorkTime
        const customer = this.specialCustomers.find((specialCus) => specialCus.AD == or.CustomerName)
        or.TimePay1 = customer ? customer.UCRET1 : ''
        or.TimePay2 = customer ? customer.UCRET2 : ''
        or.CalcPay1 = Number(or.CalcWorkTime) * Number(or.TimePay1)
        or.CalcPay2 = Number(or.CalcWorkTime) * Number(or.TimePay2)
        this.dataSource
          .store()
          .insert(or)
          .then(() => this.dataSource.reload());
      });
      //this.dataSource = degerT;
      this.$vs.loading.close();
    },
    async listeleFull() {
      this.$vs.loading();

      var response = await this.$http.get("v2/SpecialWork/GetWorks?day=9999");
      if (this.dataSource.store()._array.length != 0) {
        this.dataSource = new DataSource({
          store: new ArrayStore({
            data: null,
            key: "keyID"
          })
        });
      }

      var degerT = JSON.parse(response.data.data.dataJson);

      degerT.forEach(or => {
        if (or.WorkTime.includes(",")) {
          or.WorkTime = or.WorkTime.replace(",", ".");
        }
        or.SumWorkTime = or.RevisedTime ? or.RevisedTime : or.WorkTime;

        this.dataSource
          .store()
          .insert(or)
          .then(() => this.dataSource.reload());
      });

      // var degerT = JSON.parse(response.data.data.dataJson);

      // this.dataSource = degerT;
      this.$vs.loading.close();
    },

  },
  mounted() {
    this.getCustomers();
  },
  computed: {
    ...mapGetters("kullaniciTakipStore", {
      companyUsers: "getMyCompanyUsers",
    }),
    isFav() {
      return (customer) => {
        const fav = this.favCustomerList.find((cusList) => cusList == customer)
        if (fav) {
          return true
        }
        else {
          return false
        }
      }
    }
  }
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
<style>
.stroke {
  fill: #ff8400;
  stroke: #ff8400;
}

#gridContainer {
  height: 650px;
}
</style>
