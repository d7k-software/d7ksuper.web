<template>
  <div>
    <vs-card>
      <div class="vx-row">
        <div class="vx-col w-full sm:w-8/12"></div>
        <div class="vx-col w-full sm:w-2/12">
          <vs-button
            style="margin-left: 5px"
            color="success"
            class="w-full"
            icon-pack="feather"
            icon="icon-refresh-ccw"
            @click="getData()"
          >Listele</vs-button>
        </div>
        <div class="vx-col w-full sm:w-2/12">
          <vs-button
            style="margin-left: 5px"
            color="danger"
            class="w-full"
            icon-pack="feather"
            icon="icon-user-plus"
            @click="newUser()"
          >Yeni Kullanıcı Ekle</vs-button>
        </div>
      </div>
      <div class="vx-row" style="margin-top:10px">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="users"
            width="100%"
            :word-wrap-enabled="false"
            :columns="columns"
            :remote-operations="false"
            column-resizing-mode="widget"
            :column-min-width="50"
            :show-borders="true"
            :show-row-lines="true"
            :row-alternation-enabled="true"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
          >
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
            <DxHeaderFilter :visible="true" />

            <DxPaging :page-size="20" />
            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />
            <DxColumnFixing :enabled="true" />

            <DxColumnChooser :enabled="true" />
            <DxGroupPanel :visible="true" />
            <DxGrouping :auto-expand-all="true" />
            <DxExport :enabled="true" :allow-export-selected-data="true" />

            <template #smsVerificationType="{ data }">
              <div>
                <span v-if="data.data.smsVerification == true">Aktif</span>
                <span v-if="data.data.smsVerification == false">Pasif</span>
              </div>
            </template>

            <template #isActiveType="{ data }">
              <div>
                <span v-if="data.data.isActive == true">Aktif</span>
                <span v-if="data.data.isActive == false">Pasif</span>
              </div>
            </template>

            <template #settingTemplate="{ data }">
              <div class="vx-row">
                <div class="vx-col w-full sm:w-1/3">
                  <vx-tooltip text="Şifre Değiştir">
                    <vs-button
                      style="margin-left: 5px"
                      radius
                      color="danger"
                      type="filled"
                      icon-pack="feather"
                      icon="icon-edit"
                      @click="
                      () => {
                        popupActivo = true;
                        selectedUser = data.data;
                      }
                    "
                    ></vs-button>
                  </vx-tooltip>
                </div>
              </div>
            </template>

            <DxGroupPanel :visible="true" />
            <DxSearchPanel :visible="true" :highlight-case-sensitive="true" />
            <DxGrouping :auto-expand-all="true" />
            <DxPager :allowed-page-sizes="pageSizes" :show-page-size-selector="true" />
            <DxPaging :page-size="100" />
          </DxDataGrid>
        </div>
      </div>
      <vs-popup title="Kullanıcı Şifresini Değiştir" height="auto" :active.sync="popupActivo">
        <div class="vx-row" style="margin-top:20px">
          <div class="vx-col w-full lg:w-1/2">
            <vs-input style="width: 100%" label="Şifre" v-model="selectedUser.password" />
          </div>
          <div class="vx-col w-full lg:w-1/2">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Eklenecek Kanal"
              v-model="selectedUser.kanal"
            >
              <vs-select-item value="Özel Kanal" text="Özel Kanal" />
              <vs-select-item value="İhracat" text="İhracat" />
              <vs-select-item value="Discount" text="Discount" />
              <vs-select-item value="Sistem Pazarlama" text="Sistem Pazarlama" />
              <vs-select-item value="Uçantay" text="Uçantay" />
            </vs-select>
          </div>
        </div>
        <div class="vx-row" style="margin-top:20px">
          <div class="vx-col w-full">
            <vs-button
              style="width: 100%; margin-top: 10px"
              color="success"
              type="border"
              @click="updatePassword()"
            >Kaydet</vs-button>
          </div>
        </div>
      </vs-popup>

      <vs-popup class="holamundo" title="Yeni Kullanıcı Ekle" height="auto" :active.sync="popupAdd">
        <div class="vx-row" style="margin-top:20px">
          <div class="vx-col w-full">
            <h6>Not: Eğer kullanıcı B2B admin ise D7K kullanıcısı olarak sadece yönetim için yetki alıyor.</h6>
            <br />
            <h6>Not: Eğer Admin ise Cari bilgileri boş bırakılacak. D7K kullanıcısı olarak eklenecek.</h6>
            <br />
            <h6>Not: Eğer kullanıcı B2B Müşterisi ise B2B kullanıcısı yetki alıyor.</h6>
          </div>
        </div>
        <div class="vx-row" style="margin-top:20px">
          <div class="vx-col w-full">
            <vs-select
              autocomplete
              class="selectExample"
              label="B2B Sahibi"
              v-model="addUser.customerId"
              width="100%"
            >
              <vs-select-item
                :key="index"
                :value="item.id"
                :text="item.description"
                v-for="(item, index) in customers"
              />
            </vs-select>
          </div>
        </div>
        <div class="vx-row" style="margin-top:20px">
          <div class="vx-col w-full sm:w-1/2">
            <vs-input style="width: 100%" label="Cari Kod" v-model="addUser.b2bCariCode" />
          </div>
          <div class="vx-col w-full sm:w-1/2">
            <vs-input style="width: 100%" label="Cari Ad" v-model="addUser.b2bCariName" />
          </div>
        </div>
        <div class="vx-row" style="margin-top:15px">
          <div class="vx-col w-full sm:w-1/2">
            <vs-input style="width: 100%" label="Adı" v-model="addUser.firstName" />
          </div>
          <div class="vx-col w-full sm:w-1/2">
            <vs-input style="width: 100%" label="Soyadı" v-model="addUser.lastName" />
          </div>
        </div>
        <div class="vx-row" style="margin-top:15px">
          <div class="vx-col w-full sm:w-1/2">
            <vs-input style="width: 100%" label="E Posta Adresi" v-model="addUser.email" />
          </div>
          <div class="vx-col w-full sm:w-1/2">
            <vs-input style="width: 100%" label="Şifre" v-model="addUser.password" />
          </div>
        </div>
        <div class="vx-row" style="margin-top:15px">
          <div class="vx-col w-full sm:w-1/2">
            <vs-select
              class="selectExample w-full"
              label="Cinsiyet"
              autocomplete
              v-model="addUser.gender"
            >
              <vs-select-item :value="0" text="ERKEK" />
              <vs-select-item :value="1" text="KADIN" />
            </vs-select>
          </div>
          <div class="vx-col w-full sm:w-1/2">
            <vs-select
              class="selectExample w-full"
              label="Role"
              autocomplete
              v-model="addUser.roleId"
            >
              <vs-select-item :value="2158" text="Admin" />
              <vs-select-item :value="2157" text="Müşteri" />
            </vs-select>
          </div>
        </div>
        <div class="vx-row" style="margin-top:15px">
          <div class="vx-col w-full lg:w-1/2">
            <vs-select
              class="selectExample w-full"
              label="Login Tipi"
              autocomplete
              v-model="addUser.b2bLogin"
            >
              <vs-select-item :value="true" text="B2B Kullanıcı" />
              <vs-select-item :value="false" text="D7K Kullanıcı" />
            </vs-select>
          </div>
          <div class="vx-col w-full lg:w-1/2">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Eklenecek Kanal"
              v-model="addUser.kanal"
            >
              <vs-select-item value="Özel Kanal" text="Özel Kanal" />
              <vs-select-item value="İhracat" text="İhracat" />
              <vs-select-item value="Discount" text="Discount" />
              <vs-select-item value="Sistem Pazarlama" text="Sistem Pazarlama" />
              <vs-select-item value="Uçantay" text="Uçantay" />
            </vs-select>
          </div>
        </div>

        <div class="vx-row">
          <div class="vx-col w-full">
            <vs-button
              style="width: 100%; margin-top: 30px"
              color="success"
              @click="addUsers()"
            >Ekle</vs-button>
          </div>
        </div>
      </vs-popup>
    </vs-card>
  </div>
