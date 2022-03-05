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
          >Bildirim Gönder</vs-button
        >
        <vx-card class="mt-base">
          <DxDataGrid
            :data-source="notifications"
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
            <DxColumn data-field="title" caption="Başlık" />
            <DxColumn data-field="description" caption="Açıklama" />
            <DxColumn
              data-field="user.firstName"
              caption="Kullanıcı Adı"
              :width="120"
            />
            <DxColumn
              data-field="user.lastName"
              caption="Kullanıcı Soyadı"
              :width="180"
            />
            <!-- <DxColumn
              data-field="company.caption"
              caption="Şirket"
              :width="120"
            /> -->
            <DxColumn
              data-field="customer.caption"
              caption="Müşteri"
              :width="120"
            />
            <DxColumn data-field="role.caption" caption="Rol" :width="120" />
            <DxColumn
              data-field="notificationType.name"
              caption="Notification Tipi"
              :width="120"
            />
            <!-- <DxColumn data-field="labelData" caption="Etiket" />
            <DxColumn
              data-field="wrapCount"
              caption="Karakter Sayısı"
              :width="80"
            /> -->
            <DxColumn
              caption="İşlem"
              cell-template="settingTemplate"
              :width="120"
            />
            <template #settingTemplate="{ data }">
              <div class="flex flex-wrap">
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
                        selectedLabel = data.data;
                        deleteLabel();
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
      title="Etiket Düzenle"
      height="auto"
      :active.sync="popupActivo"
    >
      <vs-input style="width: 100%" label="Key" v-model="selectedLabel.key" />
      <br />
      <vs-textarea label="Etiket" v-model="selectedLabel.labelData" />
      <!-- <vs-select
        class="selectExample w-full"
        label="Müşteri"
        v-model="requestRoleAdd.customerId"
        v-if="requestRoleAdd.roleAccessType == 1"
      > -->
      <!-- <span>Müşteri</span>
      <v-select  :options="labelCustomers" :value="caption" :label="caption"/> -->

      <vs-select
        class="selectExample w-full"
        label="Müşteri"
        v-model="selectedLabel.customerId"
      >
        <vs-select-item
          :value="labelCustomers.id"
          :text="labelCustomers.caption"
          v-for="(labelCustomers, index) in labelCustomers"
          :key="index"
        />
      </vs-select>

      <vs-input
        style="width: 100%"
        label="Karakter Sayısı"
        v-model="selectedLabel.wrapCount"
      />
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="updateLabel()"
        >Güncelle</vs-button
      >
    </vs-popup>
    <vs-popup
      fullscreen
      class="holamundo"
      title="Bildirim Gönder"
      height="auto"
      :active.sync="popupAdd"
    >
      <vs-input
        style="width: 100%"
        label="Başlık"
        v-model="addRequestNotification.title"
      />
      <br />
      <vs-textarea
        label="Açıklama"
        v-model="addRequestNotification.description"
      />
      <!-- <vs-select
        class="selectExample w-full"
        label="Kullanıcı"
        v-model="addRequestNotification.userId"
      >
        <vs-select-item
          :value="users.id"
          :text="users.email"
          v-for="(users, index) in users"
          :key="index"
        />
      </vs-select> -->
      <!-- <span>Kullanıcı</span>
      <v-select
        v-model="addRequestNotification.userId"
        :options="users"
        :value="id"
        label="email"
      >
      </v-select> -->
      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Kullanıcı"
        v-model="addRequestNotification.userId"
      >
        <vs-select-item
          :value="user.id"
          :text="user.email"
          v-for="user in users"
          :key="user.id"
        />
      </vs-select>
      <!-- <vs-select
        class="selectExample w-full"
        label="Müşteri"
        v-model="addRequestNotification.customerId"
      >
        <vs-select-item
          :value="customers.id"
          :text="customers.caption"
          v-for="(customers, index) in customers"
          :key="index"
        />
      </vs-select> -->
      <!-- <span>Müşteri</span>
      <v-select
        v-model="addRequestNotification.customerId"
        :options="customers"
        :value="id"
        label="caption"
      >
      </v-select> -->
      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Müşteri"
        v-model="addRequestNotification.customerId"
      >
        <vs-select-item
          :value="customer.id"
          :text="customer.caption"
          v-for="customer in customers"
          :key="customer.id"
        />
      </vs-select>
      <!-- <vs-select
        class="selectExample w-full"
        label="Şirket"
        v-model="addRequestNotification.companyId"
      >
        <vs-select-item
          :value="companies.id"
          :text="companies.caption"
          v-for="(companies, index) in companies"
          :key="index"
        />
      </vs-select> -->
      <!-- <vs-select
        class="selectExample w-full"
        label="Şirket"
        v-model="addRequestNotification.companyId"
      >
        <vs-select-item
          :value="company.id"
          :text="company.caption"
          v-for="company in companies"
          :key="company.id"
        />
      </vs-select> -->
      <!-- <span>Rol</span>
      <v-select
        v-model="addRequestNotification.roleId"
        :options="roles"
        :value="id"
        label="caption"
      >
      </v-select> -->
      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Rol"
        v-model="addRequestNotification.roleId"
      >
        <vs-select-item
          :value="role.id"
          :text="role.caption"
          v-for="role in roles"
          :key="role.id"
        />
      </vs-select>
      <!-- <vs-select
        class="selectExample w-full"
        label="Notification Tipi"
        v-model="addRequestNotification.notificationTypeId"
      >
        <vs-select-item
          :value="notificationTypes.id"
          :text="notificationTypes.name"
          v-for="(notificationTypes, index) in notificationTypes"
          :key="index"
        />
      </vs-select> -->
      <!-- <span>Notification Tipi</span>
      <v-select
        v-model="addRequestNotification.notificationTypeId"
        :options="notificationTypes"
        :value="id"
        label="name"
      >
      </v-select> -->
      <vs-select
      autocomplete
        class="selectExample w-full"
        label="Bildirim Tipi"
        v-model="addRequestNotification.notificationTypeId"
      >
        <vs-select-item
          :value="notificationType.id"
          :text="notificationType.name"
          v-for="notificationType in notificationTypes"
          :key="notificationType.id"
        />
      </vs-select>
      <br />
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="addNotification()"
        >Kaydet</vs-button
      >
      <br />
      <br />

      <b>NOT:</b><br /><br />
      <span
        >Kullanıcı,Müşteri ve Rol aynı anda seçilip bildirim gönderilemez.</span
      ><br />
      <span
        >Kullanıcı seçilirse ; sadece seçilen kullanıcıya özel bildirim
        atılmaktadır.</span
      ><br />
      <span
        >Müşteri seçilirse ; sadece seçilen müşteri kullanıcılarına özel
        bildirim atılmaktadır.</span
      ><br />
      <span
        >Rol seçilirse ; sadece seçilen role sahip kullanıcılara bildirim
        atılmaktadır.</span
      ><br />
      <span
        >Eğer tüm kullanıcılara bildirim atılmak isteniyorsa bildirim tipi
        olarak genel seçilip başlık ve açıklama ile atılmaktadır.</span
      ><br />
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
export default {
  data() {
    return {
      selectedCustomer: [],
      selectedLabel: [],
      notifications: [],
      labelCustomers: [],
      selectedCustomerId: 0,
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
      addRequestNotification: {
        title: "",
        description: "",
        email: "",
        userId: 0,
        companyId: 0,
        customerId: 0,
        roleId: 0,
        notificationTypeId: 0,
      },
      popupActivo: false,
      popupAdd: false,
      users: [],
      customers: [],
      companies: [],
      roles: [],
      notificationTypes: [],
    };
  },
  metaInfo() {
    return {
      title: "Home",
    };
  },
  methods: {
    async getData() {
      this.notifications = await services.get(
        "Notification/GetNotification",
        this
      );
      this.getUser();
      this.getCustomer();
      this.getCompany();
      this.getNotificationType();
      this.getRoles();
    },
    async getUser() {
      this.users = await services.get("User/GetUsers", this);
    },
    async getCustomer() {
      this.customers = await services.get("Customer/GetCustomers", this);
    },
    async getCompany() {
      this.companies = await services.get("Company/GetCompany", this);
    },
    async getRoles() {
      this.roles = await services.get("Role/GetRoles", this);
    },
    async getNotificationType() {
      this.notificationTypes = await services.get(
        "Notification/GetNotificationType",
        this
      );
    },
    async addNotification() {
      if (this.addRequestNotification.customerId === "") {
        this.addRequestNotification.customerId = 0;
      }
      if (this.addRequestNotification.companyId === "") {
        this.addRequestNotification.companyId = 0;
      }
      if (this.addRequestNotification.userId === "") {
        this.addRequestNotification.userId = 0;
      }
      if (this.addRequestNotification.roleId === "") {
        this.addRequestNotification.roleId = 0;
      }
      // this.addRequestNotification.userId = this.addRequestNotification.userId;
      // this.addRequestNotification.customerId = this.addRequestNotification.customerId;
      // this.addRequestNotification.companyId = this.addRequestNotification.companyId;
      // this.addRequestNotification.notificationTypeId = this.addRequestNotification.notificationTypeId.id;
      // this.addRequestNotification.roleId = this.addRequestNotification.roleId.id;

      await this.$http
        .post("v1/Notify/NotificationSend", this.addRequestNotification, this)
        .then((response) => {
          notify(response.data.message, "success", 1500);
        });
      this.popupAdd = false;
      notify("Bildirim Eklendi", "success", 1500);
      this.addRequestNotification.title = "";
      this.addRequestNotification.description = "";
      this.addRequestNotification.userId = "";
      this.addRequestNotification.customerId = "";
      this.addRequestNotification.companyId = "";
      this.addRequestNotification.notificationTypeId = "";
      this.addRequestNotification.roleId = "";
      this.getData();
    },
    selectLabel(val) {
      this.popupActivo = true;
      this.selectedLabel = val.values;
    },
    async updateLabel() {
      this.selectedLabel.wrapCount = parseInt(this.selectedLabel.wrapCount);
      await services.post(
        "Printer/UpdatePrinterLabel",
        this.selectedLabel,
        this
      );
      notify("Etiketler Güncellendi", "success", 1500);
      this.popupActivo = false;
    },
    async deleteLabel() {
      console.log(this.selectedLabel.id);
      await services.get(
        `Notification/DeleteNotification?id=${this.selectedLabel.id}`,
        this
      );
      notify("Bildirim Silindi", "success", 1500);
      this.getData();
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
  },
  beforeDestroy() {
    if (!this.wasSidebarOpen) this.$store.commit("TOGGLE_REDUCE_BUTTON", false);
  },
};
</script>

<style lang="scss">