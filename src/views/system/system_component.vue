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
          @click="addPagePopup = true"
          >Yeni Komponent Ekle</vs-button
        >
        <vx-card class="mt-base">
          <DxDataGrid
            :data-source="components"
            :remote-operations="false"
            :word-wrap-enabled="true"
            :allow-column-reordering="true"
            :row-alternation-enabled="true"
            :show-borders="true"
          >
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
            <DxHeaderFilter :visible="true" />

            <DxColumn data-field="caption" caption="Başlık" />
            <DxColumn data-field="componentKey" caption="Komponent Anahtarı" />
            <DxColumn data-field="getEndPoint" caption="URL" />
            <DxColumn data-field="componentType" caption="Menü Tipi" cell-template="menu"/>
            <DxColumn data-field="settingText" caption="Ayarlar" />
           
            <template #menu="{ data }">
              <div>
                <span v-if="data.data.componentType == 0">ADD</span>
                <span v-if="data.data.componentType == 1">DELETE</span>
                <span v-if="data.data.componentType == 2">UPDATE</span>
                <span v-if="data.data.componentType == 3">SELECT</span>
                <span v-if="data.data.componentType == 4">GRID</span>
                <span v-if="data.data.componentType == 5">PIVOT</span>
                <span v-if="data.data.componentType == 6">MASTER</span>
                <span v-if="data.data.componentType == 7">POST_GRID</span>
                <span v-if="data.data.componentType == 8">EDIT</span>
                <span v-if="data.data.componentType == 9">ACCEPT</span>
              </div>
            </template> -->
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
                    @click="shopPopup(data)"
                  ></vs-button>
                </vx-tooltip>
                <vx-tooltip text="Komponent Ekle">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="danger"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-flag"
                    @click="
                      () => {
                        selectedPage = data.data;
                        openPermission(selectedPage);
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
      title="Sayfa Düzenle"
      height="auto"
      :active.sync="popupActivo"
    >
      <vs-input
        style="width: 100%"
        label="Başlık"
        v-model="selectedPage.caption"
      />
      <vs-input
        style="width: 100%"
        label="Sayfa Anahtarı"
        disabled
        v-model="selectedPage.pageKey"
      />
       <vs-select
        class="selectExample"
        label="Menü Tipi"
        v-model="selectedPage.menuType"
      >
        <vs-select-item :value="0" text="TÜMÜ" />
        <vs-select-item :value="1" text="MOBİL" />
        <vs-select-item :value="2" text="WEB" />
      </vs-select>

      
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="updatePage()"
        >Düzenle</vs-button
      >
    </vs-popup>

    <vs-popup
      class="holamundo"
      title="Yeni Komponent Ekle"
      :active.sync="addPagePopup"
    >
      <vs-input
        label="Başlık"
        placeholder="Başlık"
        v-model="pageRequestAdd.caption"
        name="email"
        icon-no-border
        class="w-full"
        icon="icon icon-user"
        icon-pack="feather"
      />
      <!-- <vs-input
        name="email"
        icon-no-border
        icon="icon icon-user"
        icon-pack="feather"
        label-placeholder="Başlık"
        v-model="pageRequestAdd.caption"
        class="w-full"
      /> -->
      <vs-input
        label="Key"
        placeholder="Key"
        v-model="pageRequestAdd.pageKey"
        name="email"
        icon-no-border
        class="w-full"
        icon="icon icon-user"
        icon-pack="feather"
      />

      <br />
      <vx-input-group class="mb-base">
        <vs-input
          title="Simge"
          v-model="pageRequestAdd.icon"
          placeholder="Simge"
        />

        <template slot="append">
          <div
            class="append-text bg-primary"
            @click="
              addIcon(
                'https://pixinvent.com/demo/vuexy-vuejs-admin-dashboard-template/demo-1/ui/feather'
              )
            "
          >
            <span>Simge</span>
          </div>
        </template>
      </vx-input-group>

      <vs-select
        class="selectExample"
        label="Menü Tipi"
        v-model="pageRequestAdd.menuType"
      >
        <vs-select-item :value="0" text="TÜMÜ" />
        <vs-select-item :value="1" text="MOBİL" />
        <vs-select-item :value="2" text="WEB" />
      </vs-select>
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="addComponent()"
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
      selectedPage: [],
      components:[],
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
      pageRequestAdd: {
        caption: "",
        pageKey: "",
        moduleId: 0,
        icon: "",
        menuType: 0,
      },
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
      pages: [],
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
      addPagePopup: false,
      roles: [],
      selectedRole: {},
       componentRequest: {
        caption: "",
        componentKey: "",
        componentType: 0,
        componentAccessType: 0,
        permissionId: 0,
        pageId: 0,
        settingText: "",
        icon: "",
        getEndPoint: "",
      },
    };
  },
  metaInfo() {
    return {
      title: "Home",
    };
  },

  methods: {
    async getData() {
      if (this.$route.params.pageId == 0) {
        console.log("PageId not found");
        return;
      }
      this.components = await services.get(
        "Component/GetComponentsWithPage/" + this.$route.params.pageId,
        this
      );
    },
    shopPopup(data) {
      this.popupActivo = true;
      this.selectedPage = data.data;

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
    async updatePage() {
      await services.post("Page/UpdatePage", this.selectedPage, this);
      notify("Sayfa güncelleme işlemi başarılı.", "success", 1500);
      this.popupActivo = false;
    },
   async addComponent() {
      this.componentRequest.pageId = this.pageId;
      this.componentRequest.permissionId = this.permissionId;
      this.componentRequest.componentAccessType = 0;
      this.componentRequest.componentType = this.componentRequest.componentType.id;
      console.log(this.selectedComponentKey);
      //this.componentRequest.componentKey = this.selectedComponentKey;

      await services.post(
        "Component/AddComponent",
        this.componentRequest,
        this
      );
      this.addPagePopup = false;
      this.componentRequest.caption = "";
      this.componentRequest.componentKey = "";
      this.componentRequest.getEndPoint = "";
      this.componentRequest.settingText = "";
      this.initValues();
      notify("Komponent Eklendi", "success", 1500);
    },
    addIcon(url) {
      window.open(url, "_blank");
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
