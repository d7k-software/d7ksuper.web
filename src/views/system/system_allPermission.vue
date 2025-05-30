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
          column-resizing-mode="widget"
          :column-min-width="50"
            :allow-column-reordering="true"
            :row-alternation-enabled="true"
            :show-borders="true"
            :export="{
  enabled: true,
  allowExportSelectedData: true,
  fileName: 'İzinler'
}"
          >
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
            <DxHeaderFilter :visible="true" />
            <DxColumn data-field="role.caption" caption="Rol" />
            <DxColumn data-field="role.customer.caption" caption="Müşteri Rolü" />
            <DxColumn data-field="permission.caption" caption="İzin Tipi" />
            <DxColumn data-field="permission.permissionKey" caption="İzin Keyi" />
            <DxToolbar />
            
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
                        popupActivoDelete = true;
                        selectedRow = data.data;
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
      title="Uyarı"
      height="auto"
      :active.sync="popupActivoDelete"
    ><div class="text" style=" margin:5% !important;"> 
      <p style="text-align:center !important;"> <b>  Silme İşlemi Yapmak İstediğinize Emin Misiniz?</b></p></div>

      <div class="vx-row" style=" margin:5% !important;"> 
        <div class="vx-col sm:w-1/2 w-full"  >
          <vs-button            
            color="success"
            type="border"
            class="w-full"
            @click="deletePer()"
            >Evet</vs-button
          >
         
        </div>
        <div class="vx-col sm:w-1/2 w-full" >        
          <vs-button
            
            class="w-full"           
            color="danger"
            type="border"
            @click="closePopup()"
            >Hayır</vs-button
          >
        </div>
      </div>
      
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
  DxToolbar, 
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
      selectedRow:[],
      popupActivoDelete:false,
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
      this.users = await services.get(
        "RolePermission/GetRolePermissions",
        this
      );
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
    closePopup(){
      this.popupActivoDelete=false;
    },
    async deletePer(){
      this.$vs.loading();
      await services.get(`RolePermission/DeleteRolePermission/${this.selectedRow.id}`,this);
       notify(
        "Silme İşlemi Başarılı Bir Şekilde Gerçekleştirildi",
        "success",
        600
      );
      this.popupActivoDelete=false;
      this.getData();
      this.$vs.loading.close();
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
