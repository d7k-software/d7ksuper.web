<template>
  <div id="profile-page">
    <!-- COL AREA -->
    <div class="vx-row">
      <!-- COL 2 -->
      <div class="vx-col w-full">
        <vs-button
          style="margin-left: 5px; float: right"
          color="primary"
          type="filled"
          icon-pack="feather"
          icon="icon-plus"
          @click="popupAdd = true"
          >Yeni Kullanıcı Ekle</vs-button
        >
        <vx-card class="mt-base">
          <DxDataGrid
            :data-source="customers"
            :remote-operations="false"
            column-resizing-mode="widget"
            :column-min-width="50"
            :allow-column-reordering="true"
            :row-alternation-enabled="true"
            :show-borders="true"
          >
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
            <DxHeaderFilter :visible="true" />
            <DxColumn
              data-field="id"
              caption="Referans Numarası"
              :width="120"
            />
            <DxColumn data-field="erpStaffNo" caption="Erp No" :width="130" />
            <DxColumn data-field="erpUserName" caption="Erp Kullanıcı Adı" />
            <DxColumn data-field="firstName" caption="Adı" />
            <DxColumn data-field="lastName" caption="Soyadı" />
            <DxColumn data-field="email" caption="Email Adresi" />
            <DxColumn
              data-field="gender"
              cell-template="genderType"
              caption="Cinsiyet"
            />
            <template #genderType="{ data }">
              <div>
                <span v-if="data.data.gender == 0">Erkek</span>
                <span v-if="data.data.gender == 1">Kadın</span>
              </div>
            </template>
            <DxColumn data-field="title" caption="Ünvan" />
            <DxColumn
              data-field="isVerification"
              cell-template="erpType"
              caption="Onay Durumu"
            />
            <DxColumn data-field="isActive" caption="Görünürlük" />
            <DxColumn data-field="smsVerification" caption="Sms Doğrulama" />
            <DxColumn
              caption="İşlem"
              cell-template="settingTemplate"
              :width="110"
            />
            <template #erpType="{ data }">
              <div>
                <span v-if="data.data.isVerification == true">ONAYLANDI</span>
                <span v-if="data.data.isVerification == false"
                  >ONAYLANMADI</span
                >
              </div>
            </template>

            <template #settingTemplate="{ data }">
              <div class="flex flex-wrap">
                <vx-tooltip text="Düzenle">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="primary"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-edit"
                    @click="shopPopup(data)"
                  ></vs-button>
                </vx-tooltip>
                <vx-tooltip text="Kullanıcı Bazlı Şirket İzni">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="danger"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-flag"
                    @click="
                      () => {
                        selectedCustomer = data.data;
                        openPermission(selectedCustomer);
                      }
                    "
                  ></vs-button>
                </vx-tooltip>
              </div>
            </template>
            <DxGroupPanel :visible="true" />
            <DxSearchPanel :visible="true" :highlight-case-sensitive="true" />
            <DxGrouping :auto-expand-all="true" />
            <DxPager
              :allowed-page-sizes="pageSizes"
              :show-page-size-selector="true"
            />
            <DxPaging :page-size="100" />
          </DxDataGrid>
        </vx-card>
      </div>
    </div>

    <vs-popup
      class="holamundo"
      title="Kullanıcı Düzenle"
      height="auto"
      :active.sync="popupActivo"
    >
      <vs-input
        style="width: 100%"
        label="Adı"
        v-model="selectedCustomer.firstName"
      />
      <vs-input
        style="width: 100%"
        label="Soyadı"
        v-model="selectedCustomer.lastName"
      />
      <vs-input
        style="width: 100%"
        label="E Posta Adresi"
        v-model="selectedCustomer.email"
        type="email"
      />
      <vs-input
        style="width: 100%"
        label="Şifre"
        v-model="selectedCustomer.password"
        type="password"
      />
      <vs-input
        style="width: 100%"
        label="Erp Kullanıcı Adı"
        v-model="selectedCustomer.erpUserName"
      />
      <vs-input
        style="width: 100%"
        label="Erp Personel Numarası"
        v-model="selectedCustomer.erpStaffNo"
      />
      <vs-input
        style="width: 100%"
        label="Ünvan"
        v-model="selectedCustomer.title"
      />
      <!-- <vs-select
        class="selectExample w-full"
        label="Cinsiyet"
        v-model="selectedCustomer.gender"
      >
        <vs-select-item :value="0" text="ERKEK" />
        <vs-select-item :value="1" text="KADIN" />
      </vs-select> -->
      <span>Cinsiyet</span>

      <v-select
        autocomplete
        label="genderValue"
        :value="genderValue"
        :options="genders"
        v-model="selectedGender"
      >
      </v-select>
      <!-- <vs-select
        class="selectExample w-full"
        label="Rol"
        v-model="selectedCustomer.roleId"
      >
        <vs-select-item
          :value="rol.id"
          :text="rol.caption"
          v-for="(rol, index) in roles"
          :key="index"
        />
      </vs-select> -->

      <span>Rol</span>
      <v-select
        autocomplete
        v-model="selectedRole"
        :options="roles"
        :value="id"
        label="caption"
      />
      <br />
      <vs-checkbox v-model="selectedCustomer.isActive">Görünürlük</vs-checkbox>
      <br />

      <vs-checkbox v-model="selectedCustomer.smsVerification"
        >Sms Doğrulama</vs-checkbox
      >
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="updateUser()"
        >Düzenle</vs-button
      >
    </vs-popup>

    <vs-popup
      class="holamundo"
      title="Yeni Kullanıcı Ekle"
      height="auto"
      :active.sync="popupAdd"
    >
      <vs-input style="width: 100%" label="Adı" v-model="addUser.firstName" />
      <vs-input style="width: 100%" label="Soyadı" v-model="addUser.lastName" />
      <vs-input
        style="width: 100%"
        label="E Posta Adresi"
        v-model="addUser.email"
        type="email"
      />
      <vs-input
        style="width: 100%"
        label="Şifre"
        v-model="addUser.password"
        type="password"
      />
      <vs-input
        style="width: 100%"
        label="Erp Kullanıcı Adı"
        v-model="addUser.erpUserName"
      />
      <vs-input
        style="width: 100%"
        label="Erp Personel Numarası"
        v-model="addUser.erpStaffNo"
      />
      <vs-input style="width: 100%" label="Ünvan" v-model="addUser.title" />

      <!-- <vs-select
        class="selectExample w-full"
        label="Cinsiyet"
        v-model="addUser.gender"
      >
        <vs-select-item :value="0" text="ERKEK" />
        <vs-select-item :value="1" text="KADIN" />
      </vs-select> -->

      <span>Cinsiyet</span>
      <v-select
        autocomplete
        label="genderValue"
        :value="id"
        :options="genders"
        v-model="addUser.gender"
      />
      <!-- 
      <span>Rol</span>
      <v-select label="genderValue" :options="roles" /> -->

      <!-- <vs-select
        class="selectExample w-full"
        label="Rol"
        v-model="addUser.roleId"
      >
        <vs-select-item
          :value="rol.id"
          :text="rol.caption"
          v-for="(rol, index) in roles"
          :key="index"
        />
      </vs-select> -->

      <span>Rol</span>
      <v-select
        autocomplete
        v-model="addUser.roleId"
        :options="roles"
        :value="id"
        label="caption"
      >
      </v-select>
      <br />
      <vs-checkbox v-model="addUser.isActive">Görünürlük</vs-checkbox>
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="addUsers()"
        >Ekle</vs-button
      >
    </vs-popup>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
  DxGrouping,
  DxGroupPanel,
  DxPager,
  DxPaging,
  DxSearchPanel,
  DxHeaderFilter,
  DxFilterRow,
  DxFilterPanel,
  DxFilterBuilderPopup,
  DxScrolling,
} from "devextreme-vue/data-grid";
import notify from "devextreme/ui/notify";
import services from "../../adminServices";
import vSelect from "vue-select";
import { triggerHandler } from "devextreme/events";
export default {
  data() {
    return {
      selectedCustomer: [],
      selectedGender: {
        genderValue: "Erkek",
        id: 0,
      },
      genders: [
        {
          genderValue: "Erkek",
          id: 0,
        },
        {
          genderValue: "Kadın",
          id: 1,
        },
      ],
      addUser: {
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        erpUserName: "",
        erpStaffNo: "",
        isVerification: true,
        customerId: 0,
        title: "",
        gender: 0,
        roleId: "",
        isActive: false,
      },
      customers: [],
      isNavOpen: false,
      newsData: [],
      wasSidebarOpen: null,
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      popupActivo: false,
      popupAdd: false,
      roles: [],
      selectedRole: {},
    };
  },
  metaInfo() {
    return {
      title: "Home",
    };
  },

  methods: {
    async getData() {
      this.customers = await services.get(
        "User/GetUsersByCustomerId/" + this.$route.params.customerId,
        this
      );
    },
    shopPopup(data) {
      this.popupActivo = true;
      this.selectedCustomer = data.data;

      if (this.selectedCustomer.gender == 0) {
        this.selectedGender = {
          genderValue: "Erkek",
          id: this.selectedCustomer.gender,
        };
      } else {
        this.selectedGender = {
          genderValue: "Kadın",
          id: this.selectedCustomer.gender,
        };
      }

      this.selectedRole = this.roles.filter(
        (s) => s.id == this.selectedCustomer.roleId
      )[0];
    },
    async openPermission(selectedCustomer) {
      console.log(selectedCustomer);
      this.$router.push({
        name: "system_userCompany",
        params: {
          Id: this.selectedCustomer.id,
        },
      });
    },
    async getRoles() {
      this.roles = await services.get("Role/GetRoles", this);
    },
    async updateUser() {
      console.log(this.selectedCustomer);
      this.selectedCustomer.gender = this.selectedGender.id;
      this.selectedCustomer.roleId = this.selectedRole.id;
      await services.post("User/UpdateUser", this.selectedCustomer, this);
      notify("Kullanıcı Güncellendi", "success", 1500);
      this.popupActivo = false;
    },
    async addUsers() {
      this.addUser.gender = this.addUser.gender.id;
      this.addUser.roleId = this.addUser.roleId.id;
      this.addUser.customerId = parseInt(this.$route.params.customerId);
      await services.post("User/AddUser", this.addUser, this);
      notify("Kullanıcı Eklendi", "success", 1500);
      this.addUser.firstName = "";
      this.addUser.lastName = "";
      this.addUser.email = "";
      this.addUser.password = "";
      this.addUser.erpUserName = "";
      this.addUser.erpStaffNo = "";
      this.addUser.title = "";
      this.addUser.gender = "";
      this.addUser.roleId = "";
      this.addUser.isActive = "";
      this.popupAdd = false;
    },
  },
  components: {
    DxDataGrid,
    DxColumn,
    DxGrouping,
    DxGroupPanel,
    DxPager,
    DxPaging,
    DxSearchPanel,
    DxHeaderFilter,
    DxFilterRow,
    DxFilterPanel,
    DxFilterBuilderPopup,
    DxScrolling,
    "v-select": vSelect,
  },
  mounted() {
    const uData = JSON.parse(localStorage.getItem("UserData"));
    switch (uData.email) {
      case "becoca_25@hotmail.com":
        console.log("bec");
        break;
      case "d7ksuper@shaesk.com":
        console.log("sha");
        break;
      default:
        window.location.href = "/";
        $this.$vs.loading.close();
        return;
    }

    this.wasSidebarOpen = this.$store.state.reduceButton;
    this.$store.commit("TOGGLE_REDUCE_BUTTON", true);
    this.getData();
    this.getRoles();
  },
  beforeDestroy() {
    if (!this.wasSidebarOpen) this.$store.commit("TOGGLE_REDUCE_BUTTON", false);
  },
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
