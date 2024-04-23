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
        >Yeni Modül Ayarı Ekle</vs-button>
        <vx-card class="mt-base">
          <DxDataGrid
            :data-source="componentSettings"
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
            <DxColumn data-field="component.caption" caption="Modül Adı" :width="210" />
            <DxColumn data-field="customer.caption" caption="Müşteri Adı" :width="130" />
            <DxColumn data-field="key" caption="Anahtar" />
            <DxColumn data-field="value" caption="Değer" />
            <DxColumn data-field="description" caption="Açıklama" />
            <DxColumn caption="İşlem" cell-template="settingTemplate" :width="130" />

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
                        deleteComponentSetting();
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
    <vs-popup class="holamundo" title="Yeni Modül Ayarı Ekle" height="auto" :active.sync="popupAdd">
      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Modül"
        v-model="addComponentReq.componentId"
      >
        <vs-select-item
          :value="allComponentCaptions.id"
          :text="allComponentCaptions.caption + ' - '+ allComponentCaptions.componentKey"
          v-for="(allComponentCaptions, index) in allComponentCaptions"
          :key="index"
        />
      </vs-select>
      <vs-input style="width: 100%" label="Anahtar" v-model="addComponentReq.key" />
      <vs-input style="width: 100%" label="Değer" v-model="addComponentReq.value" />
      <vs-textarea
        style="width: 100%;margin-top: 10px"
        label="Açıklama"
        v-model="addComponentReq.description"
      />
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="addComponentSetting()"
      >Ekle</vs-button>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Yeni Modül Ayarı Düzenle"
      height="auto"
      :active.sync="popupActivo"
    >
      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Modül"
        v-model="selectedCustomer.componentId"
      >
        <vs-select-item
          :value="allComponentCaptions.id"
          :text="allComponentCaptions.caption+ ' - '+ allComponentCaptions.componentKey"
          v-for="(allComponentCaptions, index) in allComponentCaptions"
          :key="index"
        />
      </vs-select>
      <vs-input style="width: 100%" label="Anahtar" v-model="selectedCustomer.key" />
      <vs-input style="width: 100%" label="Değer" v-model="selectedCustomer.value" />
      <vs-textarea
        style="width: 100%;margin-top: 10px"
        label="Açıklama"
        v-model="selectedCustomer.description"
      />
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="updateComponentSetting()"
      >Güncelle</vs-button>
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
  DxScrolling
} from "devextreme-vue/data-grid";
import notify from "devextreme/ui/notify";
import services from "../../adminServices";
import vSelect from "vue-select";
import router from "@/router";
export default {
  data() {
    return {
      selectedCustomer: [],
      componentSettings: [],
      allCustomers: [],
      allComponentCaptions: [],
      addComponentReq: {
        componentId: 0,
        customerId: 0,
        key: "",
        value: "",
        description: ""
      },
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
      popupActivo: false,
      popupAdd: false
    };
  },
  metaInfo() {
    return {
      title: "Home"
    };
  },
  methods: {
    async getComponentSettings() {
      var response = await this.$http.get(
        `v1/User/GetComponentSettings?Id=${this.$route.params.customerId}`
      );
      this.componentSettings = response.data.data;
    },
    async getComponentCaptions() {
      var response = await this.$http.get("v1/User/GetComponentCaptions");
      this.allComponentCaptions = response.data.data;
    },
    async addComponentSetting() {
      this.addComponentReq.customerId = parseInt(this.$route.params.customerId);
      this.addComponentReq.componentId = this.addComponentReq.componentId.id;
      await this.$http.post(
        "v1/User/AddComponentSetting",
        this.addComponentReq,
        this
      );
      notify("Modül Ayarı Eklendi", "success", 1500);
      this.popupAdd = false;
      this.getComponentSettings();
    },
    async updateComponentSetting() {
      var response = await this.$http.post(
        "v1/User/UpdateComponentSetting",
        this.selectedCustomer,
        this
      );
      notify("Modül Ayarı Düzenlendi", "success", 1500);
      this.popupActivo = false;
    },
    async deleteComponentSetting() {
      await this.$http.get(
        `v1/User/DeleteComponentSetting?Id=${this.selectedCustomer.id}`,
        this
      );
      notify("Modül Ayarı Silindi", "success", 1500);
      this.getComponentSettings();
    }
  },
  created() {
    this.getComponentSettings();
    this.getComponentCaptions();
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
    this.getData();
    this.getCustomers();
  },
  beforeDestroy() {
    if (!this.wasSidebarOpen) this.$store.commit("TOGGLE_REDUCE_BUTTON", false);
  }
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
