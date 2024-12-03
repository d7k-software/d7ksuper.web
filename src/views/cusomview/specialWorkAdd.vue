<template>
  <div>
    <div class="vx-row" :style="`display: ${kilitle}`">
      <div class="vx-col w-full">
        <h4>İş Girişi</h4>
      </div>
      <vs-switch v-model="verifyStatus" @click="saveStatus" style="width: 150px; margin: 10px">
        <span slot="on">Açık</span>
        <span slot="off">Kapalı</span>
      </vs-switch>
    </div>
    <div class="vx-row" style="margin-top: 1%">
      <div class="vx-col sm:w-1/3 w-full">
        <span>MÜŞTERİ</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-button width="100%" color="success" @click="openCustomerPopup()" type="relief">
          <span v-if="requestGraphic == null || requestGraphic.customerName == ''">MÜŞTERİ SEÇ</span>
          <span v-else>{{ requestGraphic.customerName }}</span>
        </vs-button>
      </div>
    </div>
    <div class="vx-row" style="margin-top: 1%">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Özel Proje</span>
      </div>
      <div class="vx-col sm:w-1/3 w-full">
        <vs-select autocomplete class="selectExample" label v-model="specialStatus" width="100%">
          <vs-select-item :key="index" :value="item.AD" :text="item.AD" v-for="(item, index) in todoSpecialStatus" />
        </vs-select>
      </div>
    </div>
    <div class="vx-row" style="margin-top: 1%">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Proje</span>
      </div>
      <div class="vx-col sm:w-1/3 w-full">
        <vs-select autocomplete class="selectExample" label v-model="selectedStatus" width="100%">
          <vs-select-item :key="index" :value="item.id" :text="item.name" v-for="(item, index) in todoStatutes" />
        </vs-select>
      </div>
      <div class="vx-col sm:w-1/3 w-full">
        <vs-button type="filled" @click="showWorkStats()">PROJELER</vs-button>
      </div>
    </div>
    <div class="vx-row" style="margin-top: 1%">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Açıklama</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-textarea placeholder="Açıklama" v-model="requestGraphic.description" />
      </div>
    </div>
    <div class="vx-row" style="margin-top: 1%">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Tarih</span>
      </div>
      <div class="vx-col sm:w-1/3 w-full">
        <datepicker style="margin-bottom: 20px" v-model="requestGraphic.workDate" :language="languages.tr"
          :format="format" monday-first></datepicker>
      </div>
    </div>
    <div class="vx-row" style="margin-top:3%">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Çalışma Saati</span>
      </div>
      <div class="vx-col sm:w-2/5 w-full">
        <vs-input class="w-full" type="number" v-model="requestGraphic.workTime" style="margin-bottom: 20px" />
      </div>
    </div>
    <div class="vx-row" style="margin-top: 1%">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Çalışma Tipi</span>
      </div>
      <div class="vx-col sm:w-2/5 w-full">
        <vs-select autocomplete class="selectExample w-full" v-model="workType" style="margin-bottom: 30px">
          <vs-select-item class="selectExample w-full" :key="index" :value="item.value" :text="item.text"
            v-for="(item, index) in workTypeModel" />
        </vs-select>
      </div>
    </div>
    <div class="vx-row" style="margin-top: 1%">
      <div class="vx-col w-full" v-if="verifyStatus == true">
        <vs-button class="w-full" @click="saveWork()">KAYDET</vs-button>
      </div>
      <div class="vx-col w-full" style="text-align:center;" v-if="verifyStatus == false">
        <h2 style="color:red;">İş Girişi Geçici Süre ile Kapatıldı Lütfen Daha Sonra Deneyiniz !!</h2>
      </div>
    </div>

    <vs-popup class="holamundo" title="MÜŞTERİ SEÇ" :active.sync="openCustomer">
      <div id="data-list-list-view" class="data-list-container">
        <!-- <div class="vx-row mb-6">
          <div class="vx-col sm:w-2/3 w-full">
            <vs-input
              class="w-full"
              placeholder="Müşteri Adı"
              v-model="requestGraphic.customerName"
            />
          </div>
          <div class="vx-col sm:w-1/3 w-full">
            <vs-button class="mr-3 mb-2" width="100%" @click="saveSpecialCustomer()">Özel Seç</vs-button>
          </div>
        </div>-->
        <vs-table ref="table" width="100%" height="100%" single v-model="selected" max-items="6" pagination search
          :data="customer">
          <template slot="thead">
            <vs-th sort-key="name">Kod</vs-th>
            <vs-th sort-key="category">Ad</vs-th>
          </template>

          <template slot-scope="{ data }">
            <tbody>
              <vs-tr :data="tr" :key="indextr" v-for="(tr, indextr) in data">
                <vs-td>
                  <p class="product-name font-medium truncate">{{ tr.KOD }}</p>
                </vs-td>

                <vs-td>
                  <p class="product-category">{{ tr.AD }}</p>
                </vs-td>
              </vs-tr>
            </tbody>
          </template>
        </vs-table>
      </div>
    </vs-popup>
    <vs-popup class="holamundo" title="Projeler" :active.sync="showWorkStatus">
      <div id="data-list-list-view" class="data-list-container">
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-2/3 w-full">
            <vs-input class="sm:w-2/3" placeholder="Proje" v-model="statName" />
          </div>
          <div class="vx-col sm:w-1/3 w-full">
            <vs-button class="mr-3 mb-2" width="100%" @click="saveWorkStatus()">Kaydet</vs-button>
          </div>
        </div>

        <vs-table ref="table" width="100%" height="80%" single v-model="selected" max-items="6" pagination search
          :data="todoStatutes">
          <template slot="thead">
            <vs-th sort-key="id">Kod</vs-th>
            <vs-th sort-key="name">Ad</vs-th>
            <vs-th sort-key="id">İşlem</vs-th>
          </template>

          <template slot-scope="{ data }">
            <tbody>
              <vs-tr :data="tr" :key="indextr" v-for="(tr, indextr) in data">
                <vs-td>
                  <p class="product-name font-medium truncate">{{ tr.id }}</p>
                </vs-td>

                <vs-td>
                  <p class="product-category">{{ tr.name }}</p>
                </vs-td>
                <vs-td>
                  <div class="flex flex-wrap">
                    <vx-tooltip text="Durum Sil">
                      <vs-button style="margin-left: 5px" radius color="danger" type="filled" icon-pack="feather"
                        icon="icon-trash" @click="deleteWorkStat(tr.id)"></vs-button>
                    </vx-tooltip>
                    <vx-tooltip text="Durum Güncelle">
                      <vs-button style="margin-left: 5px" radius color="danger" type="filled" icon-pack="feather"
                        icon="icon-edit" @click="updateWorkStat(tr)"></vs-button>
                    </vx-tooltip>
                  </div>
                </vs-td>
              </vs-tr>
            </tbody>
          </template>
        </vs-table>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import notify from "devextreme/ui/notify";
