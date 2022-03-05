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
          @click="openCompanyPopup()"
          >Yeni Şirket İzni Ekle</vs-button
        >
        <vx-card class="mt-base">
          <DxDataGrid
            :data-source="usercompany"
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
              data-field="company.caption"
              caption="Şirket Adı"
              :width="220"
            />
            <DxColumn
              data-field="user.email"
              caption="Kullanıcı Eposta Adresi"
            />
            <DxColumn data-field="user.firstName" caption="Kullanıcı Adı" />
            <DxColumn data-field="user.lastName" caption="Kullanıcı Soyadı" />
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
                        selectedCustomer = data.data;
                        deleteUserCompany();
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
      title="Yeni Şirket İzni Ekle"
      height="auto"
      :active.sync="popupAdd"
    >
      <span>Şirket </span>
      <v-select
      autocomplete
        v-model="addUserCompanyReq.companyId"
        :options="companies"
        :value="id"
        label="caption"
      >
      </v-select>
      <br />
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="addUserCompany()"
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
import vSelect from "vue-select";
import services from "../../adminServices";
export default {
  data() {
    return {
      usercompany: [],
      selectedCustomer:{},
      companies: [],
      popupAdd: false,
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
      addUserCompanyReq: {
        companyId: 0,
        userId: 0,
      },
    };
  },
  metaInfo() {
    return {
      title: "Kullanıcı Bazlı Şirket İzni",
    };
  },
  methods: {
    async getData() {
      var response = await this.$http.get(
        `v1/User/GetUserCompanyById?Id=${this.$route.params.Id}`,
        this
      );
      this.usercompany = response.data.data;
    },
    async openCompanyPopup() {
      this.popupAdd = true;
      this.getCompany();
    },
    async getCompany() {
      var response = await this.$http.get(
        `v1/User/GetCompanyById?Id=${this.$route.params.customerId}`,
        this
      );
      this.companies = response.data.data;
    },
    async addUserCompany() {
      this.addUserCompanyReq.userId=parseInt(this.$route.params.Id);
      this.addUserCompanyReq.companyId=this.addUserCompanyReq.companyId.id;
      console.log(this.addUserCompanyReq.userId);
      await this.$http.post("v1/User/AddCompanyUser", this.addUserCompanyReq, this)
      .then((response)=>{
          console.log(response.data.message);
           notify(response.data.message, "success", 1500);
      });
      this.addUserCompanyReq.companyId = "";      
      this.popupAdd = false;
      this.getData();
    },
    async deleteUserCompany() {
      await this.$http.get(
        `v1/User/DeleteCompanyUser?Id=${this.selectedCustomer.id}`,
        this
      );
      notify("Kullanıcı bazlı izin ayarı silindi", "success", 1500);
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
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
