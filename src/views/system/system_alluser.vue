<template>
  <div id="profile-page">
    <!-- COL AREA -->
    <div class="vx-row">
      <!-- COL 2 -->
      <div class="vx-col w-full">
        <!-- <vs-button
          style="margin-left: 5px; float: right"
          color="primary"
          type="filled"
          icon-pack="feather"
          icon="icon-plus"
          @click="popupAdd = true"
          >Kullanıcılar</vs-button
        > -->
        <vx-card class="mt-base">
          <DxDataGrid
            :data-source="users"
            :remote-operations="false"
            :allow-column-reordering="true"
            :row-alternation-enabled="true"
            :show-borders="true"
          >
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
            <DxHeaderFilter :visible="true" />
            <DxColumn data-field="firstName" caption="Ad" />
            <DxColumn data-field="lastName" caption="Soyad" />
            <DxColumn data-field="email" caption="Eposta" :width="250" />
            <DxColumn data-field="password" caption="Şifre" />
            <DxColumn data-field="customer.caption" caption="Müşteri Adı" />
            <DxColumn data-field="role.caption" caption="Rol" />
            <DxColumn data-field="title" caption="Unvan" />
            <DxColumn data-field="phoneNumber" caption="Telefon" :width="120" />
            <DxColumn
              data-field="smsVerification"
              caption="Sms Doğrulama"
              cell-template="smsVerificationType"
            />
            <template #smsVerificationType="{ data }">
              <div>
                <span v-if="data.data.smsVerification == true">Aktif</span>
                <span v-if="data.data.smsVerification == false">Pasif</span>
              </div>
            </template>
            <DxColumn
              data-field="isActive"
              caption="Aktiflik"
              cell-template="isActiveType"
            />
            <template #isActiveType="{ data }">
              <div>
                <span v-if="data.data.isActive == true">Aktif</span>
                <span v-if="data.data.isActive == false">Pasif</span>
              </div>
            </template>
            <DxColumn
              caption="İşlem"
              cell-template="settingTemplate"
              :width="120"
            />
            <template #settingTemplate="{ data }">
              <div class="flex flex-wrap">
                <vx-tooltip text="Şifre Değiştir">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="primary"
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
            </template>
            <!-- <DxColumn
              caption="İşlem"
              cell-template="settingTemplate"
              :width="140"
            />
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
                    @click="
                      () => {
                        popupActivo = true;
                        selectedCustomer = data.data;
                      }
                    "
                  ></vs-button>
                </vx-tooltip>
                <vx-tooltip text="Sil">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="danger"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-delete"
                    @click="
                      () => {
                        //popupActivo = true;
                        selectedCustomer = data.data;
                        deleteCustomer();
                      }
                    "
                  ></vs-button>
                </vx-tooltip>
              </div>
            </template> -->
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
      title="Kullanıcı Şifresini Değiştir"
      height="auto"
      :active.sync="popupActivo"
    >
      <vs-input
        style="width: 100%"
        label="Şifre"
        v-model="selectedUser.password"
      />
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="updatePassword()"
        >Kaydet</vs-button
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
export default {
  data() {
    return {
      selectedCustomer: [],
      customers: [],
      users: [],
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
      requestCustomer: {
        caption: "",
        customerCode: "",
      },
      popupActivo: false,
      popupAdd: false,
      selectedUser: [],
    };
  },
  metaInfo() {
    return {
      title: "Kullanıcılar",
    };
  },
  methods: {
    async getData() {
      this.$vs.loading();
      var response = await this.$http.get("v1/User/GetAllUsers", this);
      this.users = response.data.data;
      this.$vs.loading.close();
    },
    async getCompany() {
      this.$router.push({
        name: "system_company",
        params: {
          customerId: this.selectedCustomer.id,
        },
      });
    },
    async getSettings() {
      this.$router.push({
        name: "system_componentSettings",
        params: {
          customerId: this.selectedCustomer.id,
        },
      });
    },
    async updateCustomer() {
      await services.post(
        "Customer/UpdateCustomer",
        this.selectedCustomer,
        this
      );
      notify("Müşteri Güncellendi", "success", 1500);
      this.popupActivo = false;
    },
    async addCustomer() {
      await services.post("Customer/AddCustomer", this.requestCustomer, this);
      notify("Müşteri Eklendi", "success", 1500);
      this.popupAdd = false;
      this.requestCustomer.customerCode = "";
      this.requestCustomer.caption = "";
      this.getData();
    },
    async deleteCustomer() {
      console.log(this.selectedCustomer);
      await services.get(
        "Customer/DeleteCustomer/" + this.selectedCustomer.id,
        this
      );
      notify("Müşteri Silindi", "success", 1500);
      this.getData();
    },
    async updatePassword() {
      await services.post("User/UpdateUserPassword", this.selectedUser, this);
      notify("Şifre Güncellendi", "success", 1500);
      this.popupActivo = false;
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
  },
  beforeDestroy() {
    if (!this.wasSidebarOpen) this.$store.commit("TOGGLE_REDUCE_BUTTON", false);
  },
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