</template>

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
  DxPaging,
  DxSearchPanel,
  DxFilterBuilderPopup,
  DxScrolling
} from "devextreme-vue/data-grid";
import notify from "devextreme/ui/notify";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import { VueContext } from "vue-context";
import services from "../../adminServices";
import GrupPopup from "../grupPopup.vue"; //gruplar için ekleniyor.
import vSelect from "vue-select";
export default {
  components: {
    DxCheckBox,
    DxPopup,
    DxScrollView,
    DxButton,
    DxDataGrid,
    VueContext,
    GrupPopup,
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
    DxPaging,
    DxSearchPanel,
    DxFilterBuilderPopup,
    DxScrolling,
    vSelect
  },
  data() {
    return {
      columns: [
        {
          caption: "ID",
          dataField: "id",
          dataType: "string"
        },
        {
          caption: "Bağlı Firma",
          dataField: "customer.caption"
        },
        {
          caption: "Ad",
          dataField: "firstName"
        },
        {
          caption: "Soyad",
          dataField: "lastName"
        },

        {
          caption: "Eposta",
          dataField: "email"
        },
        {
          caption: "Şifre",
          dataField: "password"
        },

        {
          caption: "Müşteri Kod",
          dataField: "b2BCariCode"
        },

        {
          caption: "Müşteri Ad",
          dataField: "b2BCariName"
        },
        {
          caption: "Rol",
          dataField: "role.caption"
        },

        {
          dataField: "isActive",
          caption: "Aktiflik"
        },
        {
          width: 160,
          caption: "İşlem",
          fixed: true,
          fixedPosition: "right",
          cellTemplate: "settingTemplate"
        }
      ],
      users: [],
      isNavOpen: false,
      newsData: [],
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 }
      },
      cariler: [],
      seciliCari: [],
      customers: [],
      addUser: {
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        erpUserName: "USERS00",
        erpStaffNo: "",
        erpPassword: "D7K00",
        isVerification: true,
        customerId: 0,
        title: "",
        gender: 0,
        roleId: 0,
        isActive: true,
        b2bLogin: true,
        b2bCariCode: "",
        b2bCariName: "",
        kanal: ""
      },
      popupActivo: false,
      popupAdd: false,
      selectedUser: []
    };
  },
  methods: {
    async getData() {
      this.users = [];
      var response = await this.$http.get("v1/User/GetAllUsers", this);
      var gelen = response.data.data;
      gelen.forEach(x => {
        if (x.roleId == 2157 || x.roleId == 2158) {
          this.users.push(x);
        }
      });
    },
    async newUser() {
      this.popupAdd = true;
      this.addUser.firstName = "";
      this.addUser.lastName = "";
      this.addUser.email = "";
      this.addUser.password = "";
      this.addUser.gender = 0;
      this.addUser.customerId = 0;
      this.addUser.kanal = "";
    },

    async addUsers() {
      if (this.seciliCari != "" || this.seciliCari != null) {
        this.addUser.b2bCariCode = this.seciliCari.KOD;
        this.addUser.b2bCariName = this.seciliCari.AD;
      }
      if (this.addUser.kanal == "" || this.addUser.kanal == null) {
        notify("Lütfen Kanal Seçiniz !", "error", 2500);
        return;
      }

      await services.post("User/AddUser", this.addUser, this).then(res => {
        if (res.succeeded == true) {
          this.getData();
        }
      });
      notify("Kullanıcı Eklendi", "success", 1500);
      this.addUser.firstName = "";
      this.addUser.lastName = "";
      this.addUser.email = "";
      this.addUser.password = "";
      this.addUser.gender = 0;
      this.popupAdd = false;
    },

    async updatePassword() {
      await services.post("User/UpdateUserPassword", this.selectedUser, this);
      notify("Şifre Güncellendi", "success", 1500);
      this.popupActivo = false;
    },
    async getCustomers() {
      this.customers = await services.get("Customer/GetCustomers", this);
    },
    musterionSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.musterisearch(loading, search, this);
      }
    },
    musterisearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "CarikodAdSourceLogo"
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(res => {
          vm.cariler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    }
  },

  mounted() {
    this.getData();
    this.getCustomers();
    var userData = JSON.parse(localStorage.getItem("UserData"));
    this.addUser.customerId = userData.companies[0].customerId;
  }
};
</script>

 