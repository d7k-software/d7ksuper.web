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
          column-resizing-mode="widget"
          :column-min-width="50"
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
            <DxColumn
              data-field="componentType"
              caption="Menü Tipi"
              cell-template="menu"
            />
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
            </template>
            -->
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
                <!-- <vx-tooltip text="Komponent Ekle">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="danger"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-flag"
                    @click="
                      () => {
                        selectedComponent = data.data;
                        openPermission(selectedComponent);
                      }
                    "
                  ></vs-button>
                </vx-tooltip> -->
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
      fullscreen
      name="pop"
      class="holamundo"
      title="Komponent Güncelle"
      :active.sync="detailComponentPopup"
      style="x-index: 531000 !important"
    >
      <div class="vx-row">
        <div class="vx-col w-full">
          <vs-input
            label="Başlık"
            placeholder="Başlık"
            v-model="selectedComponent.caption"
            name="email"
            icon-no-border
            class="w-full"
            icon="icon icon-user"
            icon-pack="feather"
          />
          <vs-input
            label="Key"
            placeholder="Key"
            v-model="selectedComponent.componentKey"
            name="email"
            icon-no-border
            disabled
            class="w-full"
            icon="icon icon-user"
            icon-pack="feather"
          />
          <vs-input
            label="Url"
            placeholder="Url"
            v-model="selectedComponent.getEndPoint"
            name="email"
            icon-no-border
            class="w-full"
            icon="icon icon-user"
            icon-pack="feather"
          />

          <vs-select
          autocomplete
            class="w-full"
            label="Menü Tipi"
            v-model="selectedComponent.componentType"
          >
            <vs-select-item :value="0" text="ADD" />
            <vs-select-item :value="1" text="DELETE" />
            <vs-select-item :value="2" text="UPDATE" />
            <vs-select-item :value="3" text="SELECT" />
            <vs-select-item :value="4" text="GRID" />
            <vs-select-item :value="5" text="PIVOT" />
            <vs-select-item :value="6" text="MASTER" />
            <vs-select-item :value="7" text="POST_GRID" />
            <vs-select-item :value="8" text="EDIT" />
            <vs-select-item :value="9" text="ACCEPT" />
            <vs-select-item :value="10" text="DİLİMLİ CHART" />
            <vs-select-item :value="11" text="KOLONLU CHART" />
            <vs-select-item :value="12" text="FİLTRELİ GRİD" />
            <vs-select-item :value="13" text="FİLTRELİ PİVOT" />
          </vs-select>
          <br />
          <vs-textarea
            label="Yeni Kolon Ayarınızı Ekleyin"
            v-model="selectedComponent.settingText"
          />
          
          <vs-textarea
            label="Yeni Filtre Ayarınızı Ekleyin"
            v-model="selectedComponent.filterText"
          />

          <!-- <vs-select
            class="w-full"
            label="Erişim Tipi"
            v-model="selectedComponent.componentAccessType"
          >
            <vs-select-item :value="0" text="GENEL" />
            <vs-select-item :value="1" text="MÜŞTERİ ÖZEL" />
            <vs-select-item :value="2" text="FİRMA ÖZEL" />
            <vs-select-item :value="3" text="KULLANICIYA ÖZEL" />
          </vs-select> -->

          <vs-button
            style="width: 100%; margin-top: 10px"
            color="success"
            type="border"
            @click="updateComponent()"
            >Güncelle</vs-button
          >
        </div>
        <div class="vx-col w-full">
          <vs-collapse type="margin">
            <vs-collapse-item>
              <div slot="header">
                Editör (Varsayılan ayarları buradan ayarlayabilirsiniz.)
              </div>

              <iframe
                src="https://codesandbox.io/embed/simple-array-devextreme-data-grid-forked-pifbo?fontsize=14&hidenavigation=1&module=%2FApp.vue&theme=dark"
                style="
                  width: 100%;
                  height: 500px;
                  border: 0;
                  border-radius: 4px;
                  overflow: hidden;
                "
                title="Simple Array - DevExtreme Data Grid (forked)"
                allow="accelerometer; ambient-light-sensor; camera; encrypted-media; geolocation; gyroscope; hid; microphone; midi; payment; usb; vr; xr-spatial-tracking"
                sandbox="allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts"
              ></iframe>
            </vs-collapse-item>
          </vs-collapse>
        </div>
      </div>
    </vs-popup>

    <vs-popup
      fullscreen
      class="holamundo"
      title="Yeni Komponent Ekle"
      :active.sync="addPagePopup"
    >
      <div class="vx-col w-full">
        <vs-input
          style="width: 100%"
          label="Başlık"
          v-model="componentRequest.caption"
        />
        <vs-input
          style="width: 100%"
          label="Komponent Anahtarı"
          v-model="componentRequest.componentKey"
        />
        <br />
        <vx-input-group class="mb-base">
          <vs-input
            title="URL"
            v-model="componentRequest.getEndPoint"
            placeholder="URL"
          />

          <template slot="append">
            <div class="append-text bg-primary" @click="addURLExam">
              <span>Url</span>
            </div>
          </template>
        </vx-input-group>
        <span>Menu Tipi</span>
        <v-select
        autocomplete
          label="menuValue"
          :value="id"
          :options="menutypes"
          v-model="componentRequest.componentType"
        />

        <br />
        <vs-textarea
          label="Yeni Kolon Ayarınızı Ekleyin"
          v-model="componentRequest.settingText"
        />
        <vs-textarea
          label="Yeni Filtre Ayarınızı Ekleyin"
          v-model="componentRequest.filterText"
        />
        <vs-button
          style="width: 100%; margin-top: 10px"
          color="success"
          type="border"
          @click="addComponent()"
          >Ekle</vs-button
        >
      </div>
      <div class="vx-col w-full">
        <vs-collapse type="margin">
          <vs-collapse-item>
            <div slot="header">
              Editör (Varsayılan ayarları buradan ayarlayabilirsiniz.)
            </div>

            <iframe
              src="https://codesandbox.io/embed/simple-array-devextreme-data-grid-forked-pifbo?fontsize=14&hidenavigation=1&module=%2FApp.vue&theme=dark"
              style="
                width: 100%;
                height: 500px;
                border: 0;
                border-radius: 4px;
                overflow: hidden;
              "
              title="Simple Array - DevExtreme Data Grid (forked)"
              allow="accelerometer; ambient-light-sensor; camera; encrypted-media; geolocation; gyroscope; hid; microphone; midi; payment; usb; vr; xr-spatial-tracking"
              sandbox="allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts"
            ></iframe>
          </vs-collapse-item>
        </vs-collapse>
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
      selectedComponent: [],
      components: [],
      selectedGender: {
        genderValue: "Erkek",
        id: 0,
      },
      menutypes: [
        {
          menuValue: "ADD",
          id: 0,
        },
        {
          menuValue: "DELETE",
          id: 1,
        },
        {
          menuValue: "UPDATE",
          id: 2,
        },
        {
          menuValue: "SELECT",
          id: 3,
        },
        {
          menuValue: "GRID",
          id: 4,
        },
        {
          menuValue: "PIVOT",
          id: 5,
        },
        {
          menuValue: "MASTER",
          id: 6,
        },
        {
          menuValue: "POST_GRID",
          id: 7,
        },
        {
          menuValue: "EDIT",
          id: 8,
        },
        {
          menuValue: "ACCEPT",
          id: 9,
        },
        {
          menuValue: "DİLİMLİ CHART",
          id: 10,
        },
        {
          menuValue: "KOLONLU CHART",
          id: 11,
        },
        {
          menuValue: "FİLTRELİ GRİD",
          id: 12,
        },
        {
          menuValue: "FİLTRELİ PİVOT",
          id: 13,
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
      detailComponentPopup: false,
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
        filterText: "",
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
      this.detailComponentPopup = true;
      this.selectedComponent = data.data;

      // if (this.selectedCustomer.gender == 0) {
      //   this.selectedGender = {
      //     genderValue: "Erkek",
      //     id: this.selectedCustomer.gender,
      //   };
      // } else {
      //   this.selectedGender = {
      //     genderValue: "Kadın",
      //     id: this.selectedCustomer.gender,
      //   };
      // }

      // this.selectedRole = this.roles.filter(
      //   (s) => s.id == this.selectedCustomer.roleId
      // )[0];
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
      this.componentRequest.pageId = parseInt(this.$route.params.pageId);
      this.componentRequest.permissionId = this.permissionId;
      this.componentRequest.componentAccessType = 0;
      this.componentRequest.componentType = this.componentRequest.componentType.id;
      console.log(this.selectedComponentKey);
      //this.componentRequest.componentKey = this.selectedComponentKey;

      await services
        .post("Component/AddComponent", this.componentRequest, this)
        .then((response) => {
          this.addPagePopup = false;
          this.getData();
          notify(response.data.message, "success", 1500);
        });
      this.componentRequest.caption = "";
      this.componentRequest.componentKey = "";
      this.componentRequest.getEndPoint = "";
      this.componentRequest.settingText = "";
    },
    addIcon(url) {
      window.open(url, "_blank");
    },
    addURLExam() {
      this.componentRequest.getEndPoint +=
        "v1/Dynamic/GetAll?queryKey=BURAYA SORGU KEY GELECEK";
    },
    async updateComponent() {
      this.selectedComponent.componentAccessType = 0;
      await services
        .post("Component/UpdateComponent", this.selectedComponent, this)
        .then((response) => {
          this.detailComponentPopup = false;
          this.getData();
          notify(response.data.message, "success", 1500);
        });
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
