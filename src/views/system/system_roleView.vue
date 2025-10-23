
<template>
  <div id="profile-page">
    <!-- COL AREA -->
    <div class="vx-row">
      <!-- COL 2 -->
      <div class="vx-col w-full">
        <vs-button
          style="margin-left: 5px; float: right;"
          color="primary"
          type="filled"
          icon-pack="feather"
          icon="icon-plus"
          @click="popupAdd = true"
        >Yeni Rol Ekle</vs-button>

        <vx-card class="mt-base">
          <DxDataGrid
            :data-source="tempRoles"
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
            <DxColumn data-field="id" caption="ID" :width="50" />
            <DxColumn data-field="caption" caption="Rol Adı" :width="350" />
            <DxColumn data-field="customer" cell-template="caption" caption="Rol Tipi" />
            <template #caption="{ data }">
              <div>
                <span v-if="data.data.customer == null">Genel Rol</span>
                <span v-if="data.data.customer != null">
                  {{
                  data.data.customer.caption
                  }}
                </span>
              </div>
            </template>
            <DxColumn caption="İşlem" cell-template="settingTemplate" :width="225" />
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
                <vx-tooltip text="Rol Bazlı Ayarlar">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="warning"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-file"
                    @click="
                      () => {
                        //popupActivo = true;
                        selectedRole = data.data;
                        gotoPermissionSettingsPage(selectedRole);
                      }
                    "
                  ></vs-button>
                </vx-tooltip>
                <vx-tooltip text="Rol Kopyala">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="success"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-copy"
                    @click="
                      () => {
                        selectedRole = data.data;
                        popupCopy = true;
                      }
                    "
                  ></vs-button>
                </vx-tooltip>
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
    <vs-popup class="holamundo" title="Rol Düzenle" height="auto" :active.sync="popupActivo">
      <vs-input style="width: 100%" label="Başlık" v-model="selectedRole.caption" />
      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Rol Tipi"
        v-model="selectedRole.roleAccessType"
      >
        <vs-select-item :value="0" text="GENEL" />
        <vs-select-item :value="1" text="MÜŞTERİ ÖZEL" />
      </vs-select>
      <vs-select
        autocomplete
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
      >Güncelle</vs-button>
    </vs-popup>
    <vs-popup class="holamundo" title="Yeni Rol Ekle" :active.sync="popupAdd">
      <vs-input
        label="Başlık"
        placeholder="Başlık"
        v-model="requestRoleAdd.caption"
        name="email"
        icon-no-border
        class="w-full"
        icon="icon icon-user"
        icon-pack="feather"
      />
      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Rol Tipi"
        v-model="requestRoleAdd.roleAccessType"
      >
        <vs-select-item :value="0" text="GENEL" />
        <vs-select-item :value="1" text="MÜŞTERİ ÖZEL" />
      </vs-select>
      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Müşteri"
        v-model="requestRoleAdd.customerId"
        v-if="requestRoleAdd.roleAccessType == 1"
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
        @click="addRole()"
      >Ekle</vs-button>
    </vs-popup>
    <vs-popup class="holamundo" title="Rol Kopyala" :active.sync="popupCopy">
      <vs-input
        label="Yeni Rol Adı"
        placeholder="Yeni rol adını girin"
        v-model="requestRoleCopy.newCaption"
        name="newCaption"
        icon-no-border
        class="w-full"
        icon="icon icon-user"
        icon-pack="feather"
      />
      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Müşteri (Opsiyonel)"
        v-model="requestRoleCopy.customerId"
        placeholder="Müşteri seçin (boş bırakabilirsiniz)"
      >
        <vs-select-item :value="null" text="Müşteri Seçme" />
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
        @click="copyRole()"
      >Rol Kopyala</vs-button>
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
      selectedRole: [],
      customers: [],
      roles: [],
      tempRoles: [],
      isShowType: false,
      isNavOpen: false,
      newsData: [],
      wasSidebarOpen: null,
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 }
      },
      requestRoleAdd: {
        caption: "",
        roleAccessType: 0,
        customerId: 0
      },
      requestRoleCopy: {
        copyRoleId: null,
        customerId: null,
        newCaption: ""
      },
      popupActivo: false,
      popupAdd: false,
      popupCopy: false
    };
  },
  metaInfo() {
    return {
      title: "Rol İşlemleri"
    };
  },
  methods: {
    async getRoles() {
      this.roles = await services.get("Role/GetRoles", this);
      this.tempRoles = this.roles;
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
      if (this.selectedRole.roleAccessType === 0) {
        this.selectedRole.customerId = null;
      }
      await services.post("Role/UpdateRole", this.selectedRole, this);
      notify("Rol Güncellendi", "success", 1500);
      this.popupActivo = false;
    },
    async gotoPermissionPage(selectedRole) {
      this.$router.push({
        name: "system_permissionview",
        params: {
          roleId: this.selectedRole.id
        }
      });
    },
    async gotoPermissionSettingsPage(selectedRole) {
      this.$router.push({
        name: "system_permissionSettingsView",
        params: {
          roleId: this.selectedRole.id
        }
      });
    },
    async copyRole() {
      if (!this.requestRoleCopy.newCaption) {
        notify("Yeni rol adı gerekli", "error", 1500);
        return;
      }
      
      this.requestRoleCopy.copyRoleId = this.selectedRole.id;
      
      await services.post("Role/CopyRole", this.requestRoleCopy, this);
      notify("Rol başarıyla kopyalandı", "success", 1500);
      
      // Formu temizle
      this.requestRoleCopy.newCaption = "";
      this.requestRoleCopy.customerId = null;
      this.popupCopy = false;
      
      // Rolleri yenile
      this.getRoles();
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
    this.getRoles();
    this.getData();
  },
  beforeDestroy() {
    if (!this.wasSidebarOpen) this.$store.commit("TOGGLE_REDUCE_BUTTON", false);
  }
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
