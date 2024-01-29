<template>
  <div>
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
          @click="() => {popupAdd = true; addUser.kanal='';addUser.gender=null}"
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
                    color="success"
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
              <!-- <div class="vx-col w-full sm:w-1/3">
                <vx-tooltip text="Kullanıcı Sil">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="danger"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-trash"
                    @click="deletePop(data.data)"
                  ></vs-button>
                </vx-tooltip>
              </div>-->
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
    <vs-popup
      class="holamundo"
      title="Kullanıcı Şifresini Değiştir"
      height="auto"
      :active.sync="popupActivo"
    >
      <div class="vx-row" style="margin-top:20px">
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
        <div class="vx-col w-full lg:w-1/2">
          <vs-input style="width: 100%" label="Şifre" v-model="selectedUser.password" />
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
          <span>Müşteri Seç</span>
          <v-select
            label="AD"
            :filterable="false"
            :options="cariler"
            v-model="seciliCari"
            :getOptionLabel="(cariler) => cariler.AD"
            @search="musterionSearch"
          >
            <template slot="no-options">Müşteri ara..</template>
            <template slot="option" slot-scope="option">
              <div class="d-center">{{ option["AD"] }}</div>
            </template>
            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">{{ option["AD"] }}</div>
            </template>
          </v-select>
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
          <vs-select class="selectExample w-full" label="Cinsiyet" v-model="addUser.gender">
            <vs-select-item :value="0" text="ERKEK" />
            <vs-select-item :value="1" text="KADIN" />
          </vs-select>
        </div>
        <div class="vx-col w-full sm:w-1/2">
          <vs-input
            style="width: 100%"
            label="Role"
            disabled
            v-model="addUser.roleId"
            type="number"
          />
        </div>
      </div>

      <div class="vx-row">
        <div class="vx-col w-full lg:w-1/2">
          <vs-select
            style="margin-top: 30px"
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
        <div class="vx-col w-full lg:w-1/2">
          <vs-button style="margin-top: 50px;float:right" color="success" @click="addUsers()">Ekle</vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup class="holamundo" title="Uyarı" height="auto" :active.sync="deletePopup">
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Kullanıcıyı Silmek İstediğinize Emin misiniz ?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button color="success" type="border" class="w-full" @click="deleteUser()">Evet</vs-button>
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button class="w-full" color="danger" type="border" @click="closePopup()">Hayır</vs-button>
        </div>
      </div>
    </vs-popup>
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
          caption: "Kanal",
          dataField: "kanal"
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
      deleteId: 0,
      cariler: [],
      seciliCari: [],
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
        gender: 3,
        roleId: 2157,
        isActive: true,
        b2bLogin: true,
        b2bCariCode: "",
        b2bCariName: "",
        kanal: ""
      },
      popupActivo: false,
      popupAdd: false,
      deletePopup: false,
      selectedUser: []
    };
  },
  methods: {
    async getData() {
      this.users = [];
      var response = await this.$http.get("v1/User/GetAllB2BUsers", this);
      this.users = response.data.data;
    },

    async addUsers() {
      if (this.seciliCari == "" || this.seciliCari == null) {
        notify("Lütfen Cari Seçiniz !", "error", 2500);
        return;
      }
      if (this.addUser.kanal == "" || this.addUser.kanal == null) {
        notify("Lütfen Kanal Seçiniz !", "error", 2500);
        return;
      }
      this.addUser.b2bCariCode = this.seciliCari.KOD;
      this.addUser.b2bCariName = this.seciliCari.AD;

      await services.post("User/AddUser", this.addUser, this).then(res => {
        console.log(res);
      });
      notify("Kullanıcı Eklendi", "success", 1500);
      this.addUser.firstName = "";
      this.addUser.lastName = "";
      this.addUser.email = "";
      this.addUser.password = "";
      this.addUser.gender = 3;
      this.popupAdd = false;
    },
    async deletePop(data) {
      this.deletePopup = true;

      this.deleteId = data.id;
    },
    async closePopup() {
      this.deletePopup = false;
    },
    async deleteUser() {
      services
        .get("User/DeleteUser?id=" + this.deleteId, this)
        .then(response => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Kullanıcı silindi.",
            color: "success",
            position: "top-center"
          });
          this.getData();
          this.closePopup();
        })
        .catch(error => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center"
          });
          this.getData();
        });
    },

    async updatePassword() {
      await services.post("User/UpdateUserPassword", this.selectedUser, this);
      notify("Şifre Güncellendi", "success", 1500);
      this.popupActivo = false;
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
    var userData = JSON.parse(localStorage.getItem("UserData"));
    this.addUser.customerId = userData.companies[0].customerId;
  }
};
</script>

 