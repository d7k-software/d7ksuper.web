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
          >Yeni Ayar Ekle</vs-button
        >
        <vx-card class="mt-base">
          <DxDataGrid
            :data-source="permissions"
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
              data-field="roles.caption"
              caption="İzin Adı"
              :width="350"
            />
            <DxColumn data-field="key" caption="İzin Anahtarı" />
            <DxColumn data-field="value" caption="İzin Değeri" />
            <DxColumn
              caption="İşlem"
              cell-template="settingTemplate"
              :width="100"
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
      <vs-select
        class="selectExample w-full"
        label="Rol Tipi"
        disabled
        v-model="selectedRole.roles.caption"
      >
      </vs-select>
      <vs-input
        style="width: 100%"
        label="Rol Anahtarı"
        v-model="selectedRole.key"
      />
      <vs-input
        style="width: 100%"
        label="Rol Değeri"
        v-model="selectedRole.value"
      />
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="updatePermission()"
        >Güncelle</vs-button
      >
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Yeni Rol Bazlı Ayar Ekle"
      :active.sync="popupAdd"
    >
      <!-- <vs-select
        class="selectExample w-full"
        label="Rol Tipi"
        disabled
        v-model="selectedPageId"
      >
      </vs-select> -->
      <vs-input
        style="width: 100%"
        label="Anahtar"
        v-model="requestPermissionSettingAdd.key"
      />
      <vs-input
        style="width: 100%"
        label="Değer"
        v-model="requestPermissionSettingAdd.value"
      />
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="addPermissionSetting()"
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
      selectedRole: {
        roles: {},
      },
      customers: [],
      permissions: [],
      existPermission: [],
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
      requUpdatePer: {
        Id: 0,
        roleId: 0,
        key: "",
        value: "",
      },
      requestPermissionSettingAdd: {
        roleId: 0,
        key: "",
        value: "",
      },
      popupActivo: false,
      popupAdd: false,
      selectedPageId: 0,
    };
  },
  metaInfo() {
    return {
      title: "Rol Bazlı Ayarlar",
    };
  },
  methods: {
    async getPermissionsById() {
      console.log(this.$route.params.roleId);
      this.selectedPageId = this.$route.params.roleId;
      var response = await this.$http.get(
        `v1/UserSetting/GetRoleSettingsByRoleId/?roleId=${this.$route.params.roleId}`,
        this
      );

      // `Permission/GetPermissionsByUserNotExist?roleId=${this.$route.params.roleId}`,this
      this.permissions = response.data;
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
    async updatePermission() {
      //console.log(this.selectedRole);
      this.requUpdatePer.Id = this.selectedRole.id;
      this.requUpdatePer.roleId = this.selectedRole.roles.id;
      this.requUpdatePer.key = this.selectedRole.key;
      this.requUpdatePer.value = this.selectedRole.value;
      //console.log(this.requUpdatePer);
      await this.$http.post(
        `v1/UserSetting/UpdateRoleSetting`,
        this.requUpdatePer
      );
      notify("İzin Güncellendi", "success", 1500);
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
    async addPermissionSetting() {
      this.requestPermissionSettingAdd.roleId = parseInt(
        this.$route.params.roleId
      );
      await this.$http
        .post(`v1/UserSetting/AddRoleSetting`, this.requestPermissionSettingAdd)
        .then((response) => {
          console.log(response);
          notify(response.message, "success", 1500);
        });
      this.getPermissionsById();
      this.popupAdd = false;
    },
    async getPermissionExistAll() {
      var response = await services.get(
        `Permission/GetPermissionsByUserNotExist/?roleId=${this.$route.params.roleId}`,
        this
      );

      // `Permission/GetPermissionsByUserNotExist?roleId=${this.$route.params.roleId}`,this
      this.existPermission = response;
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
    this.getPermissionExistAll();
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
