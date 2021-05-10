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
          >Yeni İzin Ekle</vs-button
        >
        <vx-card class="mt-base">
          <DxDataGrid
            :data-source="permissions"
            :remote-operations="false"
            :allow-column-reordering="true"
            :row-alternation-enabled="true"
            :show-borders="true"
          >
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
            <DxHeaderFilter :visible="true" />
            <DxColumn
              data-field="permission.caption"
              caption="İzin Adı"
              :width="350"
            />
            <DxColumn
              data-field="permission.permissionKey"
              caption="İzin Anahtarı"
            />
            <DxColumn
              caption="İşlem"
              cell-template="settingTemplate"
              :width="160"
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
                        selectedRole = data.data;
                      }
                    "
                  ></vs-button>
                </vx-tooltip>
                <vx-tooltip text="İzinler">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="danger"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-file"
                    @click="
                      () => {
                        //popupActivo = true;
                        selectedRole = data.data;
                        gotoPermissionPage(selectedRole);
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
      title="Rol Düzenle"
      height="auto"
      :active.sync="popupActivo"
    >
      <vs-input
        style="width: 100%"
        label="Başlık"
        v-model="selectedRole.caption"
      />
      <vs-select
        class="selectExample w-full"
        label="Rol Tipi"
        v-model="selectedRole.roleAccessType"
      >
        <vs-select-item :value="0" text="GENEL" />
        <vs-select-item :value="1" text="MÜŞTERİ ÖZEL" />
      </vs-select>
      <vs-select
        class="selectExample w-full"
        label="Müşteri"
        v-model="selectedRole.customerId"
        v-if="selectedRole.roleAccessType == 1"
      >
        <vs-select-item
          :value="customer.id"
          :text="customer.caption"
          v-for="customer in customers"
          :key="customer.id"
        />
      </vs-select>
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="updateRole()"
        >Güncelle</vs-button
      >
    </vs-popup>
    <vs-popup class="holamundo" title="Yeni İzin Ekle" :active.sync="popupAdd">
      <vs-select
        class="selectExample w-full"
        label="Eklemek istediğiniz izini seçiniz"
        v-model="requestPermissionAdd.permissionId"
      >
        <vs-select-item
          :value="per.id"
          :text="per.caption"
          v-for="per in allPermissions"
          :key="per.id"
        />
      </vs-select>
      <br />
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="addPermission()"
        >Ekle</vs-button
      >
    </vs-popup>
  </div>
</template>

<script>
import vSelect from "vue-select";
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
      selectedRole: [],
      customers: [],
      permissions: [],
      tempRoles: [],
      isShowType: false,
      isNavOpen: false,
      newsData: [],
      roles: [],
      allPermissions: [],
      wasSidebarOpen: null,
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      requestPermissionAdd: {
        roleId: 0,
        permissionId: 0,
      },
      popupActivo: false,
      popupAdd: false,
    };
  },
  metaInfo() {
    return {
      title: "İzinler",
    };
  },
  methods: {
    async getPermissionsById() {
      console.log(this.$route.params.roleId);
      var response = await services.get(
        "RolePermission/GetPermissionWithRole/" + this.$route.params.roleId,
        this
      );

      // `Permission/GetPermissionsByUserNotExist?roleId=${this.$route.params.roleId}`,this
      this.permissions = response;
    },
    async addRole() {
      if (this.requestRoleAdd.roleAccessType === 0) {
        this.requestRoleAdd.customerId = null;
      }
      await services.post("Role/AddRole", this.requestRoleAdd, this);
      notify("Rol Eklendi", "success", 1500);
      this.requestRoleAdd.caption = "";
      this.requestRoleAdd.roleAccessType = 0;
      this.getRoles();
      this.popupAdd = false;
    },
    async getData() {
      this.customers = await services.get("Customer/GetCustomers", this);
    },
    async updateRole() {
      console.log(this.selectedRole);
      if (this.selectedRole.roleAccessType === 0) {
        this.selectedRole.customerId = null;
      }
      await services.post("Role/UpdateRole", this.selectedRole, this);
      notify("Rol Güncellendi", "success", 1500);
      this.popupActivo = false;
    },
    async getRolesAll() {
      var response = await services.get("Role/GetRoles", this);

      // `Permission/GetPermissionsByUserNotExist?roleId=${this.$route.params.roleId}`,this
      this.roles = response;
    },
    async getPermissionAll() {
      var response = await services.get("Permission/GetPermissions", this);

      // `Permission/GetPermissionsByUserNotExist?roleId=${this.$route.params.roleId}`,this
      this.allPermissions = response;
    },
    async addPermission() {
      this.requestPermissionAdd.roleId = parseInt(this.$route.params.roleId);
      await services
        .post(
          "RolePermission/AddRolePermission",
          this.requestPermissionAdd,
          this
        )
        .then((response) => {
            console.log(response);
          notify(response.data.message, "success", 1500);
        });

      this.getPermissionsById();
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
    this.getPermissionsById();
    this.getData();
    this.getPermissionAll();
    this.getRolesAll();
  },
  beforeDestroy() {
    if (!this.wasSidebarOpen) this.$store.commit("TOGGLE_REDUCE_BUTTON", false);
  },
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
