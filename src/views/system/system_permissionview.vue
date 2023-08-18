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
        >Yeni İzin Ekle</vs-button>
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
            <DxColumn data-field="permission.caption" caption="İzin Adı" :width="350" />
            <DxColumn data-field="permission.permissionKey" caption="İzin Anahtarı" />
            <DxColumn caption="İşlem" cell-template="settingTemplate" :width="140" />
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
                <div class="flex flex-wrap">
                  <vx-tooltip text="Sil">
                    <vs-button
                      style="margin-left: 15px"
                      radius
                      color="danger"
                      type="filled"
                      icon-pack="feather"
                      icon="icon-delete"
                      @click="
                      () => {
                        popupActivoDelete = true;
                        selectedRow = data.data;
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
        </vx-card>
      </div>
    </div>
    <vs-popup class="holamundo" title="İzin Düzenle" height="auto" :active.sync="popupActivo">
      <vs-input style="width: 100%" label="İzin Adı" v-model="selectedRole.permission.caption" />
      <vs-select
        class="selectExample w-full"
        label="İzin Anahtarı"
        disabled
        v-model="selectedRole.permission.permissionKey"
      >
        <vs-select-item
          :value="per.id"
          :text="per.caption"
          v-for="per in allPermissions"
          :key="per.id"
        />
      </vs-select>
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="updatePermission()"
      >Güncelle</vs-button>
    </vs-popup>
    <vs-popup class="holamundo" title="Yeni İzin Ekle" :active.sync="popupAdd">
      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Eklemek istediğiniz izini seçiniz"
        v-model="requestPermissionAdd.permissionId"
      >
        <vs-select-item
          :value="per.id"
          :text="per.caption +' - ' + per.permissionKey"
          v-for="per in existPermission"
          :key="per.id"
        />
      </vs-select>
      <br />
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="addPermission()"
      >Ekle</vs-button>
    </vs-popup>
    <vs-popup class="holamundo" title="Uyarı" height="auto" :active.sync="popupActivoDelete">
      <div class="text" style=" margin:5% !important;">
        <p style="text-align:center !important;">
          <b>Silme İşlemi Yapmak İstediğinize Emin Misiniz?</b>
        </p>
      </div>

      <div class="vx-row" style=" margin:5% !important;">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button color="success" type="border" class="w-full" @click="deletePer()">Evet</vs-button>
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button class="w-full" color="danger" type="border" @click="closePopup()">Hayır</vs-button>
        </div>
      </div>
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
  DxScrolling
} from "devextreme-vue/data-grid";
import notify from "devextreme/ui/notify";
import services from "../../adminServices";
export default {
  data() {
    return {
      selectedRole: {
        permission: {}
      },
      customers: [],
      permissions: [],
      fullpermissions: [],
      existPermission: [],
      tempRoles: [],
      isShowType: false,
      isNavOpen: false,
      newsData: [],
      roles: [],
      selectedRow: [],
      allPermissions: [],
      wasSidebarOpen: null,
      pageSizes: [50, 100, 200, 500],
      popupActivoDelete: false,
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 }
      },
      requUpdatePer: {
        caption: "",
        permissionKey: "",
        Id: 0,
        subPermissionId: 0,
        queryId: 0
      },
      requestPermissionAdd: {
        roleId: 0,
        permissionId: 0
      },
      popupActivo: false,
      popupAdd: false
    };
  },
  metaInfo() {
    return {
      title: "İzinler"
    };
  },
  methods: {
    async getPermissionsById() {
      var response = await services.get(
        "RolePermission/GetPermissionWithRole/" + this.$route.params.roleId,
        this
      );
      this.fullpermissions = response;
      var uniqueData = {};
      var filteredArray = [];

      response.forEach(item => {
        var permissionKey = item.permission.permissionKey;

        if (!uniqueData[permissionKey]) {
          uniqueData[permissionKey] = true;
          filteredArray.push(item);
        }
      });

      this.permissions = filteredArray;
    },
    async addRole() {
      if (this.requestRoleAdd.roleAccessType === 0) {
        this.requestRoleAdd.customerId = null;
      }

      await services.post("Role/AddRole", this.requestRoleAdd, this);
      notify("Rol Eklendi", "success", 1500);
      this.requestRoleAdd.caption = "";
      this.requestRoleAdd.roleAccessType = 0;
      this.popupAdd = false;
      this.getRoles();
    },
    async getData() {
      this.customers = await services.get("Customer/GetCustomers", this);
    },
    async updatePermission() {
      this.requUpdatePer.Id = this.selectedRole.permission.id;
      this.requUpdatePer.caption = this.selectedRole.permission.caption;
      this.requUpdatePer.permissionKey = this.selectedRole.permission.permissionKey;
      this.requUpdatePer.subPermissionId = null;
      this.requUpdatePer.queryId = null;
      await services.post(
        "Permission/UpdatePermission",
        this.requUpdatePer,
        this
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

      var uniquePermissionKeys = {};
      var filteredArray = [];

      response.forEach(item => {
        var permissionKey = item.permissionKey;

        if (!uniquePermissionKeys[permissionKey]) {
          uniquePermissionKeys[permissionKey] = true;
          filteredArray.push(item);
        }
      });

      this.allPermissions = filteredArray;
    },
    async addPermission() {
      this.requestPermissionAdd.roleId = parseInt(this.$route.params.roleId);
      await services
        .post(
          "RolePermission/AddRolePermission",
          this.requestPermissionAdd,
          this
        )
        .then(response => {
          notify("İşlem Başarılı", "success", 1500);
        });
      this.popupAdd = false;
      this.getPermissionsById();
    },
    async getPermissionExistAll() {
      var response = await services.get(
        `Permission/GetPermissionsByUserNotExist/?roleId=${this.$route.params.roleId}`,
        this
      );

      var uniquePermissionKeys = {};
      var filteredArray = [];

      response.forEach(item => {
        var permissionKey = item.permissionKey;

        if (!uniquePermissionKeys[permissionKey]) {
          uniquePermissionKeys[permissionKey] = true;
          filteredArray.push(item);
        }
      });

      this.existPermission = filteredArray;
    },
    closePopup() {
      this.popupActivoDelete = false;
    },
    async deletePer() {
      this.$vs.loading();

      const filteredPermissions = [];

      for (const item of this.fullpermissions) {
        if (
          item.permission.permissionKey ===
          this.selectedRow.permission.permissionKey
        ) {
          filteredPermissions.push(item);
        }
      }

      for (let i = 0; i < filteredPermissions.length; i++) {
        const item = filteredPermissions[i];
        await services.get(
          `RolePermission/DeleteRolePermission/${item.id}`,
          this
        );
      }

      notify(
        "Silme İşlemi Başarılı Bir Şekilde Gerçekleştirildi",
        "success",
        600
      );
      this.popupActivoDelete = false;
      this.getPermissionsById();
      this.$vs.loading.close();
    }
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
    "v-select": vSelect
  },
  mounted() {
    const uData = JSON.parse(localStorage.getItem("UserData"));
    switch (uData.email) {
      case "becoca_25@hotmail.com":
        break;
      case "d7ksuper@shaesk.com":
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
  }
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