import DxSelectBox from "devextreme-vue/select-box";
import Field from "./customSelect/Field";
import Item from "./customSelect/Item";
import vSelect from "vue-select";
import flatPickr from "vue-flatpickr-component";
import "flatpickr/dist/flatpickr.css";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import DxTextArea from "devextreme-vue/text-area";
import DxTextBox from "devextreme-vue/text-box";
import * as lang from "vuejs-datepicker/src/locale";
import Datepicker from "vuejs-datepicker";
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
export default {
  components: {
    DxSelectBox,
    Datepicker,
    lang,
    Field,
    Item,
    DxPopup,
    DxScrollView,
    DxTextArea,
    "v-select": vSelect,
    DxTextBox,
    DxValidator,
    DxRequiredRule,
    DxCompareRule,
    DxEmailRule,
    DxPatternRule,
    DxStringLengthRule,
    DxRangeRule,
    DxAsyncRule,
    flatPickr
  },
  props: {
    requestGraphic: {
      type: Array,
      default: () => ({
        id: 0,
        secondaryId: 0,
        customerName: "",
        printSize: "",
        printRate: "",
        colorQuantity: 0,
        blaceCode: "",
        colors: "",
        colorC: false,
        colorM: false,
        colorY: false,
        colorK: false,
        notes: "",
        statusName: "",
        description: "",
        workTime: "",
        workDate: "",
        modifiedUser: ""
      })
    },
    mainActivityNo: {
      type: String,
      default: () => null
    },
    selected: {
      type: Object,
      default: () => null
    }
  },
  data() {
    return {
      todoSpecialStatus: [],
      specialStatus: null,
      rules: {
        X: /[02-9]/
      },
      dacs: null,
      types: null,
      specialCustomer: "",
      format: "dd/MM/yyyy",
      todoStatutes: [],
      languages: lang,
      users: null,
      customer: null,
      musterI_AD: null,
      selectedStatus: [],
      musterI_KOD: null,
      requestGraphic: [],
      workStatutes: [],
      statName: "",
      openUserModel: false,
      openCustomer: false,
      date: null,
      showWorkStatus: false,
      workType: null,
      workPay: false,
      workTypeModel: [
        { text: "Mesai içi", value: "Mesai içi" },
        { text: "Mesai Dışı", value: "Mesai Dışı" },
        { text: "Freelance", value: "Freelance" }
      ],
      kilitle: "none",
      verifyStatus: null,
      role: "OZELISKILIT",
      requestTip: {
        id: 384,
        reftexT01: "OZELISKILIT",
        reftexT02: ""
      }
    };
  },
  watch: {
    selected: function (val, old) {
      if (val != null) {
        this.openCustomer = false;
        this.requestGraphic.customerName = val.AD;
      }
    },
    "requestGraphic.id": function (val, old) {
      this.getCustomers();
    }
  },

  created() {
    this.users = JSON.parse(localStorage.getItem("UserData"));
    this.requestGraphic.modifiedUser = this.users.erpUserName;
    this.getCustomers();
    this.procData();
    this.cevapVermeYetkisi();
    this.islemTipi();
    this.fetchSpecialWorks();
  },
  methods: {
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
    async saveWorkStatus() {
      if (this.statName == null || this.statName == "") {
        notify("Proje adı zorunludur.", "error", 1000);
        return;
      }
      this.$vs.loading();
      this.showWorkStatus = false;

      var response = await this.$http.post("v2/SpecialWork/CreateStatus", {
        Name: this.statName
      });
      this.procData();
      this.statName = "";

      this.$vs.loading.close();
    },
    async showWorkStats() {
      this.showWorkStatus = true;
    },
    openCustomerPopup() {
      this.openCustomer = true;
    },
    async deleteWorkStat(data) {
      this.showWorkStatus = false;
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Proje Silme`,
        text: "Projeyi silmek istediğinize emin misiniz?",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          var response = await this.$http.get(
            "v2/SpecialWork/DeleteStatus?id=" + data
          );
          this.procData();

          notify("Proje Silindi.", "success", 1000);
          this.$vs.loading.close();
        }
      });
    },
    async procData() {
      this.$vs.loading();

      var responseStatutes = await this.$http.get("v2/SpecialWork/GetStatuses");
      this.todoStatutes = responseStatutes.data.filter(s => s.isActive == true);

      this.$vs.loading.close();
    },
    async updateWorkStat(data) {
      this.editWorkStatus = true;
      this.selectedEditWork = data;
    },
    async getCustomers() {
      this.$vs.loading();
      var response = await this.getDatawithServer("GetSpecialCustomers");
      this.customer = JSON.parse(response.data.data.dataJson);

      this.$vs.loading.close();
    },
    async getDatawithServer(code) {
      var response = await this.$http.get("v1/Dynamic/GetAll?queryKey=" + code);
      return response;
    },
    async saveSpecialCustomer() {
      this.openCustomer = false;
    },
    async saveWork() {
      try {
        var response = await this.$http.get(
          "GenelAmacli/GetByRef01?ref01=" + this.role
        );
        if (response.status == 200) {
          var cevap = response.data;
          if (cevap.length == 0) {
            this.verifyStatus = false;
          } else {
            this.requestTip.reftexT02 = cevap[0].reftexT02;
            if (this.requestTip.reftexT02 == "false") {
              this.verifyStatus = false;
              notify(
                "Geçici Süre İle İş Girişi Askıya Alındı...",
                "error",
                2000
              );
              return;
            }
          }
        } else {
          this.$vs.notify({
            title: "Hata",
            text: response.data,
            color: "danger",
            position: "top-center"
          });
        }
      } catch (e) {
        this.$vs.notify({
          title: "Hata",
          text: "Bir sorun oluştu lütfen daha sonra tekrar deneyiniz.",
          color: "danger",
          position: "top-center"
        });
      }
      if (
        this.requestGraphic.customerName == null ||
        this.requestGraphic.customerName == ""
      ) {
        notify("Müşteri seçiniz.", "error", 1000);
        return;
      }
      if (this.workType == null || this.workType == "") {
        notify("Çalışma Tipini seçiniz.", "error", 1000);
        return;
      }
      if (
        this.requestGraphic.workDate == null ||
        this.requestGraphic.workDate == ""
      ) {
        notify("Çalışma Tarihi seçiniz.", "error", 1000);
        return;
      }

      if (
        this.selectedStatus == null ||
        this.selectedStatus == "" ||
        this.selectedStatus == 0
      ) {
        notify("Proje seçiniz.", "error", 1000);
        return;
      }
      if (this.specialStatus == null) {
        notify("Özel Proje seçiniz.", "error", 1000);
        return;
      }

      var desen = ",";
      var sonuc = this.requestGraphic.workTime.includes(desen);

      if (sonuc) {
        //  console.log("Desen metin içinde geçiyor.");
      } else {
        //   console.log("Desen metin içinde geçmiyor.");
      }

      this.$vs.loading();

      const year = this.requestGraphic.workDate.getFullYear();
      const month = String(this.requestGraphic.workDate.getMonth() + 1).padStart(2, "0");
      const day = String(this.requestGraphic.workDate.getDate()).padStart(2, "0");

      const formattedDate = `${year}-${month}-${day}`;

      var response = await this.$http.post("v2/SpecialWork/CreateWork", {
        WorkName: this.requestGraphic.productName,
        CustomerName: this.requestGraphic.customerName,
        Description: this.requestGraphic.description,
        WorkTime: this.requestGraphic.workTime,
        WorkDate: formattedDate,
        StatusId: this.selectedStatus,
        specialWork: this.specialStatus,
        WorkType: this.workType,
        WorkPay: this.workPay
      });

      this.requestGraphic.productName = "";
      this.requestGraphic.customerName = null;
      this.requestGraphic.description = "";
      this.requestGraphic.workTime = "";
      this.requestGraphic.workDate = "";
      this.workType = null;
      this.specialStatus = null;
      this.selectedStatus = null;
      this.selected = null;
      this.workPay = false;

      notify(
        "Ekleme İşlemi Başarılı Bir Şekilde Gerçekleştirildi",
        "success",
        1000
      );
      this.$vs.loading.close();
    },
    async getDatawithServerParams(code, params) {
      var request = {
        queryKey: code,
        args: params
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetAllWithParams",
        request
      );
      return response;
    },
    async cevapVermeYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then(cevapYetkisi => {
          var yetkiKontrol = cevapYetkisi.data.data;
          yetkiKontrol.forEach(or => {
            if (or.key == "SaatGirebilmeYetkisi") {
              if (or.value.includes(userData.email)) {
                this.kilitle = "block";
              }
              if (or.value == userData.email) {
                this.kilitle = "block";
              }
            }
          });
        });
      return;
    },
    async islemTipi() {
      try {
        var response = await this.$http.get(
          "GenelAmacli/GetByRef01?ref01=" + this.role
        );
        if (response.status == 200) {
          var cevap = response.data;
          if (cevap.length == 0) {
            this.verifyStatus = false;
          } else {
            this.requestTip.reftexT02 = cevap[0].reftexT02;
            if (this.requestTip.reftexT02 == "false") {
              this.verifyStatus = false;
            } else {
              this.verifyStatus = true;
            }
          }
        } else {
          this.$vs.notify({
            title: "Hata",
            text: response.data,
            color: "danger",
            position: "top-center"
          });
        }
      } catch (e) {
        this.$vs.notify({
          title: "Hata",
          text: "Bir sorun oluştu lütfen daha sonra tekrar deneyiniz.",
          color: "danger",
          position: "top-center"
        });
      }
    },
    async saveStatus() {
      if (this.verifyStatus == false) {
        this.requestTip.reftexT02 = "true";
      } else if (this.verifyStatus == true) {
        this.requestTip.reftexT02 = "false";
      }
      let newRecordRequest = {
        id: 384,
        REFTEXT01: this.requestTip.reftexT01,
        REFTEXT02: this.requestTip.reftexT02,
        REFTEXT03: "",
        REFTEXT04: "",
        REFTEXT05: "",
        REFTEXT06: "",
        REFTEXT07: "",
        REFTEXT08: "",
        REFTEXT09: "",
        REFTEXT10: "",
        REFNUM01: 0,
        REFNUM02: 0,
        REFNUM03: 0,
        REFNUM04: 0,
        REFNUM05: 0,
        REFNUM06: 0,
        REFNUM07: 0,
        REFNUM08: 0,
        REFNUM09: 0,
        REFNUM10: 0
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
    }
  }
};
</script>

<style lang="scss" scoped>
button {
  width: 100%;
}

#data-list-list-view {
  .vs-con-table {

    /*
      Below media-queries is fix for responsiveness of action buttons
      Note: If you change action buttons or layout of this page, Please remove below style
    */
    @media (max-width: 689px) {
      .vs-table--search {
        margin-left: 0;
        max-width: unset;
        width: 100%;

        .vs-table--search-input {
          width: 100%;
        }
      }
    }

    @media (max-width: 461px) {
      .items-per-page-handler {
        display: none;
      }
    }

    @media (max-width: 341px) {
      .data-list-btn-container {
        width: 100%;

        .dd-actions,
        .btn-add-new {
          width: 100%;
          margin-right: 0 !important;
        }
      }
    }

    .product-name {
      max-width: 23rem;
    }

    .vs-table--header {
      display: flex;
      flex-wrap: wrap;
      margin-left: 1.5rem;
      margin-right: 1.5rem;

      >span {
        display: flex;
        flex-grow: 1;
      }

      .vs-table--search {
        padding-top: 0;

        .vs-table--search-input {
          padding: 0.9rem 2.5rem;
          font-size: 1rem;

          &+i {
            left: 1rem;
          }

          &:focus+i {
            left: 1rem;
          }
        }
      }
    }

    .vs-table {
      border-collapse: separate;
      border-spacing: 0 1.3rem;
      padding: 0 1rem;

      tr {
        box-shadow: 0 4px 20px 0 rgba(0, 0, 0, 0.05);

        td {
          padding: 20px;

          &:first-child {
            border-top-left-radius: 0.5rem;
            border-bottom-left-radius: 0.5rem;
          }

          &:last-child {
            border-top-right-radius: 0.5rem;
            border-bottom-right-radius: 0.5rem;
          }
        }

        td.td-check {
          padding: 20px !important;
        }
      }
    }

    .vs-table--thead {
      th {
        padding-top: 0;
        padding-bottom: 0;

        .vs-table-text {
          text-transform: uppercase;
          font-weight: 600;
        }
      }

      th.td-check {
        padding: 0 15px !important;
      }

      tr {
        background: none;
        box-shadow: none;
      }
    }

    .vs-table--pagination {
      justify-content: center;
    }
  }
}

.widget-container {
  margin-right: 320px;
  padding: 20px;
  max-width: 550px;
  min-width: 300px;
}

#form {
  margin-top: 25px;
}

.options {
  padding: 20px;
  position: absolute;
  bottom: 0;
  right: 0;
  width: 260px;
  top: 0;
  background-color: rgba(191, 191, 191, 0.15);
}

.caption {
  font-size: 18px;
  font-weight: 500;
}

.option {
  margin-top: 10px;
}

#textBlock {
  padding-left: 20px;
  padding-right: 20px;
  line-height: 1.6em;
}

.center {
  display: block;
  margin-left: auto;
  margin-right: auto;
  padding-top: 20px;
  width: 300px;
}
</style>
